<?php

namespace App\Observers;

use App\Enums\ApplicationStatus;
use App\Models\OddjobApplication;

class OddjobApplicationObserver
{
    /**
     * Handle the OddjobApplication "created" event.
     */
    public function created(OddjobApplication $oddJobApplication): void
    {
        //
    }

    /**
     * Handle the OddjobApplication "updated" event.
     */
    public function updated(OddjobApplication $oddJobApplication): void
    {
        //
    }

    public function updating(OddjobApplication $application): void
    {
        if (! $application->isDirty('status')) {
            return;
        }

        match ($application->status) {
            ApplicationStatus::Accepted,
            ApplicationStatus::Rejected  => $application->responded_at ??= now(),
            ApplicationStatus::Withdrawn => $application->withdrawn_at ??= now(),
            default                      => null,
        };
    }

    /**
     * Handle the OddjobApplication "deleted" event.
     */
    public function deleted(OddjobApplication $oddJobApplication): void
    {
        //
    }

    /**
     * Handle the OddjobApplication "restored" event.
     */
    public function restored(OddjobApplication $oddJobApplication): void
    {
        //
    }

    /**
     * Handle the OddjobApplication "force deleted" event.
     */
    public function forceDeleted(OddjobApplication $oddJobApplication): void
    {
        //
    }
}
