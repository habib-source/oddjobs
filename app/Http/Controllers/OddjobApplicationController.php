<?php

namespace App\Http\Controllers;

use App\Enums\ApplicationStatus;
use App\Enums\OddjobStatus;
use App\Models\Oddjob;
use App\Models\OddjobApplication;
use App\Notifications\ApplicationAccepted;
use App\Notifications\ApplicationReceived;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class OddjobApplicationController extends Controller
{
    public function store(Request $request, Oddjob $oddJob): RedirectResponse
    {
        abort_unless($request->user()->canApply(), 403);
        abort_unless($oddJob->status === OddjobStatus::Open, 422);

        abort_if($oddJob->user_id === $request->user()->id, 403);
        abort_if($oddJob->applications()->where('user_id', $request->user()->id)->exists(), 422);

        $data = $request->validate([
            'message' => ['required', 'string', 'min:5'],
            'proposed_pay' => ['nullable', 'numeric', 'min:0'],
        ]);

        $application = $oddJob->applications()->create([
            ...$data,
            'user_id' => $request->user()->id,
            'status' => ApplicationStatus::Pending,
        ]);

        $oddJob->client->notifySafely(new ApplicationReceived($application));

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Application sent.']);

        return back();
    }

    public function accept(Request $request, OddjobApplication $application): RedirectResponse
    {
        DB::transaction(function () use ($request, $application) {
            // Lock the job row so two accepts can't race each other.
            $job = Oddjob::whereKey($application->oddjob_id)->lockForUpdate()->firstOrFail();
            $application->refresh();

            abort_unless($job->user_id === $request->user()->id, 403);
            abort_unless($application->status === ApplicationStatus::Pending && $job->status === OddjobStatus::Open, 422);

            $application->update(['status' => ApplicationStatus::Accepted]);

            $job->update([
                'status' => OddjobStatus::InProgress,
                'assigned_to' => $application->user_id,
            ]);

            $job->applications()
                ->whereKeyNot($application->getKey())
                ->where('status', ApplicationStatus::Pending)
                ->get()
                ->each->update(['status' => ApplicationStatus::Rejected]);
        });

        // Notify only after everything is committed.
        $application->user->notifySafely(new ApplicationAccepted($application));

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Application accepted. The job is now in progress.']);

        return back();
    }

    public function reject(Request $request, OddjobApplication $application): RedirectResponse
    {
        abort_unless($application->oddJob->user_id === $request->user()->id, 403);
        abort_unless($application->status === ApplicationStatus::Pending && $application->oddJob->status === OddjobStatus::Open, 422);

        $application->update(['status' => ApplicationStatus::Rejected]);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Application rejected.']);

        return back();
    }

    public function withdraw(Request $request, OddjobApplication $application): RedirectResponse
    {
        abort_unless($application->user_id === $request->user()->id, 403);
        abort_unless($application->status === ApplicationStatus::Pending, 422);

        $application->update(['status' => ApplicationStatus::Withdrawn]);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Application withdrawn.']);

        return back();
    }
}
