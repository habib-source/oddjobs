<?php

namespace App\Http\Controllers\Admin;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    private const FILTERS = ['all', 'clients', 'workers', 'admins', 'suspended'];

    public function index(Request $request): Response
    {
        $q = $request->string('q')->toString();
        $filter = $request->string('filter')->toString();
        $filter = in_array($filter, self::FILTERS, true) ? $filter : 'all';

        $users = User::withTrashed()
            ->when($filter === 'suspended', fn ($query) => $query->onlyTrashed())
            ->when($filter === 'clients', fn ($query) => $query->whereIn('role', ['client', 'both']))
            ->when($filter === 'workers', fn ($query) => $query->whereIn('role', ['worker', 'both']))
            ->when($filter === 'admins', fn ($query) => $query->where('role', UserRole::Admin))
            ->when($q, fn ($query) => $query->where(function ($sub) use ($q) {
                $sub->whereLike('name', "%{$q}%")
                    ->orWhereLike('email', "%{$q}%");
            }))
            ->orderBy('name')
            ->paginate(20, ['id', 'name', 'email', 'role', 'deleted_at'])
            ->withQueryString();

        return Inertia::render('admin/users', [
            'q' => $q,
            'filter' => $filter,
            'users' => $users,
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

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Admin user created.']);

        return back();
    }

    public function toggle(Request $request, int $id): RedirectResponse
    {
        $user = User::withTrashed()->findOrFail($id);
        abort_if($user->role === UserRole::Admin, 403);

        DB::transaction(function () use ($user) {
            if ($user->trashed()) {
                $user->restore();

                return;
            }

            $user->suspend();
        });

        Log::info('Admin user action', ['admin' => $request->user()->id, 'user' => $user->id]);

        return back();
    }
}
