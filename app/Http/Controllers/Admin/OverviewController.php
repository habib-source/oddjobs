<?php

namespace App\Http\Controllers\Admin;

use App\Enums\ApplicationStatus;
use App\Enums\OddjobStatus;
use App\Enums\PaymentStatus;
use App\Http\Controllers\Controller;
use App\Models\Oddjob;
use App\Models\OddjobApplication;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class OverviewController extends Controller
{
    public function __invoke(): Response
    {
        $byStatus = Oddjob::query()->toBase()->whereNull('deleted_at')
            ->selectRaw('status, count(*) as total')->groupBy('status')->pluck('total', 'status');
        $count = fn (OddjobStatus $s): int => (int) ($byStatus[$s->value] ?? 0);

        return Inertia::render('admin/overview', [
            'stats' => [
                'posted jobs' => $byStatus->sum() - $count(OddjobStatus::Draft),
                'open' => $count(OddjobStatus::Open),
                'in progress' => $count(OddjobStatus::InProgress),
                'completed' => $count(OddjobStatus::Completed),
                'awaiting payment' => Oddjob::where('status', OddjobStatus::Completed)->where('payment_status', PaymentStatus::Unpaid)->count(),
                'cancelled' => $count(OddjobStatus::Cancelled),
                'drafts' => $count(OddjobStatus::Draft),
                'removed' => Oddjob::onlyTrashed()->count(),
                'applications' => OddjobApplication::count(),
                'pending applications' => OddjobApplication::where('status', ApplicationStatus::Pending)->count(),
                'users' => User::count(),
                'failed tasks' => DB::table('failed_jobs')->count(),
            ],
        ]);
    }
}
