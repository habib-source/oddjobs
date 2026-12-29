<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\WelcomeController;
use Illuminate\Support\Facades\Route;

Route::get('/', WelcomeController::class)->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('dashboard/posted', [DashboardController::class, 'posted'])->name('dashboard.posted');
    Route::get('dashboard/applications', [DashboardController::class, 'applications'])->name('dashboard.applications');
    Route::get('dashboard/working', [DashboardController::class, 'working'])->name('dashboard.working');

    Route::get('dashboard/notifications', [NotificationController::class, 'index'])->name('dashboard.notifications');
    Route::post('notifications/read-all', [NotificationController::class, 'readAll'])->name('notifications.read-all');
    Route::post('notifications/{id}/read', [NotificationController::class, 'read'])->name('notifications.read');
});

require __DIR__.'/settings.php';
require __DIR__.'/oddjobs.php';
require __DIR__.'/admin.php';
