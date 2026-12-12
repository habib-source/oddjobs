<?php

use App\Http\Controllers\Admin\ApplicationController;
use App\Http\Controllers\Admin\JobController;
use App\Http\Controllers\Admin\OverviewController;
use App\Http\Controllers\Admin\UserController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified', 'can:admin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
    Route::get('overview', OverviewController::class)->name('overview');

    Route::get('jobs', [JobController::class, 'index'])->name('jobs.index');
    Route::post('jobs/{oddJob}/{action}', [JobController::class, 'action'])
        ->whereIn('action', ['cancel', 'remove', 'restore', 'destroy'])
        ->withTrashed()
        ->name('jobs.action');

    Route::get('applications', ApplicationController::class)->name('applications.index');

    Route::get('users', [UserController::class, 'index'])->name('users.index');
    Route::post('users/admin', [UserController::class, 'createAdmin'])->name('users.create');
    Route::post('users/{id}/toggle', [UserController::class, 'toggle'])->name('users.toggle');
});
