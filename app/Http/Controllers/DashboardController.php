<?php

namespace App\Http\Controllers;

use App\Enums\ApplicationStatus;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $user = $request->user();
        $canPost = $user->canPost();
        $canApply = $user->canApply();

        return Inertia::render('dashboard', [
            'canPost' => $canPost,
            'canApply' => $canApply,
            // Jobs I posted (as a client)
            'posted' => $canPost
                ? $user->oddJobs()
                    ->with('worker:id,name')
                    ->withCount([
                        'applications',
                        'applications as pending_applications_count' => fn ($q) => $q->where('status', ApplicationStatus::Pending),
                    ])
                    ->latest()
                    ->get()
                : [],
            // Jobs I was accepted for (as a worker)
            'working' => $canApply
                ? $user->assignedOddjobs()->with('client:id,name')->latest()->get()
                : [],
            // Jobs I applied to (as a worker)
            'applications' => $canApply
                ? $user->applications()->with('oddJob.client:id,name')->latest()->get()
                : [],
            'notifications' => $user->notifications()->take(10)->get()->map(fn ($n) => [
                'id' => $n->id,
                'message' => $n->data['message'] ?? '',
                'job' => $n->data['oddjob_uuid'] ?? null,
            ]),
        ]);
    }
}
