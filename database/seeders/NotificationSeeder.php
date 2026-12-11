<?php
namespace Database\Seeders;

use Database\Seeders\Concerns\ReadsCsv;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class NotificationSeeder extends Seeder
{
    use ReadsCsv;

    public function run(): void
    {
        $rows = $this->readCsv('notifications.csv');

        foreach ($rows as $row) {
            $userId = SeedData::$users[strtolower($row['notifiable_email'])] ?? null;
            if (! $userId) {
                throw new \RuntimeException("Unknown notification recipient: {$row['notifiable_email']}");
            }

            // Replace {{job:ref}} and {{app:ref}} placeholders with real UUIDs
            $dataJson = preg_replace_callback(
                '/\{\{(job|app):([a-z0-9-]+)\}\}/',
                function ($m) {
                    $map = $m[1] === 'job' ? SeedData::$oddJobs : SeedData::$applications;
                    return $map[$m[2]] ?? $m[0];
                },
                $row['data_json'],
            );

            $data = json_decode($dataJson, true);
            if (json_last_error() !== JSON_ERROR_NONE) {
                throw new \RuntimeException("Bad JSON in notification row: {$row['data_json']}");
            }

            $createdAt = $this->csvDate($row['created_at']);

            DB::table('notifications')->insert([
                'id'              => Str::orderedUuid()->toString(),  // v7-compatible
                'type'            => $row['type'],
                'notifiable_type' => 'App\Models\User',
                'notifiable_id'   => $userId,
                'data'            => json_encode($data),
                'read_at'         => $this->csvDate($row['read_at']),
                'created_at'      => $createdAt,
                'updated_at'      => $createdAt,
                'deleted_at'      => null,
            ]);
        }
    }
}
