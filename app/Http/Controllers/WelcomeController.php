<?php
namespace App\Http\Controllers;

use App\Enums\UserRole;
use App\Models\Oddjob;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class WelcomeController extends Controller
{
    public function __invoke(): Response
    {
        $openJobs = Oddjob::query()
            ->with('client', 'category')
            ->open()
            ->latest('published_at')
            ->take(4)
            ->get();

        $featuredJobs = $openJobs->map(fn (Oddjob $job) => [
            'uuid'   => $job->uuid,
            'title'  => $job->title,
            'client' => $job->client->name,
            'pay'    => (float) $job->pay_amount,
            'tag'    => $job->category?->name,
            'desc'   => $job->description,
            'url'    => route('oddjobs.show', $job),
        ])->values();

        // Compact "Today's board" — same 4 open jobs, minimal shape
        $boardJobs = $openJobs->map(fn (Oddjob $job) => [
            'uuid'       => $job->uuid,
            'title'      => $job->title,
            'pay'        => (float) $job->pay_amount,
            'pay_method' => $job->pay_method->value,
        ])->values();

        $stats = [
            'completed' => Oddjob::where('status', 'completed')->count(),
            'workers'   => User::whereIn('role', [UserRole::Worker, UserRole::Both])->count(),
            'open'      => Oddjob::where('status', 'open')->count(),
        ];

        return Inertia::render('welcome', [
            'featuredJobs' => $featuredJobs,
            'boardJobs'    => $boardJobs,
            'stats'        => $stats,
        ]);
    }
}
