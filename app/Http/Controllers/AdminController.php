<?php

namespace App\Http\Controllers;

use App\Models\Banner;
use App\Models\BlogPost;
use App\Models\Event;
use App\Models\GalleryItem;
use App\Models\Inquiry;
use App\Models\Registration;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\Speaker;
use App\Models\Testimonial;
use App\Models\User;
use Database\Seeders\EhubSeeder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AdminController extends Controller
{
    public function dashboard(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'registrations' => Registration::latest()->get(),
            'inquiries' => Inquiry::latest()->get(),
            'events' => Event::orderBy('id')->get(),
            'services' => Service::orderBy('sort_order')->get(),
            'speakers' => Speaker::orderBy('id')->get(),
            'banners' => Banner::orderBy('sort_order')->get(),
            'gallery' => GalleryItem::orderBy('id')->get(),
            'blogs' => BlogPost::orderBy('id')->get(),
            'testimonials' => Testimonial::orderBy('id')->get(),
            'users' => User::orderBy('id')->get(['id', 'name', 'email', 'phone', 'role', 'status', 'created_at']),
        ]);
    }

    public function updateRegistration(Request $request, Registration $registration): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'string', 'in:Pending,Confirmed,Attended,Cancelled'],
            'notes' => ['nullable', 'string', 'max:2000'],
        ]);

        $registration->update($validated);

        return back()->with('success', "Registration {$registration->reg_code} updated to {$registration->status}.");
    }

    public function destroyRegistration(Registration $registration): RedirectResponse
    {
        $code = $registration->reg_code;
        $registration->delete();

        return back()->with('success', "Deleted registration {$code}.");
    }

    public function exportRegistrations(): StreamedResponse
    {
        $registrations = Registration::latest()->get();
        $filename = 'ehub_delegate_registrations_' . now()->format('Y-m-d') . '.csv';

        return response()->streamDownload(function () use ($registrations) {
            $handle = fopen('php://output', 'w');
            fputcsv($handle, ['Reg ID', 'Delegate Name', 'Company', 'Designation', 'Email', 'Phone', 'Event', 'Status', 'Registered On', 'Notes']);

            foreach ($registrations as $r) {
                fputcsv($handle, [
                    $r->reg_code,
                    $r->name,
                    $r->company,
                    $r->designation,
                    $r->email,
                    $r->phone,
                    $r->event_name,
                    $r->status,
                    $r->created_at?->toDateTimeString() ?? '',
                    $r->notes ?? '',
                ]);
            }

            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv; charset=utf-8',
        ]);
    }

    public function updateInquiry(Request $request, Inquiry $inquiry): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'string', 'in:Opened,Replayed,Need Follow Up,Follow Up Scheduled,Closed'],
            'follow_up_date' => ['nullable', 'string', 'max:50'],
            'follow_up_time' => ['nullable', 'string', 'max:50'],
            'comments' => ['nullable', 'string', 'max:2000'],
        ]);

        $inquiry->update($validated);

        return back()->with('success', "Lead {$inquiry->inq_code} status updated.");
    }

    public function destroyInquiry(Inquiry $inquiry): RedirectResponse
    {
        $code = $inquiry->inq_code;
        $inquiry->delete();

        return back()->with('success', "Inquiry {$code} removed.");
    }

    public function storeEvent(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', 'in:conference,concert,awards'],
            'badge' => ['nullable', 'string', 'max:100'],
            'event_date' => ['required', 'string', 'max:50'],
            'time' => ['required', 'string', 'max:100'],
            'venue' => ['required', 'string', 'max:255'],
            'city' => ['nullable', 'string', 'max:255'],
            'short_desc' => ['required', 'string', 'max:1000'],
            'total_seats' => ['required', 'integer', 'min:1'],
            'image' => ['required', 'url', 'max:500'],
        ]);

        Event::create([
            ...$validated,
            'badge' => $validated['badge'] ?: ucfirst($validated['category']),
            'seats_remaining' => $validated['total_seats'],
            'full_desc' => $validated['short_desc'],
            'agenda' => [],
            'price' => 'Passes via Registration',
            'registration_open' => true,
        ]);

        return back()->with('success', 'New event added to portfolio.');
    }

    public function destroyEvent(Event $event): RedirectResponse
    {
        $title = $event->title;
        $event->delete();

        return back()->with('success', "Event \"{$title}\" deleted.");
    }

    public function updateVisibility(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'key' => ['required', 'string', 'in:eventsSection,servicesSection,gallerySection,blogSection,speakersSection,testimonialsSection'],
            'value' => ['required', 'boolean'],
        ]);

        SiteSetting::updateOrCreate(
            ['key' => $validated['key']],
            ['group' => 'visibility', 'value' => $validated['value'] ? 'true' : 'false']
        );

        $state = $validated['value'] ? 'ENABLED' : 'DISABLED';

        return back()->with('success', "Updated visibility: {$validated['key']} is now {$state}.");
    }

    public function updateSettings(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'phone' => ['required', 'string', 'max:100'],
            'phoneAlt' => ['nullable', 'string', 'max:100'],
            'email1' => ['required', 'email', 'max:255'],
            'shortAddress' => ['required', 'string', 'max:255'],
            'fullAddress' => ['required', 'string', 'max:500'],
            'recipient1' => ['required', 'email', 'max:255'],
            'recipient2' => ['nullable', 'email', 'max:255'],
            'recipient3' => ['nullable', 'email', 'max:255'],
        ]);

        foreach ($validated as $key => $val) {
            SiteSetting::updateOrCreate(
                ['key' => $key],
                ['group' => 'general', 'value' => $val ?? '']
            );
        }

        return back()->with('success', 'Website and recipient configuration successfully saved!');
    }

    public function resetDefaults(): RedirectResponse
    {
        EhubSeeder::seedDefaults();

        return back()->with('success', 'Store reset to official default data!');
    }
}
