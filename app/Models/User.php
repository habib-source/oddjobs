<?php

namespace App\Models;

use App\Enums\ApplicationStatus;
use App\Enums\OddjobStatus;
use App\Enums\UserRole;
use Database\Factories\UserFactory;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Notifications\Notification;
use Illuminate\Support\Carbon;
use Laravel\Fortify\Contracts\PasskeyUser;
use Laravel\Fortify\PasskeyAuthenticatable;
use Laravel\Fortify\TwoFactorAuthenticatable;
use Throwable;

/**
 * @property int $id
 * @property string $name
 * @property string $email
 * @property Carbon|null $email_verified_at
 * @property string $password
 * @property string|null $two_factor_secret
 * @property string|null $two_factor_recovery_codes
 * @property Carbon|null $two_factor_confirmed_at
 * @property string|null $remember_token
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['name', 'email', 'password', 'role', 'username', 'bio', 'phone'])]
#[Hidden(['password', 'two_factor_secret', 'two_factor_recovery_codes', 'remember_token'])]
class User extends Authenticatable implements MustVerifyEmail, PasskeyUser
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable, SoftDeletes, PasskeyAuthenticatable, TwoFactorAuthenticatable;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            /* @chisel-2fa */
            'two_factor_confirmed_at' => 'datetime',
            /* @end-chisel-2fa */
            'role'              => UserRole::class,
        ];
    }

    public function oddJobs(): HasMany
    {
        return $this->hasMany(Oddjob::class);
    }

    public function assignedOddjobs(): HasMany
    {
        return $this->hasMany(Oddjob::class, 'assigned_to');
    }

    public function applications(): HasMany
    {
        return $this->hasMany(OddjobApplication::class);
    }

    public function canPost(): bool
    {
        return in_array($this->role, [UserRole::Client, UserRole::Both], true);
    }

    public function canApply(): bool
    {
        return in_array($this->role, [UserRole::Worker, UserRole::Both], true);
    }

    /**
     * Send a notification without letting a mail/transport failure break the
     * request that triggered it (the state change has already happened).
     */
    public function notifySafely(Notification $notification): void
    {
        try {
            $this->notify($notification);
        } catch (Throwable $e) {
            report($e);
        }
    }

    /**
     * Soft-delete the user, cancelling their open jobs and withdrawing their
     * pending applications so nothing is left dangling on the board.
     */
    public function suspend(): void
    {
        $this->oddJobs()->whereIn('status', [OddjobStatus::Draft, OddjobStatus::Open])->get()
            ->each->cancel();

        $this->applications()->where('status', ApplicationStatus::Pending)->get()
            ->each->update(['status' => ApplicationStatus::Withdrawn]);

        $this->delete();
    }
}
