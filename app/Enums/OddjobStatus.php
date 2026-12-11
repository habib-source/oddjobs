<?php
namespace App\Enums;

use App\Enums\Concerns\HasValues;

enum OddjobStatus: string
{
    use HasValues;

    case Draft      = 'draft';
    case Open       = 'open';
    case InProgress = 'in_progress';
    case Completed  = 'completed';
    case Cancelled  = 'cancelled';
}
