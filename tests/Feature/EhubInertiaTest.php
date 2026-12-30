<?php

namespace Tests\Feature;

use App\Models\Event;
use App\Models\Inquiry;
use App\Models\Registration;
use App\Models\SiteSetting;
use App\Models\User;
use Database\Seeders\EhubSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class EhubInertiaTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(EhubSeeder::class);
    }

    public function test_home_page_renders_inertia_with_seeded_data(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Home')
                ->has('banners', 3)
                ->has('events', 4)
                ->has('services', 7)
                ->has('speakers', 4)
                ->has('gallery', 6)
                ->has('testimonials', 3)
                ->has('blogs', 3)
            );
    }

    public function test_about_page_renders_inertia(): void
    {
        $this->get('/about')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('About')
            );
    }

    public function test_delegate_registration_persists_and_decrements_seats(): void
    {
        $event = Event::first();
        $initialSeats = $event->seats_remaining;

        $this->post('/registrations', [
            'event_name' => $event->title,
            'name' => 'Dr. Meera Nair',
            'email' => 'meera@porttrust.in',
            'company' => 'Cochin Port Authority',
            'designation' => 'Chief Engineer',
            'phone' => '+91 98470 55555',
            'notes' => 'Vegetarian meal',
        ])->assertRedirect();

        $this->assertDatabaseHas('registrations', [
            'email' => 'meera@porttrust.in',
            'event_name' => $event->title,
            'status' => 'Confirmed',
        ]);

        $this->assertSame($initialSeats - 1, $event->fresh()->seats_remaining);
    }

    public function test_inquiry_and_newsletter_submissions_persist(): void
    {
        $this->post('/inquiries', [
            'name' => 'Vikram Menon',
            'email' => 'vikram@corp.in',
            'phone' => '+91 99950 11111',
            'service' => 'Corporate Events',
            'message' => 'Need full turnkey production for annual summit.',
        ])->assertRedirect();

        $this->assertDatabaseHas('inquiries', [
            'email' => 'vikram@corp.in',
            'status' => 'Opened',
        ]);

        $this->post('/newsletter', [
            'email' => 'subscriber@ehub.events',
        ])->assertRedirect();

        $this->assertDatabaseHas('newsletter_subscribers', [
            'email' => 'subscriber@ehub.events',
        ]);
    }

    public function test_admin_requires_authentication_and_loads_dashboard_after_login(): void
    {
        $this->get('/admin')->assertRedirect('/login');

        $admin = User::where('email', 'admin@ehub.events')->firstOrFail();

        $this->actingAs($admin)
            ->get('/admin')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Dashboard')
                ->has('registrations')
                ->has('inquiries')
                ->has('events')
                ->has('users')
            );
    }

    public function test_admin_can_update_registration_visibility_and_export_csv(): void
    {
        $admin = User::where('email', 'admin@ehub.events')->firstOrFail();
        $reg = Registration::firstOrFail();

        $this->actingAs($admin)
            ->patch("/admin/registrations/{$reg->id}", [
                'status' => 'Attended',
                'notes' => 'Checked in at Gate A',
            ])
            ->assertRedirect();

        $this->assertSame('Attended', $reg->fresh()->status);

        $this->actingAs($admin)
            ->patch('/admin/visibility', [
                'key' => 'blogSection',
                'value' => false,
            ])
            ->assertRedirect();

        $this->assertFalse(SiteSetting::visibilityMap()['blogSection']);

        $csvResponse = $this->actingAs($admin)->get('/admin/registrations/export');
        $csvResponse->assertOk();
        $this->assertStringContainsString('text/csv', $csvResponse->headers->get('content-type'));
    }
}
