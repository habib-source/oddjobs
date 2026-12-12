<?php
use App\Http\Controllers\OddjobApplicationController;
use App\Http\Controllers\OddjobController;
use Illuminate\Support\Facades\Route;

Route::get('/oddjobs',            [OddjobController::class, 'index'])->name('oddjobs.index');
Route::middleware('auth')->get('/oddjobs/create', [OddjobController::class, 'create']);
Route::get('/oddjobs/{oddJob}',   [OddjobController::class, 'show'])->name('oddjobs.show');

Route::middleware('auth')->group(function () {
    Route::post('/oddjobs',                     [OddjobController::class, 'store'])->name('oddjobs.store');
    Route::post('/oddjobs/{oddJob}/publish',    [OddjobController::class, 'publish'])->name('oddjobs.publish');
    Route::post('/oddjobs/{oddJob}/complete',   [OddjobController::class, 'complete'])->name('oddjobs.complete');
    Route::post('/oddjobs/{oddJob}/pay',        [OddjobController::class, 'pay'])->name('oddjobs.pay');
    Route::post('/oddjobs/{oddJob}/cancel',     [OddjobController::class, 'cancel'])->name('oddjobs.cancel');

    Route::post('/oddjobs/{oddJob}/apply',      [OddjobApplicationController::class, 'store'])->name('oddjobs.apply');
    Route::post('/applications/{application}/accept',   [OddjobApplicationController::class, 'accept'])->name('applications.accept');
    Route::post('/applications/{application}/reject',   [OddjobApplicationController::class, 'reject'])->name('applications.reject');
    Route::post('/applications/{application}/withdraw', [OddjobApplicationController::class, 'withdraw'])->name('applications.withdraw');
});
