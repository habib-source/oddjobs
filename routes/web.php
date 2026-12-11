<?php
use App\Http\Controllers\AdminController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\WelcomeController;
use Illuminate\Support\Facades\Route;

Route::get('/', WelcomeController::class)->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');

    Route::middleware('can:admin')->prefix('admin')->group(function () {
        Route::get('/', [AdminController::class, 'index'])->name('admin');
        Route::post('jobs/{oddJob}/{action}', [AdminController::class, 'job'])->whereIn('action', ['cancel', 'remove', 'restore', 'destroy'])->withTrashed();
        Route::post('users/{id}/toggle', [AdminController::class, 'user']);
        Route::post('users/admin', [AdminController::class, 'createAdmin'])->name('admin.users.create');
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/oddjobs.php';
