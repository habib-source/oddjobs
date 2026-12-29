<?php

namespace Tests\Feature;

use App\Enums\ApplicationStatus;
use App\Enums\OddjobStatus;
use App\Enums\PaymentStatus;
use App\Models\Oddjob;
use App\Models\User;
use App\Notifications\ApplicationAccepted;
use App\Notifications\OddjobCancelled;
use App\Notifications\OddjobCompleted;
use App\Notifications\OddjobPaid;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class OddjobWorkflowTest extends TestCase
{
    use RefreshDatabase;

    private function job(User $client, OddjobStatus $status = OddjobStatus::Open, ?User $worker = null, array $extra = []): Oddjob
    {
        return $client->oddJobs()->create([
            'title' => 'Find the cat',
            'description' => 'A very long description of the cat.',
            'pay_amount' => 1000,
            'pay_method' => 'cash',
            'status' => $status,
            'assigned_to' => $worker?->id,
            ...$extra,
        ]);
    }

    public function test_new_open_jobs_get_a_published_at_timestamp(): void
    {
        $client = User::factory()->client()->create();

        $this->actingAs($client)->post('/oddjobs', [
            'title' => 'Walk the dog',
            'description' => 'Sadaharu needs a long walk.',
            'pay_amount' => 500,
            'pay_method' => 'cash',
        ])->assertRedirect();

        $this->assertNotNull(Oddjob::firstOrFail()->published_at);
    }

    public function test_drafts_have_no_published_at_until_published(): void
    {
        $client = User::factory()->client()->create();

        $this->actingAs($client)->post('/oddjobs', [
            'title' => 'Walk the dog',
            'description' => 'Sadaharu needs a long walk.',
            'pay_amount' => 500,
            'pay_method' => 'cash',
            'save_as_draft' => true,
        ]);

        $job = Oddjob::firstOrFail();
        $this->assertSame(OddjobStatus::Draft, $job->status);
        $this->assertNull($job->published_at);

        $this->actingAs($client)->post("/oddjobs/{$job->uuid}/publish");
        $job->refresh();
        $this->assertSame(OddjobStatus::Open, $job->status);
        $this->assertNotNull($job->published_at);
    }

    public function test_roles_gate_posting_and_applying(): void
    {
        $client = User::factory()->client()->create();
        $worker = User::factory()->worker()->create();
        $both = User::factory()->create();
        $job = $this->job($client);

        $this->actingAs($worker)->get('/oddjobs/create')->assertForbidden();
        $this->actingAs($client)->get('/oddjobs/create')->assertOk();
        $this->actingAs($both)->get('/oddjobs/create')->assertOk();

        $apply = ['message' => 'I can find any cat.'];
        $this->actingAs($client)->post("/oddjobs/{$job->uuid}/apply", $apply)->assertForbidden();
        $this->actingAs($worker)->post("/oddjobs/{$job->uuid}/apply", $apply)->assertRedirect();
        $this->actingAs($both)->post("/oddjobs/{$job->uuid}/apply", $apply)->assertRedirect();

        $this->assertSame(2, $job->applications()->count());
    }

    public function test_complete_and_paid_are_separate_stages(): void
    {
        Notification::fake();
        $client = User::factory()->client()->create();
        $worker = User::factory()->worker()->create();
        $job = $this->job($client, OddjobStatus::InProgress, $worker);

        // Cannot pay a job that is not completed yet.
        $this->actingAs($client)->post("/oddjobs/{$job->uuid}/pay")->assertStatus(422);

        // Stage 1: completed, but NOT paid.
        $this->actingAs($client)->post("/oddjobs/{$job->uuid}/complete")->assertRedirect();
        $job->refresh();
        $this->assertSame(OddjobStatus::Completed, $job->status);
        $this->assertSame(PaymentStatus::Unpaid, $job->payment_status);
        $this->assertNotNull($job->completed_at);
        $this->assertNull($job->paid_at);
        Notification::assertSentTo($worker, OddjobCompleted::class);
        Notification::assertNotSentTo($worker, OddjobPaid::class);

        // Completing twice is not allowed.
        $this->actingAs($client)->post("/oddjobs/{$job->uuid}/complete")->assertStatus(422);

        // Stage 2: paid.
        $this->actingAs($client)->post("/oddjobs/{$job->uuid}/pay")->assertRedirect();
        $job->refresh();
        $this->assertSame(PaymentStatus::Paid, $job->payment_status);
        $this->assertNotNull($job->paid_at);
        Notification::assertSentTo($worker, OddjobPaid::class);

        // Paying twice is not allowed.
        $this->actingAs($client)->post("/oddjobs/{$job->uuid}/pay")->assertStatus(422);
    }

    public function test_only_the_owner_can_complete_or_pay(): void
    {
        $client = User::factory()->client()->create();
        $worker = User::factory()->worker()->create();
        $job = $this->job($client, OddjobStatus::InProgress, $worker);

        $this->actingAs($worker)->post("/oddjobs/{$job->uuid}/complete")->assertForbidden();
        $this->actingAs($worker)->post("/oddjobs/{$job->uuid}/pay")->assertForbidden();
    }

    public function test_client_can_cancel_an_open_job_and_pending_applications_are_rejected(): void
    {
        $client = User::factory()->client()->create();
        $worker = User::factory()->worker()->create();
        $job = $this->job($client);
        $job->applications()->create(['user_id' => $worker->id, 'message' => 'Pick me!', 'status' => ApplicationStatus::Pending]);

        $this->actingAs($client)->post("/oddjobs/{$job->uuid}/cancel")->assertRedirect();

        $job->refresh();
        $this->assertSame(OddjobStatus::Cancelled, $job->status);
        $this->assertNotNull($job->cancelled_at);
        $this->assertSame(ApplicationStatus::Rejected, $job->applications()->first()->status);
    }

    public function test_cancelling_an_in_progress_job_notifies_the_worker(): void
    {
        Notification::fake();
        $client = User::factory()->client()->create();
        $worker = User::factory()->worker()->create();
        $job = $this->job($client, OddjobStatus::InProgress, $worker);

        $this->actingAs($client)->post("/oddjobs/{$job->uuid}/cancel")->assertRedirect();

        $this->assertSame(OddjobStatus::Cancelled, $job->fresh()->status);
        Notification::assertSentTo($worker, OddjobCancelled::class);
    }

    public function test_cancel_is_owner_only_and_not_allowed_after_completion(): void
    {
        $client = User::factory()->client()->create();
        $other = User::factory()->create();
        $open = $this->job($client);
        $done = $this->job($client, OddjobStatus::Completed);

        $this->actingAs($other)->post("/oddjobs/{$open->uuid}/cancel")->assertForbidden();
        $this->actingAs($client)->post("/oddjobs/{$done->uuid}/cancel")->assertStatus(422);
        $this->assertSame(OddjobStatus::Open, $open->fresh()->status);
    }

    public function test_accepting_one_application_rejects_the_rest_and_assigns_the_worker(): void
    {
        Notification::fake();
        $client = User::factory()->client()->create();
        $a = User::factory()->worker()->create();
        $b = User::factory()->worker()->create();
        $job = $this->job($client);
        $appA = $job->applications()->create(['user_id' => $a->id, 'message' => 'Pick me!', 'status' => ApplicationStatus::Pending]);
        $appB = $job->applications()->create(['user_id' => $b->id, 'message' => 'No, me!', 'status' => ApplicationStatus::Pending]);

        $this->actingAs($client)->post("/applications/{$appA->uuid}/accept")->assertRedirect();

        $this->assertSame(OddjobStatus::InProgress, $job->fresh()->status);
        $this->assertSame($a->id, $job->fresh()->assigned_to);
        $this->assertSame(ApplicationStatus::Accepted, $appA->fresh()->status);
        $this->assertSame(ApplicationStatus::Rejected, $appB->fresh()->status);
        Notification::assertSentTo($a, ApplicationAccepted::class);
    }

    public function test_contact_details_are_hidden_from_strangers(): void
    {
        $client = User::factory()->client()->create(['phone' => '555-0100']);
        $worker = User::factory()->worker()->create(['phone' => '555-0200']);
        $stranger = User::factory()->create();
        $job = $this->job($client, OddjobStatus::InProgress, $worker);

        $this->get("/oddjobs/{$job->uuid}")->assertInertia(fn (Assert $page) => $page
            ->where('oddJob.client.email', null)->where('oddJob.client.phone', null)
            ->where('oddJob.worker.email', null));

        $this->actingAs($stranger)->get("/oddjobs/{$job->uuid}")->assertInertia(fn (Assert $page) => $page
            ->where('oddJob.client.email', null)->where('oddJob.worker.phone', null));

        $this->actingAs($worker)->get("/oddjobs/{$job->uuid}")->assertInertia(fn (Assert $page) => $page
            ->where('oddJob.client.email', $client->email)->where('oddJob.client.phone', '555-0100')
            ->where('canCancel', false));

        $this->actingAs($client)->get("/oddjobs/{$job->uuid}")->assertInertia(fn (Assert $page) => $page
            ->where('oddJob.worker.email', $worker->email)
            ->where('canCancel', true));
    }

    public function test_dashboard_lists_posted_applied_and_working_jobs_for_any_role(): void
    {
        $client = User::factory()->client()->create();
        $both = User::factory()->create();
        $posted = $this->job($both);
        $other = $this->job($client);
        $other->applications()->create(['user_id' => $both->id, 'message' => 'Pick me!', 'status' => ApplicationStatus::Pending]);
        $working = $this->job($client, OddjobStatus::InProgress, $both);

        $this->actingAs($both)->get('/dashboard')->assertRedirect(route('dashboard.posted'));
        $this->actingAs($both)->get('/dashboard/posted')->assertInertia(fn (Assert $page) => $page
            ->component('dashboard/posted')
            ->has('posted', 1)->where('posted.0.uuid', $posted->uuid));
        $this->actingAs($both)->get('/dashboard/applications')->assertInertia(fn (Assert $page) => $page
            ->component('dashboard/applications')
            ->has('applications', 1)->where('applications.0.odd_job.uuid', $other->uuid));
        $this->actingAs($both)->get('/dashboard/working')->assertInertia(fn (Assert $page) => $page
            ->component('dashboard/working')
            ->has('working', 1)->where('working.0.uuid', $working->uuid));

        $this->actingAs($client)->get('/dashboard/posted')->assertInertia(fn (Assert $page) => $page->has('posted', 2));
        $this->actingAs($client)->get('/dashboard/applications')->assertForbidden();
        $this->actingAs($client)->get('/dashboard/working')->assertForbidden();
    }

    public function test_notifications_can_be_marked_as_read(): void
    {
        $user = User::factory()->create();
        $other = User::factory()->create();
        $job = $this->job($user);

        foreach (range(1, 2) as $i) {
            $user->notifications()->create([
                'id' => (string) \Illuminate\Support\Str::uuid(),
                'type' => 'test',
                'data' => ['message' => "Update {$i}", 'oddjob_uuid' => $job->uuid],
            ]);
        }
        $first = $user->notifications()->first();

        $this->actingAs($user)->get('/dashboard/notifications')->assertInertia(fn (Assert $page) => $page
            ->component('dashboard/notifications')
            ->where('unreadNotifications', 2)
            ->has('notifications', 2));

        $this->actingAs($other)->post("/notifications/{$first->id}/read")->assertNotFound();
        $this->actingAs($user)->post("/notifications/{$first->id}/read")->assertRedirect(route('oddjobs.show', $job->uuid));
        $this->assertSame(1, $user->unreadNotifications()->count());

        $this->actingAs($user)->post('/notifications/read-all');
        $this->assertSame(0, $user->unreadNotifications()->count());
    }

    public function test_deleting_an_account_cancels_open_jobs_and_withdraws_applications(): void
    {
        $client = User::factory()->create();
        $other = User::factory()->client()->create();
        $mine = $this->job($client);
        $theirs = $this->job($other);
        $application = $theirs->applications()->create(['user_id' => $client->id, 'message' => 'Pick me!', 'status' => ApplicationStatus::Pending]);

        $this->actingAs($client)->delete(route('profile.destroy'), ['password' => 'password']);

        $this->assertSame(OddjobStatus::Cancelled, $mine->fresh()->status);
        $this->assertSame(ApplicationStatus::Withdrawn, $application->fresh()->status);
    }

    public function test_users_can_switch_role_but_admins_cannot(): void
    {
        $user = User::factory()->client()->create();
        $this->actingAs($user)->patch(route('profile.update'), ['name' => $user->name, 'email' => $user->email, 'role' => 'both']);
        $this->assertTrue($user->fresh()->canApply());

        $admin = User::factory()->admin()->create();
        $this->actingAs($admin)->patch(route('profile.update'), ['name' => $admin->name, 'email' => $admin->email, 'role' => 'worker']);
        $this->assertSame('admin', $admin->fresh()->role->value);
    }
}
