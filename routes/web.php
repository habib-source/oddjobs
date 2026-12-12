<?php

use App\Enums\UserRole;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\WelcomeController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/', WelcomeController::class)->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function (Request $request) {
        if ($request->user()->role === UserRole::Admin) {
            return to_route('admin.overview');
        }

        return app()->call(DashboardController::class);
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/oddjobs.php';
require __DIR__.'/admin.php';
