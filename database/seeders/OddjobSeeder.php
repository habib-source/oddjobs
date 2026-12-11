<?php
namespace Database\Seeders;

use App\Models\Category;
use App\Models\Oddjob;
use Database\Seeders\Concerns\ReadsCsv;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class OddjobSeeder extends Seeder
{
    use ReadsCsv;

    public function run(): void
    {
        $rows = $this->readCsv('oddjobs.csv');

        // Cache categories once
        $categoryIds = Category::pluck('id', 'slug')->all();

        foreach ($rows as $row) {
            $clientId = SeedData::$users[strtolower($row['client_email'])] ?? null;
            if (! $clientId) {
                throw new \RuntimeException("Unknown client email: {$row['client_email']}");
            }

            $assignedTo = null;
            if ($row['assigned_worker_email'] !== '') {
                $assignedTo = SeedData::$users[strtolower($row['assigned_worker_email'])] ?? null;
                if (! $assignedTo) {
                    throw new \RuntimeException("Unknown worker email: {$row['assigned_worker_email']}");
                }
            }

            $job = new Oddjob();
            $job->forceFill([
                'user_id'        => $clientId,
                'assigned_to'    => $assignedTo,
                'category_id'    => $categoryIds[$row['category_slug']] ?? null,
                'title'          => $row['title'],
                'description'    => $row['description'],
                'pay_amount'     => $row['pay_amount'],
                'pay_method'     => $row['pay_method'],
                'location'       => $row['location'] !== '' ? $row['location'] : null,
                'status'         => $row['status'],
                'payment_status' => $row['payment_status'],
                'published_at'   => $this->csvDate($row['published_at']),
                'assigned_at'    => $this->csvDate($row['assigned_at']),
                'completed_at'   => $this->csvDate($row['completed_at']),
                'cancelled_at'   => $this->csvDate($row['cancelled_at']),
                'paid_at'        => $this->csvDate($row['paid_at']),
                'created_at'     => $this->csvDate($row['created_at']),
                'updated_at'     => $this->csvDate($row['created_at']),
            ])->save();

            SeedData::$oddJobs[$row['ref']] = $job->uuid;
        }
    }
}
