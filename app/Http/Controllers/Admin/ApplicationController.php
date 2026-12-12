<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\OddjobApplication;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ApplicationController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $q = $request->string('q')->toString();

        $applications = OddjobApplication::query()
            ->with(['user:id,name,email', 'oddJob' => fn ($job) => $job->withTrashed()->with('client:id,name')])
            ->when($q, fn ($query) => $query->whereHas('oddJob', fn ($job) => $job->withTrashed()->whereLike('title', "%{$q}%")))
            ->latest()
            ->paginate(15)
            ->withQueryString()
            ->through(fn (OddjobApplication $a) => [
                'uuid' => $a->uuid,
                'status' => $a->status->value,
                'message' => $a->message,
                'proposed_pay' => $a->proposed_pay !== null ? (float) $a->proposed_pay : null,
                'created_at' => $a->created_at?->toIso8601String(),
                'user' => $a->user ? ['name' => $a->user->name, 'email' => $a->user->email] : null,
                'job' => $a->oddJob ? [
                    'uuid' => $a->oddJob->uuid,
                    'title' => $a->oddJob->title,
                    'status' => $a->oddJob->status->value,
                    'removed' => $a->oddJob->trashed(),
                    'client' => $a->oddJob->client?->name,
                ] : null,
            ]);

        return Inertia::render('admin/applications', [
            'q' => $q,
            'applications' => $applications,
        ]);
    }
}
