<?php
namespace App\Models;

use App\Enums\ApplicationStatus;
use App\Observers\OddjobApplicationObserver;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\ObservedBy;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['oddjob_id', 'user_id', 'message', 'proposed_pay', 'status'])]
#[Table(key: 'uuid', keyType: 'string', incrementing: false)]
#[ObservedBy(OddjobApplicationObserver::class)]
class OddjobApplication extends Model
{
    use HasUuids;


    protected function casts(): array
    {
        return [
            'status'       => ApplicationStatus::class,
            'proposed_pay' => 'decimal:2',
            'responded_at' => 'datetime',
            'withdrawn_at' => 'datetime',
        ];
    }

    public function oddJob(): BelongsTo
    {
        return $this->belongsTo(Oddjob::class, 'oddjob_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class)->withTrashed();
    }
}
