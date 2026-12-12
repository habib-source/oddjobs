<?php

namespace Tests\Feature;

use App\Enums\ApplicationStatus;
use App\Enums\OddjobStatus;
use App\Enums\PaymentStatus;
use App\Models\Oddjob;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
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

    public function test_non_admins_cannot_open_the_admin_dashboard(): void
    {
        $this->get('/admin')->assertRedirect(route('login'));
        $this->actingAs(User::factory()->create())->get('/admin')->assertForbidden();
    }

    public function test_admin_sees_posted_in_progress_and_application_data(): void
    {
        $admin = User::factory()->admin()->create();
        $client = User::factory()->client()->create();
        $worker = User::factory()->worker()->create();

        $open = $this->job($client, OddjobStatus::Open);
        $progress = $this->job($client, OddjobStatus::InProgress, $worker);
        $unpaid = $this->job($client, OddjobStatus::Completed, $worker);
        $this->job($client, OddjobStatus::Draft);
        $open->applications()->create(['user_id' => $worker->id, 'message' => 'Pick me!', 'status' => ApplicationStatus::Pending]);

        $this->actingAs($admin)->get('/admin')->assertInertia(fn (Assert $page) => $page
            ->component('admin')
            ->where('tab', 'all')
            ->where('stats.posted jobs', 3)
            ->where('stats.open', 1)
            ->where('stats.in progress', 1)
            ->where('stats.awaiting payment', 1)
            ->where('stats.drafts', 1)
            ->where('stats.applications', 1)
            ->where('stats.pending applications', 1)
            ->has('jobs.data', 4)
            ->where('applications', null));

        $this->actingAs($admin)->get('/admin?tab=posted')->assertInertia(fn (Assert $page) => $page
            ->where('tab', 'posted')->has('jobs.data', 1)->where('jobs.data.0.uuid', $open->uuid)
            ->where('jobs.data.0.applications_count', 1));

        $this->actingAs($admin)->get('/admin?tab=in_progress')->assertInertia(fn (Assert $page) => $page
            ->has('jobs.data', 1)->where('jobs.data.0.uuid', $progress->uuid)
            ->where('jobs.data.0.worker.name', $worker->name));

        $this->actingAs($admin)->get('/admin?tab=applications')->assertInertia(fn (Assert $page) => $page
            ->where('tab', 'applications')->where('jobs', null)
            ->has('applications.data', 1)
            ->where('applications.data.0.user.name', $worker->name)
            ->where('applications.data.0.job.title', $open->title)
            ->where('applications.data.0.status', 'pending'));
    }

    public function test_unknown_tab_falls_back_to_all_jobs(): void
    {
        $this->actingAs(User::factory()->admin()->create())->get('/admin?tab=bogus')
            ->assertInertia(fn (Assert $page) => $page->where('tab', 'all'));
    }

    public function test_applications_still_list_when_their_job_was_removed(): void
    {
        $admin = User::factory()->admin()->create();
        $client = User::factory()->client()->create();
        $worker = User::factory()->worker()->create();
        $job = $this->job($client, OddjobStatus::Open);
        $job->applications()->create(['user_id' => $worker->id, 'message' => 'Pick me!', 'status' => ApplicationStatus::Pending]);
        $job->delete();

        $this->actingAs($admin)->get('/admin?tab=applications')->assertInertia(fn (Assert $page) => $page
            ->has('applications.data', 1)->where('applications.data.0.job.removed', true));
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
