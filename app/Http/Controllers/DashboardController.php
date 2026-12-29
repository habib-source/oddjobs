<?php

namespace App\Http\Controllers;

use App\Enums\ApplicationStatus;
use App\Enums\UserRole;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /** Send each role to its first sidebar section. */
    public function index(Request $request): RedirectResponse
    {
        $user = $request->user();

        if ($user->role === UserRole::Admin) {
            return to_route('admin.overview');
        }

        return to_route($user->canPost() ? 'dashboard.posted' : 'dashboard.applications');
    }

    /** Jobs I posted (as a client). */
    public function posted(Request $request): Response
    {
        abort_unless($request->user()->canPost(), 403);

        return Inertia::render('dashboard/posted', [
            'posted' => $request->user()->oddJobs()
                ->with('worker:id,name')
                ->withCount([
                    'applications',
                    'applications as pending_applications_count' => fn ($q) => $q->where('status', ApplicationStatus::Pending),
                ])
                ->latest()
                ->get(),
        ]);
    }

    /** Jobs I applied to (as a worker). */
    public function applications(Request $request): Response
    {
        abort_unless($request->user()->canApply(), 403);

        return Inertia::render('dashboard/applications', [
            'applications' => $request->user()->applications()->with('oddJob.client:id,name')->latest()->get(),
        ]);
    }

    /** Jobs I was accepted for (as a worker). */
    public function working(Request $request): Response
    {
        abort_unless($request->user()->canApply(), 403);

        return Inertia::render('dashboard/working', [
            'working' => $request->user()->assignedOddjobs()->with('client:id,name')->latest()->get(),
        ]);
    }
}
