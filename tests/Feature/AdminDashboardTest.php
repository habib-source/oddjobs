<?php

namespace Tests\Feature;

use App\Enums\ApplicationStatus;
use App\Enums\OddjobStatus;
use App\Enums\PaymentStatus;
use App\Models\Oddjob;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminDashboardTest extends TestCase
{
    use RefreshDatabase;

    private function job(User $client, OddjobStatus $status, ?User $worker = null, array $extra = []): Oddjob
    {
        return $client->oddJobs()->create([
            'title' => 'Job '.fake()->unique()->word(),
            'description' => 'A very long description of the job.',
            'pay_amount' => 1000,
            'pay_method' => 'cash',
            'status' => $status,
            'assigned_to' => $worker?->id,
            ...$extra,
        ]);
    }

    public function test_admin_can_cancel_but_not_cancel_completed_jobs(): void
    {
        $admin = User::factory()->admin()->create();
        $client = User::factory()->client()->create();
        $open = $this->job($client, OddjobStatus::Open);
        $done = $this->job($client, OddjobStatus::Completed, extra: ['payment_status' => PaymentStatus::Paid]);

        $this->actingAs($admin)->post("/admin/jobs/{$open->uuid}/cancel")->assertRedirect();
        $this->actingAs($admin)->post("/admin/jobs/{$done->uuid}/cancel")->assertStatus(422);

        $this->assertSame(OddjobStatus::Cancelled, $open->fresh()->status);
        $this->assertSame(OddjobStatus::Completed, $done->fresh()->status);
    }

    public function test_suspending_a_user_cancels_their_jobs_and_restore_works(): void
    {
        $admin = User::factory()->admin()->create();
        $client = User::factory()->client()->create();
        $job = $this->job($client, OddjobStatus::Open);

        $this->actingAs($admin)->post("/admin/users/{$client->id}/toggle")->assertRedirect();
        $this->assertSoftDeleted($client);
        $this->assertSame(OddjobStatus::Cancelled, $job->fresh()->status);

        $this->actingAs($admin)->post("/admin/users/{$client->id}/toggle");
        $this->assertNotSoftDeleted($client);
    }
}
