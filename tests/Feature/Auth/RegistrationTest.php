<?php

namespace Tests\Feature\Auth;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Fortify\Features;
use Tests\TestCase;

class RegistrationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->skipUnlessFortifyHas(Features::registration());
    }

    public function test_registration_screen_can_be_rendered()
    {
        $response = $this->get(route('register'));

        $response->assertOk();
    }

    public function test_new_users_can_register()
    {
        $response = $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'role' => 'worker',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        $this->assertAuthenticated();
        $response->assertRedirect(route('dashboard', absolute: false));
    }

    public function test_new_users_can_register_with_both_roles()
    {
        $this->post(route('register.store'), [
            'name' => 'Both User',
            'email' => 'both@example.com',
            'role' => 'both',
            'password' => 'password',
            'password_confirmation' => 'password',
        ])->assertSessionHasNoErrors();

        $user = User::where('email', 'both@example.com')->firstOrFail();
        $this->assertSame(UserRole::Both, $user->role);
        $this->assertTrue($user->canPost());
        $this->assertTrue($user->canApply());
    }

    public function test_registration_requires_a_valid_role_and_cannot_create_admins()
    {
        foreach ([null, 'admin', 'nonsense'] as $role) {
            $this->post(route('register.store'), [
                'name' => 'Sneaky',
                'email' => 'sneaky@example.com',
                'role' => $role,
                'password' => 'password',
                'password_confirmation' => 'password',
            ])->assertSessionHasErrors('role');
        }

        $this->assertDatabaseMissing('users', ['email' => 'sneaky@example.com']);
    }
}
