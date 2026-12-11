<?php

namespace App\Http\Controllers;

use App\Enums\ApplicationStatus;
use App\Enums\OddjobStatus;
use App\Enums\UserRole;
use App\Models\Oddjob;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;

class AdminController extends Controller
{
    public function index(Request $request): Response
    {
        $q = $request->string('q')->toString();

        return Inertia::render('admin', [
            'q' => $q,
            'stats' => [
                ...Oddjob::query()->toBase()->whereNull('deleted_at')->selectRaw('status, count(*) as total')->groupBy('status')->pluck('total', 'status'),
                'removed' => Oddjob::onlyTrashed()->count(),
                'users' => User::count(),
                'failed tasks' => DB::table('failed_jobs')->count(),
            ],
            'jobs' => Oddjob::withTrashed()->with('client:id,name')
                ->when($q, fn ($query) => $query->whereLike('title', "%{$q}%"))
                ->latest()->paginate(15)->withQueryString(),
            'users' => User::withTrashed()->orderBy('name')->get(['id', 'name', 'email', 'role', 'deleted_at']),
        ]);
    }


    public function createAdmin(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8'],
        ]);
        User::create([...$data, 'role' => UserRole::Admin]);
        return back()->with('success', 'Admin user created.');
    }

    public function job(Request $request, Oddjob $oddJob, string $action): RedirectResponse
    {
        DB::transaction(function () use ($oddJob, $action) {
            match ($action) {
                'cancel' => $this->cancel($oddJob),
                'remove' => $oddJob->delete(),
                'restore' => $oddJob->restore(),
                'destroy' => $this->destroy($oddJob),
            };
        });

        Log::info('Admin job action', ['admin' => $request->user()->id, 'job' => $oddJob->uuid, 'action' => $action]);
        Inertia::flash('toast', ['type' => 'success', 'message' => 'Job updated.']);

        // The job page no longer exists after a removal.
        return in_array($action, ['remove', 'destroy']) ? to_route('admin') : back();
    }

    public function user(Request $request, int $id): RedirectResponse
    {
        $user = User::withTrashed()->findOrFail($id);
        abort_if($user->role === UserRole::Admin, 403);

        DB::transaction(function () use ($user) {
            if ($user->trashed()) {
                $user->restore();

                return;
            }

            $user->oddJobs()->where('status', OddjobStatus::Open)->get()->each(fn ($job) => $this->cancel($job));
            $user->applications()->where('status', ApplicationStatus::Pending)->get()
                ->each->update(['status' => ApplicationStatus::Withdrawn]);
            $user->delete();
        });

        Log::info('Admin user action', ['admin' => $request->user()->id, 'user' => $user->id]);

        return back();
    }

    private function cancel(Oddjob $job): void
    {
        abort_if(in_array($job->status, [OddjobStatus::Completed, OddjobStatus::Cancelled]), 422);

        $job->update(['status' => OddjobStatus::Cancelled]);
        $job->applications()->where('status', ApplicationStatus::Pending)->get()
            ->each->update(['status' => ApplicationStatus::Rejected]);
    }

    private function destroy(Oddjob $job): void
    {
        DB::table('notifications')->where('data->oddjob_uuid', $job->uuid)->delete();
        $job->forceDelete();
    }
}
