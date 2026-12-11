<?php
namespace App\Enums;

use App\Enums\Concerns\HasValues;

enum UserRole: string
{
    use HasValues;

    case Client = 'client';
    case Worker = 'worker';
    case Both   = 'both';
    case Admin  = 'admin';
}
