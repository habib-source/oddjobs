<?php

namespace App\Http\Controllers\Admin;

use App\Enums\OddjobStatus;
use App\Http\Controllers\Controller;
use App\Models\Oddjob;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;

class JobController extends Controller
{
    private const FILTERS = ['all', 'posted', 'in_progress'];

    public function index(Request $request): Response
    {
        $q = $request->string('q')->toString();
        $filter = $request->string('filter')->toString();
        $filter = in_array($filter, self::FILTERS, true) ? $filter : 'all';

        $jobs = Oddjob::withTrashed()
            ->with(['client:id,name', 'worker:id,name'])
            ->withCount('applications')
            ->when($filter === 'posted', fn ($query) => $query->where('status', OddjobStatus::Open))
            ->when($filter === 'in_progress', fn ($query) => $query->where('status', OddjobStatus::InProgress))
            ->when($q, fn ($query) => $query->whereLike('title', "%{$q}%"))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('admin/jobs', [
            'q' => $q,
            'filter' => $filter,
            'jobs' => $jobs,
        ]);
    }

    public function action(Request $request, Oddjob $oddJob, string $action): RedirectResponse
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
        Inertia::flash('toast', ['type' => 'success', 'message' => match ($action) {
            'cancel' => 'Job cancelled.',
            'remove' => 'Job hidden.',
            'restore' => 'Job restored.',
            'destroy' => 'Job permanently deleted.',
        }]);

        $cameFromJobPage = str_contains(url()->previous(), '/oddjobs/'.$oddJob->uuid);

        return in_array($action, ['remove', 'destroy'], true) && $cameFromJobPage
            ? to_route('admin.jobs.index')
            : back();
    }

    private function cancel(Oddjob $job): void
    {
        abort_unless($job->isCancellable(), 422);

        $job->cancel();
    }

    private function destroy(Oddjob $job): void
    {
        DB::table('notifications')->where('data->oddjob_uuid', $job->uuid)->delete();
        $job->forceDelete();
    }
}
