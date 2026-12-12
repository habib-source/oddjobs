<?php

namespace App\Observers;

use App\Enums\OddjobStatus;
use App\Enums\PaymentStatus;
use App\Models\Oddjob;

class OddjobObserver
{
    public function creating(Oddjob $oddJob): void
    {
        if ($oddJob->status === OddjobStatus::Open) {
            $oddJob->published_at ??= now();
        }
    }

    /**
     * Handle the Oddjob "created" event.
     */
    public function created(Oddjob $oddJob): void
    {
        //
    }

    /**
     * Handle the Oddjob "updated" event.
     */
    public function updated(Oddjob $oddJob): void
    {
        //
    }

    public function updating(Oddjob $oddJob): void
    {
        if ($oddJob->isDirty('status')) {
            match ($oddJob->status) {
                OddjobStatus::Open       => $oddJob->published_at ??= now(),
                OddjobStatus::InProgress => $oddJob->assigned_at  ??= now(),
                OddjobStatus::Completed  => $oddJob->completed_at ??= now(),
                OddjobStatus::Cancelled  => $oddJob->cancelled_at ??= now(),
                default                  => null,
            };
        }

        if ($oddJob->isDirty('payment_status')
            && $oddJob->payment_status === PaymentStatus::Paid) {
            $oddJob->paid_at ??= now();
        }
    }

    /**
     * Handle the Oddjob "deleted" event.
     */
    public function deleted(Oddjob $oddJob): void
    {
        //
    }

    /**
     * Handle the Oddjob "restored" event.
     */
    public function restored(Oddjob $oddJob): void
    {
        //
    }

    /**
     * Handle the Oddjob "force deleted" event.
     */
    public function forceDeleted(Oddjob $oddJob): void
    {
        //
    }
}
