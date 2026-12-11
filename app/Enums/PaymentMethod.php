<?php
namespace App\Enums;

use App\Enums\Concerns\HasValues;

enum PaymentMethod: string
{
    use HasValues;

    case Cash         = 'cash';
    case Snacks       = 'snacks';
    case Promise      = 'promise';
    case BankTransfer = 'bank_transfer';
    case Other        = 'other';
}
