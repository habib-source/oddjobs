<?php
namespace App\Http\Controllers;

use App\Enums\OddjobStatus;
use App\Enums\PaymentStatus;
use App\Enums\UserRole;
use App\Models\Category;
use App\Models\Oddjob;
use App\Notifications\OddjobCancelled;
use App\Notifications\OddjobCompleted;
use App\Notifications\OddjobPaid;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class OddjobController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Oddjob::query()
            ->with(['client:id,name', 'category:id,name,slug'])
            ->where(function ($jobs) use ($request) {
                $jobs->where('status', OddjobStatus::Open);
                if ($request->user()) {
                    $jobs->orWhere(fn ($drafts) => $drafts->where('status', OddjobStatus::Draft)->where('user_id', $request->user()->id));
                }
            })
            ->latest('published_at');

        if ($search = trim((string) $request->string('q'))) {
            $query->where(function ($q) use ($search) {
                $q->whereLike('title', "%{$search}%")
                  ->orWhereLike('description', "%{$search}%");
            });
        }

        if ($categoryId = $request->integer('category_id')) {
            $query->where('category_id', $categoryId);
        }

        $oddJobs = $query->paginate(12)->withQueryString();

        return Inertia::render('Oddjobs/Index', [
            'oddJobs' => $oddJobs->through(fn (Oddjob $job) => [
                'uuid'         => $job->uuid,
                'title'        => $job->title,
                'description'  => $job->description,
                'pay_amount'   => (float) $job->pay_amount,
                'pay_method'   => $job->pay_method->value,
                'location'     => $job->location,
                'status'       => $job->status->value,
                'published_at' => $job->published_at?->toIso8601String(),
                'client'       => ['name' => $job->client->name],
                'category'     => $job->category ? ['name' => $job->category->name, 'slug' => $job->category->slug] : null,
            ]),
            'categories' => Category::orderBy('name')->get(['id', 'name', 'slug']),
            'filters'    => [
                'q'           => $request->string('q')->toString() ?: null,
                'category_id' => $request->integer('category_id') ?: null,
            ],
        ]);
    }

    public function show(Request $request, Oddjob $oddJob): Response
    {
        $oddJob->load(['client:id,name,email,phone', 'worker:id,name,email,phone', 'category:id,name,slug']);
        abort_if($oddJob->status === OddjobStatus::Draft && $request->user()?->id !== $oddJob->user_id, 404);

        $userId   = $request->user()?->id;
        $isOwner  = $userId === $oddJob->user_id;
        $isWorker = $userId !== null && $userId === $oddJob->assigned_to;
        $role = $request->user()?->role;

        // Contact details are only for the two parties of the job (and admins).
        $canSeeContact = $isOwner || $isWorker || $role === UserRole::Admin;

        $applications = $isOwner
            ? $oddJob->applications()->with('user:id,name,username')->latest()->get()
            : collect();

        $myApplication = $userId
            ? $oddJob->applications()->where('user_id', $userId)->first()
            : null;

        return Inertia::render('Oddjobs/Show', [
            'oddJob' => [
                'uuid'           => $oddJob->uuid,
                'title'          => $oddJob->title,
                'description'    => $oddJob->description,
                'pay_amount'     => (float) $oddJob->pay_amount,
                'pay_method'     => $oddJob->pay_method->value,
                'location'       => $oddJob->location,
                'status'         => $oddJob->status->value,
                'payment_status' => $oddJob->payment_status->value,
                'published_at'   => $oddJob->published_at?->toIso8601String(),
                'assigned_at'    => $oddJob->assigned_at?->toIso8601String(),
                'completed_at'   => $oddJob->completed_at?->toIso8601String(),
                'cancelled_at'   => $oddJob->cancelled_at?->toIso8601String(),
                'paid_at'        => $oddJob->paid_at?->toIso8601String(),
                'client'         => [
                    'name'  => $oddJob->client->name,
                    'email' => $canSeeContact ? $oddJob->client->email : null,
                    'phone' => $canSeeContact ? $oddJob->client->phone : null,
                ],
                'worker'         => $oddJob->worker ? [
                    'name'  => $oddJob->worker->name,
                    'email' => $canSeeContact ? $oddJob->worker->email : null,
                    'phone' => $canSeeContact ? $oddJob->worker->phone : null,
                ] : null,
                'category'       => $oddJob->category ? ['name' => $oddJob->category->name] : null,
            ],
            'applications' => $applications->map(fn ($a) => [
                'uuid'         => $a->uuid,
                'message'      => $a->message,
                'proposed_pay' => $a->proposed_pay !== null ? (float) $a->proposed_pay : null,
                'status'       => $a->status->value,
                'responded_at' => $a->responded_at?->toIso8601String(),
                'created_at'   => $a->created_at?->toIso8601String(),
                'user'         => ['name' => $a->user->name, 'username' => $a->user->username],
            ])->values(),
            'myApplication' => $myApplication ? [
                'uuid'    => $myApplication->uuid,
                'status'  => $myApplication->status->value,
                'message' => $myApplication->message,
            ] : null,
            'isOwner'   => $isOwner,
            'isWorker'  => $isWorker,
            'canPost'   => (bool) $request->user()?->canPost(),
            'canApply'  => (bool) $request->user()?->canApply(),
            'canCancel' => $isOwner && $oddJob->isCancellable(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->canPost(), 403);
        return Inertia::render('Oddjobs/Create', ['categories' => Category::orderBy('name')->get(['id', 'name'])]);
    }

    public function store(Request $request): \Illuminate\Http\RedirectResponse
    {
        abort_unless($request->user()->canPost(), 403);
        $data = $request->validate([
            'title'       => ['required', 'string', 'min:3', 'max:200'],
            'description' => ['required', 'string', 'min:10'],
            'category_id' => ['nullable', 'exists:categories,id'],
            'pay_amount'  => ['required', 'numeric', 'min:0'],
            'pay_method'  => ['required', 'in:cash,snacks,promise,bank_transfer,other'],
            'location'    => ['nullable', 'string', 'max:255'],
            'save_as_draft' => ['sometimes', 'boolean'],
        ]);

        unset($data['save_as_draft']);

        $oddJob = $request->user()->oddJobs()->create([
            ...$data,
            'status'       => $request->boolean('save_as_draft') ? OddjobStatus::Draft : OddjobStatus::Open,
            'published_at' => $request->boolean('save_as_draft') ? null : now(),
        ]);

        return redirect()->route('oddjobs.show', $oddJob);
    }

    public function publish(Request $request, Oddjob $oddJob): \Illuminate\Http\RedirectResponse
    {
        abort_unless($oddJob->user_id === $request->user()->id, 403);
        abort_unless($oddJob->status === OddjobStatus::Draft, 422);
        $oddJob->update(['status' => OddjobStatus::Open, 'published_at' => now()]);
        Inertia::flash('toast', ['type' => 'success', 'message' => 'Job is now open for applications.']);
        return to_route('oddjobs.show', $oddJob);
    }

    /** Stage 1: the work is done. Payment is a separate, later step. */
    public function complete(Request $request, Oddjob $oddJob): \Illuminate\Http\RedirectResponse
    {
        abort_unless($oddJob->user_id === $request->user()->id, 403);
        abort_unless($oddJob->status === OddjobStatus::InProgress, 422);

        $oddJob->update(['status' => OddjobStatus::Completed]);

        $oddJob->worker?->notifySafely(new OddjobCompleted($oddJob));

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Job marked as completed. Don’t forget to mark it as paid once you’ve paid.']);

        return back();
    }

    /** Stage 2: the worker has been paid. Only possible once the job is completed. */
    public function pay(Request $request, Oddjob $oddJob): \Illuminate\Http\RedirectResponse
    {
        abort_unless($oddJob->user_id === $request->user()->id, 403);
        abort_unless($oddJob->status === OddjobStatus::Completed, 422);
        abort_unless($oddJob->payment_status === PaymentStatus::Unpaid, 422);

        $oddJob->update(['payment_status' => PaymentStatus::Paid]);

        $oddJob->worker?->notifySafely(new OddjobPaid($oddJob));

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Job marked as paid.']);

        return back();
    }

    public function cancel(Request $request, Oddjob $oddJob): \Illuminate\Http\RedirectResponse
    {
        abort_unless($oddJob->user_id === $request->user()->id, 403);
        abort_unless($oddJob->isCancellable(), 422);

        $wasAssigned = $oddJob->status === OddjobStatus::InProgress;

        DB::transaction(fn () => $oddJob->cancel());

        if ($wasAssigned) {
            $oddJob->worker?->notifySafely(new OddjobCancelled($oddJob));
        }

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Job cancelled.']);

        return back();
    }
}
