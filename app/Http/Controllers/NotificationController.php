<?php

namespace App\Http\Controllers;

use App\Models\Oddjob;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NotificationController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('dashboard/notifications', [
            'notifications' => $request->user()->notifications()->take(50)->get()->map(fn ($n) => [
                'id' => $n->id,
                'message' => $n->data['message'] ?? '',
                'job' => $n->data['oddjob_uuid'] ?? null,
                'read' => $n->read_at !== null,
            ]),
        ]);
    }

    /** Mark one notification as read, then open its job if it still exists. */
    public function read(Request $request, string $id): RedirectResponse
    {
        $notification = $request->user()->notifications()->findOrFail($id);
        $notification->markAsRead();

        $uuid = $notification->data['oddjob_uuid'] ?? null;

        return $uuid && Oddjob::where('uuid', $uuid)->exists()
            ? to_route('oddjobs.show', $uuid)
            : back();
    }

    public function readAll(Request $request): RedirectResponse
    {
        $request->user()->unreadNotifications()->update(['read_at' => now()]);

        return back();
    }
}
