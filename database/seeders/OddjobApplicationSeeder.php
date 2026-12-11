<?php
namespace Database\Seeders;

use App\Models\OddjobApplication;
use Database\Seeders\Concerns\ReadsCsv;
use Illuminate\Database\Seeder;

class OddjobApplicationSeeder extends Seeder
{
    use ReadsCsv;

    public function run(): void
    {
        $rows = $this->readCsv('oddjob_applications.csv');

        foreach ($rows as $row) {
            $jobUuid = SeedData::$oddJobs[$row['oddjob_ref']] ?? null;
            if (! $jobUuid) {
                throw new \RuntimeException("Unknown oddjob ref: {$row['oddjob_ref']}");
            }

            $applicantId = SeedData::$users[strtolower($row['applicant_email'])] ?? null;
            if (! $applicantId) {
                throw new \RuntimeException("Unknown applicant email: {$row['applicant_email']}");
            }

            $application = new OddjobApplication();
            $application->forceFill([
                'oddjob_id'     => $jobUuid,
                'user_id'       => $applicantId,
                'message'       => $row['message'],
                'proposed_pay'  => $row['proposed_pay'] !== '' ? $row['proposed_pay'] : null,
                'status'        => $row['status'],
                'responded_at'  => $this->csvDate($row['responded_at']),
                'withdrawn_at'  => $this->csvDate($row['withdrawn_at']),
                'created_at'    => $this->csvDate($row['created_at']),
                'updated_at'    => $this->csvDate($row['created_at']),
            ])->save();

            SeedData::$applications[$row['ref']] = $application->uuid;
        }
    }
}
