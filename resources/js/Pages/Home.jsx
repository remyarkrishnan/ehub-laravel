import { useEffect, useRef, useState } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import SiteHeader from '../Components/SiteHeader';
import SiteFooter from '../Components/SiteFooter';
import StatNumber from '../Components/StatNumber';
import RegistrationModal from '../Components/RegistrationModal';
import Toast from '../Components/Toast';

export default function Home({
    banners = [],
    events = [],
    services = [],
    speakers = [],
    gallery = [],
    testimonials = [],
    blogs = [],
}) {
    const { settings = {}, visibility = {}, flash = {} } = usePage().props;

    // Hero Slider state
    const [currentSlide, setCurrentSlide] = useState(0);

    // Difference comparison slider state
    const [diffPercent, setDiffPercent] = useState(50);
    const diffContainerRef = useRef(null);
    const isDraggingDiff = useRef(false);

    // Section filters & carousels
    const [eventCategory, setEventCategory] = useState('all');
    const [galleryCategory, setGalleryCategory] = useState('all');
    const [testimonialIdx, setTestimonialIdx] = useState(0);

    // Modals & Lightbox
    const [regModal, setRegModal] = useState({ open: false, eventTitle: '' });
    const [agendaEvent, setAgendaEvent] = useState(null);
    const [activeService, setActiveService] = useState(null);
    const [activeBlog, setActiveBlog] = useState(null);
    const [lightbox, setLightbox] = useState(null);
    const [toast, setToast] = useState(null);

    // Soundwave canvas ref
    const waveCanvasRef = useRef(null);

    // Contact / RFP Form
    const contactForm = useForm({
        name: '',
        email: '',
        phone: '',
        service: 'Corporate Events',
        message: '',
    });

    const showToast = (message, type = 'success') => setToast({ message, type });

    useEffect(() => {
        if (flash?.success && !regModal.open) {
            showToast(flash.success, 'success');
        }
    }, [flash?.success]);

    // Auto-advance Hero Slider
    useEffect(() => {
        if (!banners.length) return;
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % banners.length);
        }, 7000);
        return () => clearInterval(timer);
    }, [banners.length, currentSlide]);

    // Acoustic Comparison Slider Drag Handlers
    const updateDiffPosition = (clientX) => {
        const container = diffContainerRef.current;
        if (!container) return;
        const rect = container.getBoundingClientRect();
        let pos = (clientX - rect.left) / rect.width;
        if (pos < 0.05) pos = 0.05;
        if (pos > 0.95) pos = 0.95;
        setDiffPercent(pos * 100);
    };

    useEffect(() => {
        const handleMouseUp = () => {
            isDraggingDiff.current = false;
        };
        const handleMouseMove = (e) => {
            if (!isDraggingDiff.current) return;
            updateDiffPosition(e.clientX);
        };
        const handleTouchMove = (e) => {
            if (!isDraggingDiff.current || !e.touches[0]) return;
            updateDiffPosition(e.touches[0].clientX);
        };

        window.addEventListener('mouseup', handleMouseUp);
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('touchend', handleMouseUp);
        window.addEventListener('touchmove', handleTouchMove);

        return () => {
            window.removeEventListener('mouseup', handleMouseUp);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('touchend', handleMouseUp);
            window.removeEventListener('touchmove', handleTouchMove);
        };
    }, []);

    // Live Soundwave Canvas Oscillator
    useEffect(() => {
        const canvas = waveCanvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animId;
        let phase = 0;

        const resizeCanvas = () => {
            if (canvas.parentElement) {
                canvas.width = canvas.parentElement.clientWidth;
                canvas.height = 90;
            }
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const { width, height } = canvas;
            const centerY = height / 2;

            ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(0, centerY);
            ctx.lineTo(width, centerY);
            ctx.stroke();

            ctx.beginPath();
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
            ctx.lineWidth = 2;
            for (let x = 0; x < width; x += 4) {
                const y = centerY + Math.sin(x * 0.015 + phase * 0.8) * 16 * Math.sin(x * 0.005);
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            ctx.beginPath();
            ctx.strokeStyle = '#2dd4bf';
            ctx.lineWidth = 2.5;
            ctx.shadowColor = '#2dd4bf';
            ctx.shadowBlur = 12;
            for (let x = 0; x < width; x += 3) {
                const y = centerY + Math.sin(x * 0.02 + phase) * 24 * Math.sin(x * 0.004);
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
            ctx.shadowBlur = 0;

            phase += 0.035;
            animId = requestAnimationFrame(draw);
        };
        draw();

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', resizeCanvas);
        };
    }, []);

    const filteredEvents =
        eventCategory === 'all'
            ? events
            : events.filter((e) => e.category.toLowerCase() === eventCategory.toLowerCase());

    const filteredGallery =
        galleryCategory === 'all'
            ? gallery
            : gallery.filter((g) => g.category.toLowerCase() === galleryCategory.toLowerCase());

    const openRegistrationModal = (eventTitle = '') => {
        setRegModal({ open: true, eventTitle });
    };

    const handleContactSubmit = (e) => {
        e.preventDefault();
        contactForm.post('/inquiries', {
            preserveScroll: true,
            onSuccess: () => {
                contactForm.reset();
                showToast('Thank you! Your event inquiry has been logged with our senior production team.', 'success');
            },
            onError: () => {
                showToast('Please fill in all required fields.', 'error');
            },
        });
    };

    const selectContactService = (serviceTitle) => {
        const options = [
            'Corporate Events',
            'Exhibitions & Trade Shows',
            'Virtual & Hybrid Events',
            'Destination Events',
            'Entertainment & Concerts',
            'Weddings & Social Celebrations',
            'Luxury Experiences',
            'Conference Delegate Inquiry',
        ];
        const match = options.find(
            (opt) => opt.toLowerCase().includes(serviceTitle.toLowerCase()) || serviceTitle.toLowerCase().includes(opt.toLowerCase())
        );
        if (match) {
            contactForm.setData('service', match);
        }
        setActiveService(null);
    };

    const renderSlideHeadline = (title) => {
        if (title.includes('Moment')) {
            return (
                <>
                    Shaping Unforgettable
                    <br />
                    <span className="teal-gradient">Moments.</span>
                </>
            );
        }
        if (title.includes('RESONANCE')) {
            return (
                <>
                    RESONANCE
                    <br />
                    <span className="teal-gradient">Live Concert.</span>
                </>
            );
        }
        return (
            <>
                MARPORTS Global
                <br />
                <span className="teal-gradient">Conference 2026.</span>
            </>
        );
    };

    const currentTestimonial = testimonials[testimonialIdx] || null;

    return (
        <>
            <Head title="Eventure Hub | Shaping Unforgettable Moments | Premium Event Management" />

            <SiteHeader settings={settings} currentPage="home" onOpenRegistration={openRegistrationModal} />

            {/* ==================== HERO SLIDER SECTION ==================== */}
            <section className="hero-slider-section" id="home">
                <div className="ambient-glow ambient-teal" style={{ top: '-100px', left: '10%' }} />
                <div className="ambient-glow ambient-warm" style={{ top: '80px', right: '5%' }} />

                <div id="heroSlider">
                    {banners.map((banner, idx) => (
                        <div key={banner.id} className={`hero-slide ${idx === currentSlide ? 'active' : ''}`}>
                            <div className="hero-slide-bg" style={{ backgroundImage: `url('${banner.image}')` }} />
                            <div className="hero-slide-overlay" />
                            <div className="container" style={{ position: 'relative', zIndex: 3 }}>
                                <div className="hero-grid">
                                    <div className="hero-text-block">
                                        <div className="hero-badge-pill">
                                            <i className="fas fa-sparkles" /> {banner.badge}
                                        </div>

                                        <h1 className="hero-display-title">{renderSlideHeadline(banner.title)}</h1>

                                        <p
                                            className="hero-tag-lead"
                                            style={{
                                                color: 'var(--teal-primary)',
                                                fontSize: '1.15rem',
                                                fontWeight: 600,
                                                marginBottom: '12px',
                                            }}
                                        >
                                            {banner.subtitle}
                                        </p>

                                        <p className="hero-sub-text">{banner.description}</p>

                                        <div className="hero-btn-group">
                                            <a href={banner.cta_link || '#events'} className="btn btn-primary btn-glow">
                                                {banner.cta_text} <i className="fas fa-arrow-right" />
                                            </a>
                                            <button
                                                type="button"
                                                className="btn btn-outline"
                                                onClick={() => openRegistrationModal(banner.title)}
                                            >
                                                {banner.secondary_cta}
                                            </button>
                                        </div>

                                        <div className="hero-meta-row">
                                            <div className="hero-meta-item">
                                                <i className="fas fa-calendar-alt" /> {banner.date}
                                            </div>
                                            <div className="hero-meta-item">
                                                <i className="fas fa-clock" /> {banner.time}
                                            </div>
                                            <div className="hero-meta-item">
                                                <i className="fas fa-map-marker-alt" /> {banner.location}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="hero-visual-stage">
                                        <div className="hero-ambient-circle" />
                                        <div className="hero-stage-podium">
                                            <img src={banner.image} alt={banner.title} className="hero-podium-img" />
                                            <div className="hologram-visualizer">
                                                <div className="hologram-bars">
                                                    <span className="holo-bar" />
                                                    <span className="holo-bar" />
                                                    <span className="holo-bar" />
                                                    <span className="holo-bar" />
                                                    <span className="holo-bar" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="hero-floating-cards">
                                            <div className="hero-float-card">
                                                <div className="hero-float-icon">
                                                    <i className="fas fa-sliders" />
                                                </div>
                                                <div>
                                                    <div className="hero-float-title">Acoustic Precision</div>
                                                    <div className="hero-float-sub">Line-Array Rigging &amp; DSP</div>
                                                </div>
                                            </div>
                                            <div className="hero-float-card">
                                                <div className="hero-float-icon">
                                                    <i className="fas fa-video" />
                                                </div>
                                                <div>
                                                    <div className="hero-float-title">4K Hybrid Streaming</div>
                                                    <div className="hero-float-sub">Zero-latency Multi-Camera</div>
                                                </div>
                                            </div>
                                            <div className="hero-float-card">
                                                <div className="hero-float-icon">
                                                    <i className="fas fa-shield-halved" />
                                                </div>
                                                <div>
                                                    <div className="hero-float-title">Delegate CRM</div>
                                                    <div className="hero-float-sub">Live Pass Verification</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Slider Nav Arrows */}
                {banners.length > 1 && (
                    <>
                        <div className="slider-controls">
                            <button
                                type="button"
                                className="slider-btn"
                                id="slidePrev"
                                aria-label="Previous Slide"
                                onClick={() => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)}
                            >
                                <i className="fas fa-arrow-left" />
                            </button>
                            <button
                                type="button"
                                className="slider-btn"
                                id="slideNext"
                                aria-label="Next Slide"
                                onClick={() => setCurrentSlide((prev) => (prev + 1) % banners.length)}
                            >
                                <i className="fas fa-arrow-right" />
                            </button>
                        </div>

                        <div className="slider-dots" id="sliderDots">
                            {banners.map((b, idx) => (
                                <div
                                    key={b.id}
                                    className={`slider-dot ${idx === currentSlide ? 'active' : ''}`}
                                    onClick={() => setCurrentSlide(idx)}
                                />
                            ))}
                        </div>
                    </>
                )}
            </section>

            {/* ==================== STATISTICS STRIP ==================== */}
            <section className="stats-strip">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-card">
                            <StatNumber value="150+" />
                            <div className="stat-label">Conferences &amp; Galas Delivered</div>
                        </div>
                        <div className="stat-card">
                            <StatNumber value="45,000+" />
                            <div className="stat-label">Delegates &amp; Guests Hosted</div>
                        </div>
                        <div className="stat-card">
                            <StatNumber value="99.8%" />
                            <div className="stat-label">Flawless Delivery Rating</div>
                        </div>
                        <div className="stat-card">
                            <StatNumber value="12+" />
                            <div className="stat-label">Industry &amp; Production Awards</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== ACOUSTIC COMPARISON SLIDER ==================== */}
            <section className="section-padding diff-section" id="staging">
                <div className="container">
                    <div className="section-title-box">
                        <span className="section-tagline">
                            <i className="fas fa-sliders" /> Hear &amp; See The Difference
                        </span>
                        <h2 className="section-heading">
                            Raw Venue vs. <span className="teal-gradient">Calibrated Staging</span>
                        </h2>
                        <p className="section-subtitle">
                            Slide across to observe how Eventure Hub transforms cavernous spaces with acoustic dampening,
                            calibrated line-arrays, and 4K visual immersion.
                        </p>
                    </div>

                    <div
                        className="diff-slider-container"
                        id="diffSliderContainer"
                        ref={diffContainerRef}
                        onClick={(e) => updateDiffPosition(e.clientX)}
                    >
                        <div className="diff-image-wrap">
                            <img
                                src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=80"
                                alt="Eventure Hub Calibrated Staging"
                            />
                            <span className="diff-badge diff-badge-after">
                                <i className="fas fa-check-circle" /> Eventure Hub Calibrated Production
                            </span>
                        </div>

                        <div className="diff-before-wrap" id="diffBeforeWrap" style={{ width: `${diffPercent}%` }}>
                            <img
                                src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1600&q=80"
                                alt="Untreated Venue Hall"
                            />
                            <span className="diff-badge diff-badge-before">
                                <i className="fas fa-circle-exclamation" /> Raw Untreated Space
                            </span>
                        </div>

                        <div
                            className="diff-slider-handle"
                            id="diffHandle"
                            style={{ left: `${diffPercent}%` }}
                            onMouseDown={(e) => {
                                isDraggingDiff.current = true;
                                e.preventDefault();
                            }}
                            onTouchStart={() => {
                                isDraggingDiff.current = true;
                            }}
                        >
                            <div className="diff-handle-button">
                                <i className="fas fa-arrows-left-right" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== UPCOMING EVENTS SECTION ==================== */}
            {visibility.eventsSection !== false && (
                <section className="section-padding" id="events">
                    <div className="container">
                        <div className="section-title-box">
                            <span className="section-tagline">
                                <i className="fas fa-calendar-check" /> Featured Productions
                            </span>
                            <h2 className="section-heading">
                                Events That <span className="teal-gradient">Shape Industries</span>
                            </h2>
                            <p className="section-subtitle">
                                From international maritime symposiums to electrifying live concerts, explore our active
                                event portfolio and reserve your verified passes.
                            </p>
                        </div>

                        <div className="events-filter-bar">
                            {[
                                { key: 'all', label: 'All Events' },
                                { key: 'conference', label: 'Conferences & Summits' },
                                { key: 'concert', label: 'Live Concerts' },
                                { key: 'awards', label: 'Awards & Galas' },
                            ].map((tab) => (
                                <button
                                    key={tab.key}
                                    type="button"
                                    className={`filter-btn ${eventCategory === tab.key ? 'active' : ''}`}
                                    onClick={() => setEventCategory(tab.key)}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        <div className="events-grid" id="eventsGrid">
                            {filteredEvents.length === 0 ? (
                                <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                                    No events found in this category.
                                </div>
                            ) : (
                                filteredEvents.map((ev) => (
                                    <div key={ev.id} className="event-card">
                                        <div className="event-card-img-wrap">
                                            <img src={ev.image} alt={ev.title} className="event-card-img" loading="lazy" />
                                            <span className="event-badge">{ev.badge || ev.category}</span>
                                        </div>
                                        <div className="event-card-body">
                                            <div className="event-meta-strip">
                                                <span>
                                                    <i className="fas fa-calendar-alt" /> {ev.event_date}
                                                </span>
                                                <span>
                                                    <i className="fas fa-map-marker-alt" /> {ev.city || ev.venue}
                                                </span>
                                            </div>
                                            <h3 className="event-title">{ev.title}</h3>
                                            <p className="event-desc">{ev.short_desc || ''}</p>

                                            {ev.seats_remaining > 0 && (
                                                <div className="event-seats-bar">
                                                    <span>
                                                        <i className="fas fa-users" /> Available Seats
                                                    </span>
                                                    <strong>
                                                        {ev.seats_remaining} / {ev.total_seats}
                                                    </strong>
                                                </div>
                                            )}

                                            <div className="event-actions">
                                                <button type="button" className="btn btn-outline btn-sm" onClick={() => setAgendaEvent(ev)}>
                                                    <i className="fas fa-list-ul" /> Agenda
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-primary btn-sm"
                                                    onClick={() => openRegistrationModal(ev.title)}
                                                >
                                                    <i className="fas fa-ticket-alt" /> Register Pass
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </section>
            )}

            {/* ==================== CORE EVENT SERVICES ==================== */}
            {visibility.servicesSection !== false && (
                <section className="section-padding" id="services" style={{ backgroundColor: 'var(--bg-surface)', position: 'relative' }}>
                    <div className="ambient-glow ambient-teal" style={{ bottom: 0, left: '5%' }} />
                    <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                        <div className="section-title-box">
                            <span className="section-tagline">
                                <i className="fas fa-layer-group" /> What We Deliver
                            </span>
                            <h2 className="section-heading">
                                Comprehensive <span className="teal-gradient">Event Services</span>
                            </h2>
                            <p className="section-subtitle">
                                End-to-end turnkey solutions engineered with state-of-the-art production, architectural
                                staging, and white-glove hospitality.
                            </p>
                        </div>

                        <div className="services-grid" id="servicesGrid">
                            {services.map((srv) => (
                                <div key={srv.id} className="service-card">
                                    <div className="service-icon-box">
                                        <i className={`fas ${srv.icon}`} />
                                    </div>
                                    <h3 className="service-title">{srv.title}</h3>
                                    <p className="service-desc">{srv.short_desc}</p>

                                    <ul className="service-features-list">
                                        {(srv.features || []).slice(0, 3).map((f, idx) => (
                                            <li key={idx}>
                                                <i className="fas fa-check-circle" /> <span>{f}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <button
                                        type="button"
                                        className="btn btn-outline btn-sm"
                                        onClick={() => setActiveService(srv)}
                                        style={{ width: '100%' }}
                                    >
                                        <span>Explore Solution</span> <i className="fas fa-arrow-right" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ==================== FEATURED SPEAKERS & ARTISTS ==================== */}
            {visibility.speakersSection !== false && (
                <section className="section-padding" id="speakers">
                    <div className="container">
                        <div className="section-title-box">
                            <span className="section-tagline">
                                <i className="fas fa-microphone-lines" /> Keynote &amp; Stage
                            </span>
                            <h2 className="section-heading">
                                Featured <span className="teal-gradient">Speakers &amp; Artists</span>
                            </h2>
                            <p className="section-subtitle">
                                Meet the visionary leaders, port authorities, musicians, and industry pioneers headlining
                                Eventure Hub platforms.
                            </p>
                        </div>

                        <div className="speakers-grid" id="speakersGrid">
                            {speakers.map((spk) => (
                                <div key={spk.id} className="speaker-card">
                                    <div className="speaker-img-wrap">
                                        <img src={spk.image} alt={spk.name} className="speaker-img" loading="lazy" />
                                    </div>
                                    <div className="speaker-body">
                                        <h4 className="speaker-name">{spk.name}</h4>
                                        <div className="speaker-role">{spk.role}</div>
                                        <p className="speaker-bio">{spk.bio}</p>
                                        <div style={{ marginTop: '14px', fontSize: '0.78rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <i className="fas fa-microphone" style={{ color: 'var(--teal-primary)' }} /> {spk.event_name}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ==================== PHOTO GALLERY ==================== */}
            {visibility.gallerySection !== false && (
                <section className="section-padding" id="gallery" style={{ backgroundColor: 'var(--bg-surface)' }}>
                    <div className="container">
                        <div className="section-title-box">
                            <span className="section-tagline">
                                <i className="fas fa-camera" /> Visual Chronicles
                            </span>
                            <h2 className="section-heading">
                                Event <span className="teal-gradient">Photo Galleries</span>
                            </h2>
                            <p className="section-subtitle">
                                Take a visual tour through our live stages, B2B networking pavilions, and high-energy
                                stadium acoustics.
                            </p>
                        </div>

                        <div className="gallery-filter-bar events-filter-bar">
                            {[
                                { key: 'all', label: 'All Photos' },
                                { key: 'conferences', label: 'Conferences' },
                                { key: 'concerts', label: 'Concerts' },
                                { key: 'corporate', label: 'Corporate' },
                                { key: 'exhibitions', label: 'Exhibitions' },
                            ].map((tab) => (
                                <button
                                    key={tab.key}
                                    type="button"
                                    className={`filter-btn ${galleryCategory === tab.key ? 'active' : ''}`}
                                    onClick={() => setGalleryCategory(tab.key)}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        <div className="gallery-grid" id="galleryGrid">
                            {filteredGallery.map((item) => (
                                <div
                                    key={item.id}
                                    className="gallery-item"
                                    onClick={() => setLightbox({ src: item.image, title: item.title })}
                                >
                                    <img src={item.image} alt={item.title} loading="lazy" />
                                    <div className="gallery-overlay">
                                        <div className="gallery-title">{item.title}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ==================== TESTIMONIALS CAROUSEL ==================== */}
            {visibility.testimonialsSection !== false && currentTestimonial && (
                <section className="section-padding" id="testimonials">
                    <div className="container">
                        <div className="section-title-box">
                            <span className="section-tagline">
                                <i className="fas fa-comments" /> Endorsements
                            </span>
                            <h2 className="section-heading">
                                Words From <span className="teal-gradient">Our Clients</span>
                            </h2>
                            <p className="section-subtitle">
                                Hear what corporate leaders, festival heads, and institutional organizers say about
                                collaborating with Eventure Hub.
                            </p>
                        </div>

                        <div className="testimonials-slider-box">
                            <div className="testimonial-card">
                                <div className="testimonial-quote-icon">
                                    <i className="fas fa-quote-left" />
                                </div>
                                <p className="testimonial-quote">&ldquo;{currentTestimonial.quote}&rdquo;</p>
                                <div className="testimonial-author-wrap">
                                    <img
                                        src={currentTestimonial.avatar}
                                        alt={currentTestimonial.author}
                                        className="testimonial-avatar"
                                    />
                                    <div style={{ textAlign: 'left' }}>
                                        <div className="testimonial-author-name">{currentTestimonial.author}</div>
                                        <div className="testimonial-author-role">
                                            {currentTestimonial.designation} &middot; {currentTestimonial.company}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {testimonials.length > 1 && (
                                <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', marginTop: '30px' }}>
                                    <button
                                        type="button"
                                        className="slider-btn"
                                        aria-label="Previous Testimonial"
                                        onClick={() =>
                                            setTestimonialIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length)
                                        }
                                    >
                                        <i className="fas fa-chevron-left" />
                                    </button>
                                    <button
                                        type="button"
                                        className="slider-btn"
                                        aria-label="Next Testimonial"
                                        onClick={() => setTestimonialIdx((prev) => (prev + 1) % testimonials.length)}
                                    >
                                        <i className="fas fa-chevron-right" />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            )}

            {/* ==================== BLOG & INSIGHTS ==================== */}
            {visibility.blogSection !== false && (
                <section className="section-padding" id="blog" style={{ backgroundColor: 'var(--bg-surface)' }}>
                    <div className="container">
                        <div className="section-title-box">
                            <span className="section-tagline">
                                <i className="fas fa-newspaper" /> Industry Insights
                            </span>
                            <h2 className="section-heading">
                                Latest <span className="teal-gradient">News &amp; Articles</span>
                            </h2>
                            <p className="section-subtitle">
                                Stay informed with behind-the-scenes event methodologies, maritime trends, and concert
                                production guides.
                            </p>
                        </div>

                        <div className="blog-grid" id="blogsGrid">
                            {blogs.map((blog) => (
                                <div key={blog.id} className="blog-card">
                                    <div className="blog-img-wrap">
                                        <img src={blog.image} alt={blog.title} className="blog-img" loading="lazy" />
                                    </div>
                                    <div className="blog-body">
                                        <div className="blog-meta-strip">
                                            <span>
                                                <i className="fas fa-calendar-alt" /> {blog.published_date}
                                            </span>
                                            <span>&middot;</span>
                                            <span>
                                                <i className="fas fa-clock" /> {blog.read_time}
                                            </span>
                                        </div>
                                        <h3 className="blog-title">{blog.title}</h3>
                                        <p className="blog-excerpt">{blog.excerpt}</p>
                                        <button
                                            type="button"
                                            className="btn btn-outline btn-sm"
                                            onClick={() => setActiveBlog(blog)}
                                            style={{ width: 'fit-content', marginTop: 'auto' }}
                                        >
                                            <span>Read Full Article</span> <i className="fas fa-arrow-right" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ==================== CONTACT & LEAD CAPTURE ==================== */}
            <section className="section-padding contact-section-vibe" id="contact">
                <div className="container">
                    <div className="contact-waveform-wrap">
                        <canvas id="soundwaveCanvas" ref={waveCanvasRef} />
                    </div>

                    <div className="contact-grid">
                        <div className="contact-info-card">
                            <span className="section-tagline">
                                <i className="fas fa-headset" /> Connect With Us
                            </span>
                            <h3 className="contact-info-title">
                                Let&rsquo;s Create Something <span className="teal-gradient">Extraordinary</span>
                            </h3>
                            <p className="contact-info-desc">
                                Have an upcoming international conference, luxury corporate gala, or stadium concert? Reach
                                out to our senior event directors today for consultations, technical riders, and RFPs.
                            </p>

                            <div className="contact-channels">
                                <div className="contact-item">
                                    <div className="contact-item-icon">
                                        <i className="fas fa-location-dot" />
                                    </div>
                                    <div className="contact-item-text">
                                        <h4>Headquarters</h4>
                                        <p>{settings.fullAddress || '3rd Floor, KEK Tower, Near Trivandrum Club, Vazuthacaud, Thiruvananthapuram, Kerala 695014'}</p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-item-icon">
                                        <i className="fas fa-phone" />
                                    </div>
                                    <div className="contact-item-text">
                                        <h4>Direct Coordinators</h4>
                                        <p>
                                            <a href={`tel:${(settings.phone || '+919400184465').replace(/\s+/g, '')}`}>
                                                {settings.phone || '+91 9400184465'}
                                            </a>{' '}
                                            &middot;{' '}
                                            <a href={`tel:${(settings.phoneAlt || '+919633958465').replace(/\s+/g, '')}`}>
                                                {settings.phoneAlt || '+91 96339 58465'}
                                            </a>
                                        </p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-item-icon">
                                        <i className="fas fa-envelope" />
                                    </div>
                                    <div className="contact-item-text">
                                        <h4>Inquiry Email</h4>
                                        <p>
                                            <a href={`mailto:${settings.email1 || 'enquiries@ehub.events'}`}>
                                                {settings.email1 || 'enquiries@ehub.events'}
                                            </a>
                                        </p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-item-icon">
                                        <i className="fas fa-clock" />
                                    </div>
                                    <div className="contact-item-text">
                                        <h4>Operations Hours</h4>
                                        <p>Monday &ndash; Saturday: 09:00 AM &ndash; 07:00 PM IST</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="contact-form-box">
                            <h3 className="form-title">Send Us an Event Inquiry</h3>
                            <p className="form-subtitle">
                                Fill out your requirements below. Your request will be instantly routed to our senior
                                production architects.
                            </p>

                            <form id="websiteContactForm" onSubmit={handleContactSubmit}>
                                <div className="form-group-row">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="contactName">
                                            Your Name *
                                        </label>
                                        <input
                                            type="text"
                                            id="contactName"
                                            className="form-control"
                                            placeholder="e.g. Rahul Menon"
                                            value={contactForm.data.name}
                                            onChange={(e) => contactForm.setData('name', e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="contactEmail">
                                            Corporate Email *
                                        </label>
                                        <input
                                            type="email"
                                            id="contactEmail"
                                            className="form-control"
                                            placeholder="name@company.com"
                                            value={contactForm.data.email}
                                            onChange={(e) => contactForm.setData('email', e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group-row">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="contactPhone">
                                            Phone / WhatsApp Number *
                                        </label>
                                        <input
                                            type="tel"
                                            id="contactPhone"
                                            className="form-control"
                                            placeholder="+91 98765 43210"
                                            value={contactForm.data.phone}
                                            onChange={(e) => contactForm.setData('phone', e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="contactService">
                                            Select Service Category
                                        </label>
                                        <select
                                            id="contactService"
                                            className="form-control"
                                            value={contactForm.data.service}
                                            onChange={(e) => contactForm.setData('service', e.target.value)}
                                        >
                                            <option value="Corporate Events">Corporate Events &amp; Summits</option>
                                            <option value="Exhibitions & Trade Shows">Exhibitions &amp; Trade Shows</option>
                                            <option value="Virtual & Hybrid Events">Virtual &amp; Hybrid Events</option>
                                            <option value="Destination Events">Destination Events</option>
                                            <option value="Entertainment & Concerts">Entertainment &amp; Concerts</option>
                                            <option value="Weddings & Social Celebrations">Weddings &amp; Social Celebrations</option>
                                            <option value="Luxury Experiences">Luxury Experiences</option>
                                            <option value="Conference Delegate Inquiry">Conference Delegate Inquiry</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label" htmlFor="contactMessage">
                                        Brief Us on Your Event Requirements *
                                    </label>
                                    <textarea
                                        id="contactMessage"
                                        className="form-control"
                                        placeholder="Share event dates, expected footfall, venue preferences, or specific staging needs..."
                                        value={contactForm.data.message}
                                        onChange={(e) => contactForm.setData('message', e.target.value)}
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary btn-glow"
                                    style={{ width: '100%' }}
                                    disabled={contactForm.processing}
                                >
                                    <i className="fas fa-paper-plane" />{' '}
                                    {contactForm.processing ? 'Submitting Inquiry...' : 'Submit Event Inquiry'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== PRE-FOOTER CALLOUT ==================== */}
            <section className="pre-footer-callout">
                <div className="container">
                    <div className="pre-footer-box">
                        <h2 className="pre-footer-title">
                            Great experiences start
                            <br />
                            <span className="teal-gradient">with a conversation.</span>
                        </h2>
                        <p className="pre-footer-sub">
                            Share your event vision, delegate headcount, or technical rider. Our team will structure
                            comprehensive staging topologies, acoustic designs, and budget proposals.
                        </p>
                        <div className="pre-footer-btn-row">
                            <a href="#contact" className="btn btn-primary">
                                Submit Event RFP <i className="fas fa-arrow-right" />
                            </a>
                            <button
                                type="button"
                                className="btn btn-outline"
                                onClick={() => openRegistrationModal('MARPORTS Global Conference & Awards 2026')}
                            >
                                Register Delegate Pass
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <SiteFooter settings={settings} currentPage="home" onToast={showToast} />

            {/* Delegate Registration Modal */}
            <RegistrationModal
                isOpen={regModal.open}
                initialEvent={regModal.eventTitle}
                events={events}
                onClose={() => setRegModal({ open: false, eventTitle: '' })}
                onToast={showToast}
            />

            {/* Event Agenda Modal */}
            {agendaEvent && (
                <div
                    className="modal-overlay active"
                    id="agendaModal"
                    onClick={(e) => e.target === e.currentTarget && setAgendaEvent(null)}
                >
                    <div className="modal-content">
                        <button type="button" className="modal-close-btn" onClick={() => setAgendaEvent(null)}>
                            &times;
                        </button>
                        <span className="section-tagline">
                            <i className="fas fa-calendar-days" /> Official Schedule
                        </span>
                        <h2 style={{ color: '#fff', fontSize: '1.6rem', margin: '8px 0 16px' }}>{agendaEvent.title}</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', marginBottom: '24px', lineHeight: 1.6 }}>
                            {agendaEvent.full_desc || agendaEvent.short_desc}
                        </p>

                        <h3
                            style={{
                                color: 'var(--teal-primary)',
                                fontSize: '1.1rem',
                                marginBottom: '16px',
                                borderBottom: '1px solid var(--border-dark)',
                                paddingBottom: '8px',
                            }}
                        >
                            <i className="fas fa-clock" /> Programme Agenda &amp; Sessions
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '30px' }}>
                            {agendaEvent.agenda && agendaEvent.agenda.length > 0 ? (
                                agendaEvent.agenda.map((item, idx) => (
                                    <div
                                        key={idx}
                                        style={{
                                            display: 'flex',
                                            gap: '16px',
                                            background: 'rgba(255, 255, 255, 0.03)',
                                            border: '1px solid var(--border-dark)',
                                            padding: '12px 16px',
                                            borderRadius: 'var(--radius-md)',
                                        }}
                                    >
                                        <span style={{ color: 'var(--teal-primary)', fontWeight: 700, fontSize: '0.88rem', minWidth: '85px' }}>
                                            {item.time}
                                        </span>
                                        <span style={{ color: '#f1f5f9', fontSize: '0.90rem' }}>{item.session}</span>
                                    </div>
                                ))
                            ) : (
                                <p style={{ color: 'var(--text-muted)' }}>Agenda details will be finalized shortly.</p>
                            )}
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button
                                type="button"
                                className="btn btn-primary"
                                style={{ flex: 1 }}
                                onClick={() => {
                                    const title = agendaEvent.title;
                                    setAgendaEvent(null);
                                    openRegistrationModal(title);
                                }}
                            >
                                <i className="fas fa-ticket-alt" /> Register For This Event
                            </button>
                            <button type="button" className="btn btn-outline" onClick={() => setAgendaEvent(null)}>
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Service Detail Modal */}
            {activeService && (
                <div
                    className="modal-overlay active"
                    id="serviceModal"
                    onClick={(e) => e.target === e.currentTarget && setActiveService(null)}
                >
                    <div className="modal-content">
                        <button type="button" className="modal-close-btn" onClick={() => setActiveService(null)}>
                            &times;
                        </button>
                        <div
                            style={{
                                width: '52px',
                                height: '52px',
                                borderRadius: 'var(--radius-lg)',
                                background: 'var(--teal-dim)',
                                border: '1px solid var(--teal-primary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--teal-primary)',
                                fontSize: '1.4rem',
                                marginBottom: '16px',
                            }}
                        >
                            <i className={`fas ${activeService.icon}`} />
                        </div>
                        <h2 style={{ color: '#fff', fontSize: '1.6rem', marginBottom: '12px' }}>{activeService.title}</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '24px' }}>
                            {activeService.full_desc}
                        </p>

                        <h3
                            style={{
                                color: 'var(--teal-primary)',
                                fontSize: '1rem',
                                marginBottom: '14px',
                                textTransform: 'uppercase',
                                letterSpacing: '1px',
                            }}
                        >
                            Core Deliverables &amp; Technical Capabilities
                        </h3>

                        <ul className="service-features-list" style={{ marginBottom: '28px' }}>
                            {(activeService.features || []).map((f, idx) => (
                                <li key={idx} style={{ marginBottom: '10px', fontSize: '0.92rem' }}>
                                    <i className="fas fa-check-circle" /> <span>{f}</span>
                                </li>
                            ))}
                        </ul>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <a
                                href="#contact"
                                className="btn btn-primary"
                                style={{ flex: 1 }}
                                onClick={() => selectContactService(activeService.title)}
                            >
                                <i className="fas fa-envelope" /> Inquire About This Service
                            </a>
                            <button type="button" className="btn btn-outline" onClick={() => setActiveService(null)}>
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Blog Reader Modal */}
            {activeBlog && (
                <div
                    className="modal-overlay active"
                    id="blogModal"
                    onClick={(e) => e.target === e.currentTarget && setActiveBlog(null)}
                >
                    <div className="modal-content" style={{ maxWidth: '780px' }}>
                        <button type="button" className="modal-close-btn" onClick={() => setActiveBlog(null)}>
                            &times;
                        </button>
                        <span className="section-tagline">
                            <i className="fas fa-newspaper" /> {activeBlog.category}
                        </span>
                        <h2 style={{ color: '#fff', fontSize: '1.6rem', margin: '8px 0 12px', lineHeight: 1.3 }}>
                            {activeBlog.title}
                        </h2>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', marginBottom: '20px' }}>
                            <span>By {activeBlog.author}</span> &middot; <span>{activeBlog.published_date}</span> &middot;{' '}
                            <span>{activeBlog.read_time}</span>
                        </div>
                        <div
                            style={{
                                borderRadius: 'var(--radius-lg)',
                                overflow: 'hidden',
                                marginBottom: '24px',
                                border: '1px solid var(--border-dark)',
                            }}
                        >
                            <img
                                src={activeBlog.image}
                                alt={activeBlog.title}
                                style={{ width: '100%', height: '260px', objectFit: 'cover', display: 'block' }}
                            />
                        </div>
                        <div
                            style={{ color: 'var(--text-primary)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '24px' }}
                            dangerouslySetInnerHTML={{ __html: activeBlog.content }}
                        />
                        <button type="button" className="btn btn-outline" onClick={() => setActiveBlog(null)}>
                            Close Article
                        </button>
                    </div>
                </div>
            )}

            {/* Fullscreen Image Lightbox */}
            {lightbox && (
                <div className="lightbox-overlay active" id="lightboxOverlay" onClick={() => setLightbox(null)}>
                    <img src={lightbox.src} alt={lightbox.title || 'Enlarged Event Photo'} className="lightbox-img" />
                </div>
            )}

            <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
        </>
    );
}
