<?php
namespace App\Enums;

use App\Enums\Concerns\HasValues;

enum PaymentStatus: string
{
    use HasValues;

    case Unpaid = 'unpaid';
    case Paid   = 'paid';
}
