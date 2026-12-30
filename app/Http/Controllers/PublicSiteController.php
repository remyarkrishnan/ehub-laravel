<?php

namespace App\Http\Controllers;

use App\Models\Banner;
use App\Models\BlogPost;
use App\Models\Event;
use App\Models\GalleryItem;
use App\Models\Inquiry;
use App\Models\NewsletterSubscriber;
use App\Models\Registration;
use App\Models\Service;
use App\Models\Speaker;
use App\Models\Testimonial;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PublicSiteController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('Home', [
            'banners' => Banner::where('is_active', true)->orderBy('sort_order')->get(),
            'events' => Event::orderBy('id')->get(),
            'services' => Service::where('is_active', true)->orderBy('sort_order')->get(),
            'speakers' => Speaker::where('is_featured', true)->orderBy('id')->get(),
            'gallery' => GalleryItem::orderBy('id')->get(),
            'testimonials' => Testimonial::where('is_active', true)->orderBy('id')->get(),
            'blogs' => BlogPost::where('is_published', true)->orderBy('id')->get(),
        ]);
    }

    public function about(): Response
    {
        return Inertia::render('About');
    }

    public function storeRegistration(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'event_name' => ['required', 'string', 'max:255'],
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'company' => ['required', 'string', 'max:255'],
            'designation' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:50'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ]);

        do {
            $regCode = 'REG-2026-' . random_int(1000, 9999);
        } while (Registration::where('reg_code', $regCode)->exists());

        $registration = Registration::create([
            ...$validated,
            'reg_code' => $regCode,
            'status' => 'Confirmed',
            'ticket_type' => 'Verified Pass',
        ]);

        $event = Event::where('title', $validated['event_name'])->first();
        if ($event && $event->seats_remaining > 0) {
            $event->decrement('seats_remaining');
        }

        return back()->with([
            'success' => 'Delegate registration verified successfully!',
            'createdRegistration' => $registration,
        ]);
    }

    public function storeInquiry(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['required', 'string', 'max:50'],
            'service' => ['required', 'string', 'max:255'],
            'message' => ['required', 'string', 'max:3000'],
        ]);

        do {
            $inqCode = 'INQ-2026-' . random_int(1000, 9999);
        } while (Inquiry::where('inq_code', $inqCode)->exists());

        Inquiry::create([
            ...$validated,
            'inq_code' => $inqCode,
            'status' => 'Opened',
            'assigned_to' => 'Operations Desk',
        ]);

        return back()->with('success', 'Thank you! Your event inquiry has been logged with our senior production team.');
    }

    public function storeNewsletter(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email', 'max:255'],
        ]);

        NewsletterSubscriber::firstOrCreate(['email' => $validated['email']]);

        return back()->with('success', 'Subscribed to Eventure Hub newsletter!');
    }
}
