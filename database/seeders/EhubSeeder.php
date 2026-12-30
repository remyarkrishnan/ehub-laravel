<?php

namespace Database\Seeders;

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
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class EhubSeeder extends Seeder
{
    public function run(): void
    {
        self::seedDefaults();
    }

    public static function seedDefaults(): void
    {
        // Admin Users
        User::updateOrCreate(
            ['email' => 'admin@ehub.events'],
            [
                'name' => 'Adarsh S.',
                'password' => Hash::make('password'),
                'role' => 'Super Administrator',
                'phone' => '+91 9400184465',
                'status' => 'Active',
            ]
        );
        User::updateOrCreate(
            ['email' => 'operations@ehub.events'],
            [
                'name' => 'Technical Staging Desk',
                'password' => Hash::make('password'),
                'role' => 'Event Manager',
                'phone' => '+91 96339 58465',
                'status' => 'Active',
            ]
        );
        User::updateOrCreate(
            ['email' => 'enquiries@ehub.events'],
            [
                'name' => 'CRM Coordinator',
                'password' => Hash::make('password'),
                'role' => 'Delegate Coordinator',
                'phone' => '+91 9400184465',
                'status' => 'Active',
            ]
        );

        // Site Settings & Visibility
        $generalSettings = [
            'siteName' => 'Eventure Hub',
            'siteTagline' => 'Shaping Unforgettable Moments',
            'phone' => '+91 9400184465',
            'phoneAlt' => '+91 96339 58465',
            'email1' => 'enquiries@ehub.events',
            'email2' => 'support@ehub.events',
            'email3' => 'info@ehub.events',
            'shortAddress' => 'KEK Tower, Vazuthacaud, Trivandrum',
            'fullAddress' => '3rd Floor, KEK Tower, Near Trivandrum Club, Vazuthacaud, Thiruvananthapuram, Kerala 695014',
            'facebook' => 'https://facebook.com/ehubevents',
            'linkedin' => 'https://linkedin.com/company/eventurehub',
            'twitter' => 'https://x.com/ehubevents',
            'instagram' => 'https://instagram.com/ehubevents',
            'recipient1' => 'enquiries@ehub.events',
            'recipient2' => 'adarsh7013a@gmail.com',
            'recipient3' => 'operations@ehub.events',
            'developedBy' => 'Qubit Codes',
        ];

        foreach ($generalSettings as $key => $val) {
            SiteSetting::updateOrCreate(
                ['key' => $key],
                ['group' => 'general', 'value' => $val]
            );
        }

        $visibilitySettings = [
            'eventsSection' => 'true',
            'servicesSection' => 'true',
            'gallerySection' => 'true',
            'blogSection' => 'true',
            'speakersSection' => 'true',
            'testimonialsSection' => 'true',
        ];

        foreach ($visibilitySettings as $key => $val) {
            SiteSetting::updateOrCreate(
                ['key' => $key],
                ['group' => 'visibility', 'value' => $val]
            );
        }

        // Banners
        Banner::truncate();
        $banners = [
            [
                'title' => 'Shaping Unforgettable Moments',
                'subtitle' => 'Event Management Redefined',
                'description' => 'From grand international conferences to electrifying live concerts, Eventure Hub delivers unmatched precision, world-class production, and seamless attendee experiences.',
                'date' => '2026-04-24',
                'time' => '09:00 AM',
                'location' => 'Lemon Tree Premier, Trivandrum',
                'badge' => 'Flagship Event',
                'cta_text' => 'Explore Events',
                'cta_link' => '#events',
                'secondary_cta' => 'Register Delegate',
                'secondary_link' => '#register',
                'image' => 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1920&q=80',
                'sort_order' => 1,
            ],
            [
                'title' => 'RESONANCE Live Musical Concert',
                'subtitle' => 'Fuel The Fire With Music, Not Drugs',
                'description' => 'Experience the magic of music led by renowned composer and singer Job Kurian, accompanied by gifted guitarist Crishna. A musical movement for hope and inspiration.',
                'date' => '2025-08-23',
                'time' => '06:30 PM',
                'location' => 'Tagore Theatre, Trivandrum',
                'badge' => 'Live Concert',
                'cta_text' => 'View Concert Details',
                'cta_link' => '#events',
                'secondary_cta' => 'Book Passes',
                'secondary_link' => '#register',
                'image' => 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1920&q=80',
                'sort_order' => 2,
            ],
            [
                'title' => 'MARPORTS Global Conference & Awards 2026',
                'subtitle' => 'Port-Shipowner Synergy 2.0 & Maritime Innovation',
                'description' => 'The premier global gathering uniting maritime leaders, shipowners, port authorities, and terminal visionaries to shape smart ports and green ocean trade.',
                'date' => '2026-04-24',
                'time' => '09:00 AM',
                'location' => 'Lemon Tree Premier Hotel, Trivandrum',
                'badge' => 'Global Conference',
                'cta_text' => 'Conference Agenda',
                'cta_link' => '#events',
                'secondary_cta' => 'Register Now',
                'secondary_link' => '#register',
                'image' => 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1920&q=80',
                'sort_order' => 3,
            ],
        ];
        foreach ($banners as $b) {
            Banner::create($b);
        }

        // Services
        Service::truncate();
        $services = [
            [
                'title' => 'Corporate Events',
                'icon' => 'fa-building',
                'short_desc' => 'From seminars to annual summits and high-stakes product launches, we craft seamless corporate experiences that elevate corporate brands.',
                'full_desc' => 'We provide end-to-end corporate event planning including stage design, audio-visual technical direction, badge systems, attendee registration desks, and VIP handling.',
                'features' => ['Annual General Meetings & Summits', 'Product Launches & Press Meets', 'Corporate Gala Dinners & Award Ceremonies', 'Keynote Audio-Visual Production'],
                'sort_order' => 1,
            ],
            [
                'title' => 'Exhibitions & Trade Shows',
                'icon' => 'fa-boxes-stacked',
                'short_desc' => 'We design and execute world-class trade expos, turnkey stall fabrications, and dynamic business-to-business networking lounges.',
                'full_desc' => 'Comprehensive expo management from floor plan engineering, shell-scheme fabrication, custom octanorm stalls, visitor access control, and lead retrieval scanning.',
                'features' => ['Turnkey Exhibition Stall Fabrication', 'Floor Plan & Traffic Engineering', 'B2B Buyer-Seller Lounges', 'Exhibitor Directory & Signage'],
                'sort_order' => 2,
            ],
            [
                'title' => 'Virtual & Hybrid Events',
                'icon' => 'fa-video',
                'short_desc' => 'Bridging global audiences through seamless 4K multi-camera streaming, interactive polling, and custom hybrid broadcasting platforms.',
                'full_desc' => 'Broadcast-quality hybrid infrastructure with zero-latency feeds, multilingual live interpretation, virtual exhibition booths, and cloud recording archives.',
                'features' => ['Broadcast Multi-Camera Live Relays', 'Interactive Q&A & Live Polling', 'Multilingual Simultaneous Translation', 'Virtual Attendee Portals'],
                'sort_order' => 3,
            ],
            [
                'title' => 'Destination Events',
                'icon' => 'fa-plane-departure',
                'short_desc' => 'From luxury backwater retreats in Kerala to majestic international destinations, we manage all logistics, travel, and hospitality.',
                'full_desc' => 'Full-scale destination management: luxury hotel block bookings, charter transit, curated cultural tours, bespoke welcome experiences, and 24/7 guest concierge.',
                'features' => ['Luxury Resort Booking & Negotiation', 'Airport Transfers & Fleet Management', 'Curated Cultural Experiences', 'Round-the-Clock Guest Concierge'],
                'sort_order' => 4,
            ],
            [
                'title' => 'Entertainment & Concerts',
                'icon' => 'fa-guitar',
                'short_desc' => 'Monumental live musical concerts, celebrity artist procurement, intelligent stage lighting, and calibrated line-array acoustics.',
                'full_desc' => 'High-voltage live concert engineering with international rider compliance, line-array audio tuning, intelligent beam moving heads, pyro FX, and crowd safety barriering.',
                'features' => ['Stadium Line-Array Sound Systems', 'Intelligent Stage Lighting & Lasers', 'Celebrity Artist Management', 'Security & Crowd Control Architecture'],
                'sort_order' => 5,
            ],
            [
                'title' => 'Weddings & Social Celebrations',
                'icon' => 'fa-gem',
                'short_desc' => 'Bespoke themed weddings, engagement galas, and milestone celebrations curated with unmatched grandeur and elegance.',
                'full_desc' => 'Transforming fairytale visions into reality: thematic set design, floral architecture, royal guest hospitality, gourmet catering coordination, and cinematic memories.',
                'features' => ['Thematic Mandap & Set Design', 'Bespoke Lighting & Floral Decor', 'Gourmet Catering Curation', 'Cinematic Photography & Film'],
                'sort_order' => 6,
            ],
            [
                'title' => 'Luxury Experiences',
                'icon' => 'fa-crown',
                'short_desc' => 'Exclusive VIP retreats, private yacht parties, high-net-worth networking salons, and invitation-only investor gatherings.',
                'full_desc' => 'Ultra-private luxury production catering to discerning elites with discreet security protocols, Michelin-inspired banqueting, and bespoke gift curations.',
                'features' => ['Private Yacht & Villa Experiences', 'Invitation-Only Investor Salons', 'Discreet Security Protocol', 'Haute Cuisine & Sommelier Services'],
                'sort_order' => 7,
            ],
        ];
        foreach ($services as $s) {
            Service::create($s);
        }

        // Events
        Event::truncate();
        $events = [
            [
                'title' => 'MARPORTS Global Conference & Awards 2026',
                'category' => 'conference',
                'badge' => 'Signature Conference',
                'event_date' => '2026-04-24',
                'time' => '09:00 AM - 06:00 PM IST',
                'venue' => 'Lemon Tree Premier Hotel, Trivandrum',
                'city' => 'Thiruvananthapuram, Kerala',
                'short_desc' => 'The premier global conference connecting maritime leaders, port authorities, and terminal visionaries to shape smart ports and green ocean logistics.',
                'full_desc' => "MARPORTS Global Conference & Awards 2026 is South Asia's flagship maritime and ports symposium. Focusing on 'Port-Shipowner Synergy 2.0', the summit will bring together port chairpersons, shipping titans, logistics innovators, and maritime policymakers.",
                'agenda' => [
                    ['time' => '08:30 AM', 'session' => 'Delegate Registration & Networking Breakfast'],
                    ['time' => '09:30 AM', 'session' => 'Inaugural Keynote: Decarbonization & Green Ports 2030'],
                    ['time' => '11:00 AM', 'session' => 'Panel: Port-Shipowner Synergy & Digital Automation'],
                    ['time' => '01:00 PM', 'session' => 'Executive Networking Luncheon'],
                    ['time' => '02:30 PM', 'session' => 'Technical Breakouts: Automated Stacking & Shore Power'],
                    ['time' => '05:00 PM', 'session' => 'MARPORTS Excellence Awards Gala Ceremony'],
                ],
                'price' => 'Complimentary for Verified Corporate Delegates',
                'seats_remaining' => 42,
                'total_seats' => 350,
                'image' => 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
                'registration_open' => true,
            ],
            [
                'title' => 'RESONANCE Live Musical Concert',
                'category' => 'concert',
                'badge' => 'Live Concert',
                'event_date' => '2025-08-23',
                'time' => '06:30 PM - 10:00 PM IST',
                'venue' => 'Tagore Theatre, Vazuthacaud',
                'city' => 'Thiruvananthapuram, Kerala',
                'short_desc' => "An electrifying musical movement led by legendary composer Job Kurian and guitar maestro Crishna under the banner 'Fuel The Fire With Music, Not Drugs'.",
                'full_desc' => 'RESONANCE is a grand musical convergence bringing soulful melodies, energetic rock fusion, and an empowering anti-substance message. Featuring master instrumentalists, immersive synchronized stage lighting, and pristine acoustic audio.',
                'agenda' => [
                    ['time' => '05:30 PM', 'session' => 'Gates Open & Pass Verification'],
                    ['time' => '06:30 PM', 'session' => 'Opening Set: Acoustic Guitar Showcase by Crishna'],
                    ['time' => '07:30 PM', 'session' => 'Headlining Performance: Job Kurian Live in Concert'],
                    ['time' => '09:45 PM', 'session' => 'Grand Finale Ensemble & Community Anthem'],
                ],
                'price' => 'Passes via Registration / Invitation',
                'seats_remaining' => 110,
                'total_seats' => 900,
                'image' => 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80',
                'registration_open' => true,
            ],
            [
                'title' => 'Resonance Music & Sound Awards (RMS)',
                'category' => 'awards',
                'badge' => 'Industry Gala',
                'event_date' => '2026-09-12',
                'time' => '07:00 PM - 11:30 PM IST',
                'venue' => 'Grand Hyatt Kochi Bolgatty',
                'city' => 'Kochi, Kerala',
                'short_desc' => 'Honoring musical excellence, audio engineering, live production technicians, and acoustic pioneers across the Indian subcontinent.',
                'full_desc' => 'An elite red-carpet ceremony acknowledging sound recordists, live sound mixers, stage technicians, and musical trailblazers who elevate live acoustic experiences.',
                'agenda' => [
                    ['time' => '06:30 PM', 'session' => 'Red Carpet & Welcome Cocktails'],
                    ['time' => '07:30 PM', 'session' => 'Awards Presentation - Technical Audio Categories'],
                    ['time' => '09:00 PM', 'session' => 'Musical Showcase & Lifetime Achievement Honor'],
                    ['time' => '10:15 PM', 'session' => 'Dinner Reception & Afterglow Party'],
                ],
                'price' => 'Invitation / Delegate Pass Required',
                'seats_remaining' => 65,
                'total_seats' => 400,
                'image' => 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
                'registration_open' => true,
            ],
            [
                'title' => 'International Maritime Green Shipping Symposium',
                'category' => 'conference',
                'badge' => 'Symposium',
                'event_date' => '2026-11-18',
                'time' => '09:30 AM - 05:30 PM IST',
                'venue' => 'Kochi Marriott Hotel, Edappally',
                'city' => 'Kochi, Kerala',
                'short_desc' => 'Exploring zero-emission propulsion, hydrogen bunkering, and smart inland waterways logistics across Indian subcontinental hubs.',
                'full_desc' => 'A targeted technical conclave exploring alternative marine fuels, electrification of coastal vessels, and environmental compliance frameworks.',
                'agenda' => [
                    ['time' => '09:00 AM', 'session' => 'Registration & Morning Tea'],
                    ['time' => '10:00 AM', 'session' => 'Keynote: Bio-LNG and Hydrogen Bunker Feasibility'],
                    ['time' => '02:00 PM', 'session' => 'Panel: Indian Coastal Green Shipping Corridor'],
                ],
                'price' => 'Corporate Registration Only',
                'seats_remaining' => 30,
                'total_seats' => 250,
                'image' => 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
                'registration_open' => true,
            ],
        ];
        foreach ($events as $e) {
            Event::create($e);
        }

        // Speakers
        Speaker::truncate();
        $speakers = [
            [
                'name' => 'Job Kurian',
                'role' => 'Renowned Composer, Vocalist & Music Producer',
                'event_name' => 'RESONANCE Live Musical Concert',
                'bio' => 'An iconic voice in Indian indie music and playback singing, acclaimed for high-octane stage energy and soulful regional anthems.',
                'image' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
            ],
            [
                'name' => 'Capt. Rajesh Nair',
                'role' => 'Maritime Operations Specialist & Port Advisor',
                'event_name' => 'MARPORTS Global Conference 2026',
                'bio' => 'Over 28 years commanding deep-sea container vessels and advising port trusts on automated vessel traffic management (VTS).',
                'image' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
            ],
            [
                'name' => 'Crishna',
                'role' => 'Master Guitarist & Fusion Specialist',
                'event_name' => 'RESONANCE Live Musical Concert',
                'bio' => 'Virtuoso guitarist known for intricate melodic improvisations, multi-effect soundscapes, and acoustic masterclasses.',
                'image' => 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80',
            ],
            [
                'name' => 'Dr. Sneha Varma',
                'role' => 'Sustainable Maritime Logistics Chair',
                'event_name' => 'MARPORTS Global Conference 2026',
                'bio' => 'Leading author and consultant on carbon-neutral port operations, AI predictive berthing, and renewable bunkering infrastructure.',
                'image' => 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
            ],
        ];
        foreach ($speakers as $sp) {
            Speaker::create($sp);
        }

        // Gallery
        GalleryItem::truncate();
        $gallery = [
            ['title' => 'MARPORTS Keynote Stage', 'category' => 'conferences', 'event_title' => 'MARPORTS Global Conference 2026', 'image' => 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80'],
            ['title' => 'RESONANCE Stadium Concert', 'category' => 'concerts', 'event_title' => 'RESONANCE Live Musical Concert', 'image' => 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80'],
            ['title' => 'Maritime Excellence Awards Gala', 'category' => 'corporate', 'event_title' => 'Resonance Music & Sound Awards', 'image' => 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80'],
            ['title' => 'Turnkey Trade Pavilion Expo', 'category' => 'exhibitions', 'event_title' => 'South Coast Marine Expo', 'image' => 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80'],
            ['title' => 'Lighting & Line Array Acoustics', 'category' => 'concerts', 'event_title' => 'RESONANCE Live Musical Concert', 'image' => 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80'],
            ['title' => 'B2B Shipowners Round Table', 'category' => 'conferences', 'event_title' => 'MARPORTS Global Conference 2026', 'image' => 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=80'],
        ];
        foreach ($gallery as $g) {
            GalleryItem::create($g);
        }

        // Testimonials
        Testimonial::truncate();
        $testimonials = [
            [
                'quote' => 'Eventure Hub executed the MARPORTS conference with breathtaking precision. Handling over 350 high-level maritime delegates with zero technical glitches is a testament to their professionalism.',
                'author' => 'Capt. Vivek Krishnan',
                'designation' => 'Managing Director, South Asian Maritime Authority',
                'company' => 'SAMA Logistics',
                'avatar' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
                'rating' => 5,
            ],
            [
                'quote' => 'The sound engineering, stage visuals, and crowd security at our RESONANCE concert at Tagore Theatre were world-class. Eventure Hub made sure the music touched every soul.',
                'author' => 'Job Kurian',
                'designation' => 'Vocalist & Composer',
                'company' => 'RESONANCE Movement',
                'avatar' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
                'rating' => 5,
            ],
            [
                'quote' => 'From custom stall fabrication to automated delegate check-in, Eventure Hub is our default production partner across South India. Reliable, innovative, and calm under pressure.',
                'author' => 'Deepak Nambiar',
                'designation' => 'Chief Marketing Officer',
                'company' => 'Apex Tech Summits',
                'avatar' => 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
                'rating' => 5,
            ],
        ];
        foreach ($testimonials as $t) {
            Testimonial::create($t);
        }

        // Blog Posts
        BlogPost::truncate();
        $blogs = [
            [
                'title' => 'How Intelligent Acoustics Transform High-Stakes Corporate Conferences',
                'category' => 'Technical Production',
                'published_date' => '2026-02-15',
                'read_time' => '5 min read',
                'author' => 'Production Bureau',
                'excerpt' => 'Reverberation management, speech intelligibility (STI), and zero-latency wireless microphones are crucial to keeping conference delegates engaged.',
                'image' => 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
                'content' => '<p>In an era of hybrid symposiums, audio clarity is the foundation of attendee retention. At Eventure Hub, we calculate the reverberation time (RT60) of every ballroom before speaker arrays are hung.</p><p>By implementing distributed digital signal processing (DSP) and Dante multi-channel audio networks, every spoken word in the front row matches the crystal-clear fidelity of the rear balcony.</p>',
            ],
            [
                'title' => 'Maritime Conclaves in Kerala: Why Port-Shipowner Synergy Matters More Than Ever',
                'category' => 'Maritime & Ports',
                'published_date' => '2026-01-20',
                'read_time' => '7 min read',
                'author' => 'Editorial Desk',
                'excerpt' => 'With the rise of green ocean corridors and digital terminal automation, MARPORTS 2026 is poised to set new regional benchmarks.',
                'image' => 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
                'content' => '<p>The Indian maritime landscape is witnessing tectonic shifts with mega-transshipment initiatives and green bunkering regulations. MARPORTS Global Conference 2026 serves as the primary neutral platform bringing shipowners and terminal operators into direct dialogue.</p>',
            ],
            [
                'title' => 'Behind the Curtains: Engineering Live Concert Sound at Scale',
                'category' => 'Concert Staging',
                'published_date' => '2025-12-10',
                'read_time' => '6 min read',
                'author' => 'Audio Engineering Team',
                'excerpt' => 'A deep dive into line-array rigging, phase alignment, and safety protocols for stadium-scale musical experiences.',
                'image' => 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
                'content' => '<p>When producing a concert like RESONANCE, the energy must translate with maximum punch without causing ear fatigue. We deploy calibrated line-array enclosures, cardioid subwoofer arrays, and real-time SPL monitoring to protect attendees while delivering heart-thumping dynamics.</p>',
            ],
        ];
        foreach ($blogs as $bl) {
            BlogPost::create($bl);
        }

        // Registrations
        Registration::truncate();
        $registrations = [
            [
                'reg_code' => 'REG-2026-0814',
                'name' => 'Dr. Kavitha Pillai',
                'email' => 'kavitha.pillai@cochinshipyard.com',
                'company' => 'Cochin Shipyard Limited',
                'designation' => 'VP Technical & Marine Engineering',
                'phone' => '+91 98470 12345',
                'event_name' => 'MARPORTS Global Conference & Awards 2026',
                'notes' => 'Attending Panel Session 2. Airport pickup requested.',
                'status' => 'Confirmed',
                'ticket_type' => 'VIP Corporate Delegate',
            ],
            [
                'reg_code' => 'REG-2026-0815',
                'name' => 'Arun Joseph',
                'email' => 'arun.j@dpworld.com',
                'company' => 'DP World Cochin',
                'designation' => 'General Manager - Operations',
                'phone' => '+91 94471 98765',
                'event_name' => 'MARPORTS Global Conference & Awards 2026',
                'notes' => 'Interested in the Decarbonization session.',
                'status' => 'Confirmed',
                'ticket_type' => 'Delegate Pass',
            ],
            [
                'reg_code' => 'REG-2026-0816',
                'name' => 'Siddharth Verma',
                'email' => 'siddharth@indianoceantrade.org',
                'company' => 'Indian Ocean Shippers Council',
                'designation' => 'Executive Director',
                'phone' => '+91 99955 43210',
                'event_name' => 'MARPORTS Global Conference & Awards 2026',
                'notes' => 'Speaker session coordination required.',
                'status' => 'Pending',
                'ticket_type' => 'Speaker Pass',
            ],
            [
                'reg_code' => 'REG-2025-0720',
                'name' => 'Ananya Ramesh',
                'email' => 'ananya.ramesh@gmail.com',
                'company' => 'Acoustic Arts Guild',
                'designation' => 'Creative Director',
                'phone' => '+91 98950 11223',
                'event_name' => 'RESONANCE Live Musical Concert',
                'notes' => '2 passes booked for evening session.',
                'status' => 'Confirmed',
                'ticket_type' => 'General Admission',
            ],
        ];
        foreach ($registrations as $r) {
            Registration::create($r);
        }

        // Inquiries
        Inquiry::truncate();
        $inquiries = [
            [
                'inq_code' => 'INQ-2026-1042',
                'name' => 'Gopakumar M.',
                'email' => 'gopakumar@keralatourism.org',
                'phone' => '+91 94470 55443',
                'service' => 'Corporate Events',
                'message' => 'Requesting proposal and stage design RFP for the Kerala Global Investment Summit 2026 (approx 1,200 delegates).',
                'status' => 'Opened',
                'assigned_to' => 'Operations Desk',
                'follow_up_date' => '2026-04-15',
                'follow_up_time' => '11:00 AM',
            ],
            [
                'inq_code' => 'INQ-2026-1043',
                'name' => 'Sunitha George',
                'email' => 'sunitha@maritimemedia.in',
                'phone' => '+91 98471 22334',
                'service' => 'Exhibitions & Trade Shows',
                'message' => 'Need 24 shell-scheme booths and registration counters for the South Coast Marine Expo at Bolgatty Palace.',
                'status' => 'Follow Up Scheduled',
                'assigned_to' => 'Stall Fabrication Team',
                'follow_up_date' => '2026-04-16',
                'follow_up_time' => '03:30 PM',
            ],
        ];
        foreach ($inquiries as $i) {
            Inquiry::create($i);
        }
    }
}
