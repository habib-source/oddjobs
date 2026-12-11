<?php
namespace App\Http\Controllers;

use App\Enums\ApplicationStatus;
use App\Enums\OddjobStatus;
use App\Models\Oddjob;
use App\Models\OddjobApplication;
use App\Notifications\ApplicationAccepted;
use App\Notifications\ApplicationReceived;
use Illuminate\Http\Request;

class OddjobApplicationController extends Controller
{
    public function store(Request $request, Oddjob $oddJob)
    {
        abort_unless(in_array($request->user()->role->value, ['worker', 'both'], true), 403);
        abort_unless($oddJob->status === OddjobStatus::Open, 422);

        abort_if($oddJob->user_id === $request->user()->id, 403);
        abort_if($oddJob->applications()->where('user_id', $request->user()->id)->exists(), 422);

        $data = $request->validate([
            'message'      => ['required', 'string', 'min:5'],
            'proposed_pay' => ['nullable', 'numeric', 'min:0'],
        ]);

        $application = $oddJob->applications()->create([
            ...$data,
            'user_id' => $request->user()->id,
            'status'  => ApplicationStatus::Pending,
        ]);

        $oddJob->client->notify(new ApplicationReceived($application));

        return back();
    }

    public function accept(OddjobApplication $application)
    {
        abort_unless($application->oddJob->user_id === auth()->id(), 403);
        abort_unless($application->status === ApplicationStatus::Pending && $application->oddJob->status === OddjobStatus::Open, 422);

        $application->update(['status' => ApplicationStatus::Accepted]);

        $application->oddJob->update([
            'status'      => OddjobStatus::InProgress,
            'assigned_to' => $application->user_id,
        ]);

        $application->user->notify(new ApplicationAccepted($application));

        $application->oddJob->applications()
            ->whereKeyNot($application->getKey())
            ->where('status', ApplicationStatus::Pending)
            ->each(fn ($a) => $a->update(['status' => ApplicationStatus::Rejected]));

        return back();
    }

    public function reject(OddjobApplication $application)
    {
        abort_unless($application->oddJob->user_id === auth()->id(), 403);
        abort_unless($application->status === ApplicationStatus::Pending && $application->oddJob->status === OddjobStatus::Open, 422);
        $application->update(['status' => ApplicationStatus::Rejected]);
        return back();
    }

    public function withdraw(OddjobApplication $application)
    {
        abort_unless($application->user_id === auth()->id(), 403);
        abort_unless($application->status === ApplicationStatus::Pending, 422);

        $application->update(['status' => ApplicationStatus::Withdrawn]);

        return back();
    }
}
