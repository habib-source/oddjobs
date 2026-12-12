<?php
namespace App\Models;

use App\Enums\ApplicationStatus;
use App\Enums\OddjobStatus;
use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;
use App\Observers\OddjobObserver;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\ObservedBy;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

#[Fillable(['user_id', 'assigned_to', 'category_id', 'title', 'description', 'pay_amount', 'pay_method', 'location', 'status', 'payment_status', 'published_at'])]
#[Table(key: 'uuid', keyType: 'string', incrementing: false)]
#[ObservedBy(OddjobObserver::class)]
class Oddjob extends Model
{
    use SoftDeletes, HasUuids;


    protected function casts(): array
    {
        return [
            'status'         => OddjobStatus::class,
            'payment_status' => PaymentStatus::class,
            'pay_method'     => PaymentMethod::class,
            'pay_amount'     => 'decimal:2',
            'published_at'   => 'datetime',
            'assigned_at'    => 'datetime',
            'completed_at'   => 'datetime',
            'cancelled_at'   => 'datetime',
            'paid_at'        => 'datetime',
        ];
    }

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    public function client(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id')->withTrashed();
    }

    public function worker(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_to')->withTrashed();
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function applications(): HasMany
    {
        return $this->hasMany(OddjobApplication::class, 'oddjob_id');
    }

    public function scopeOpen(Builder $q): Builder
    {
        return $q->where('status', OddjobStatus::Open);
    }

    /** A job can be cancelled until it is completed (or already cancelled). */
    public function isCancellable(): bool
    {
        return in_array($this->status, [OddjobStatus::Draft, OddjobStatus::Open, OddjobStatus::InProgress], true);
    }

    /** Cancel the job and reject whatever applications were still waiting. */
    public function cancel(): void
    {
        $this->update(['status' => OddjobStatus::Cancelled]);

        $this->applications()
            ->where('status', ApplicationStatus::Pending)
            ->get()
            ->each->update(['status' => ApplicationStatus::Rejected]);
    }
}
