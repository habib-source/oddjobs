<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $user = $request->user();

        return Inertia::render('dashboard', [
            'posted' => $user->oddJobs()->withCount('applications')->latest()->get(),
            'working' => $user->assignedOddjobs()->latest()->get(),
            'applications' => $user->applications()->with('oddJob')->latest()->get(),
            'notifications' => $user->notifications()->take(10)->get()->map(fn ($n) => [
                'id' => $n->id,
                'message' => $n->data['message'] ?? '',
                'job' => $n->data['oddjob_uuid'] ?? null,
            ]),
        ]);
    }
}
