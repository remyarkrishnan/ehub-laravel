import { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import SiteHeader from '../Components/SiteHeader';
import SiteFooter from '../Components/SiteFooter';
import StatNumber from '../Components/StatNumber';
import Toast from '../Components/Toast';

export default function About() {
    const { settings } = usePage().props;
    const [toast, setToast] = useState(null);

    const showToast = (message, type = 'success') => setToast({ message, type });

    return (
        <>
            <Head title="About Us | Eventure Hub - Event Management Redefined" />

            <SiteHeader settings={settings} currentPage="about" />

            {/* About Hero Banner */}
            <section className="section-padding" style={{ paddingTop: '130px', paddingBottom: '70px', textAlign: 'center', position: 'relative' }}>
                <div className="ambient-glow ambient-teal" style={{ top: 0, left: '15%' }} />
                <div className="ambient-glow ambient-warm" style={{ top: '100px', right: '10%' }} />

                <div className="container" style={{ maxWidth: '900px', position: 'relative', zIndex: 2 }}>
                    <div className="hero-badge-pill" style={{ margin: '0 auto 20px' }}>
                        <i className="fas fa-award" /> THE EVENTURE HUB STORY
                    </div>

                    <h1 className="hero-display-title" style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)', marginBottom: '20px' }}>
                        Architects of <span className="teal-gradient">Extraordinary Gatherings.</span>
                    </h1>

                    <p className="hero-sub-text" style={{ maxWidth: '740px', margin: '0 auto 32px', fontSize: '1.15rem', lineHeight: 1.8 }}>
                        Pioneering end-to-end event engineering, stage acoustics, and seamless conference execution from
                        Thiruvananthapuram, Kerala to destinations across South Asia.
                    </p>

                    <div className="hero-btn-group" style={{ justifyContent: 'center' }}>
                        <a href="/#events" className="btn btn-primary">
                            <i className="fas fa-calendar-check" /> Explore Active Conferences
                        </a>
                        <a href="/#contact" className="btn btn-outline">
                            Connect With Leadership
                        </a>
                    </div>
                </div>
            </section>

            {/* Who We Are */}
            <section className="section-padding" style={{ borderTop: '1px solid var(--border-dark)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'center' }}>
                        <div>
                            <span className="section-tagline">
                                <i className="fas fa-landmark" /> Who We Are
                            </span>
                            <h2 className="section-heading" style={{ textAlign: 'left', marginBottom: '20px' }}>
                                Engineering Precision. <span className="teal-gradient">Creating Moments.</span>
                            </h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '18px' }}>
                                Headquartered at <strong>KEK Tower, Vazuthacaud, Thiruvananthapuram</strong>, Eventure Hub is a
                                powerhouse event management and technical production agency. We specialize in conceptualizing,
                                designing, and executing monumental international conferences, trade exhibitions, live music
                                concerts, and corporate galas.
                            </p>
                            <p style={{ color: 'var(--text-dim)', fontSize: '0.98rem', lineHeight: 1.75, marginBottom: '30px' }}>
                                Backed by a team of veteran event architects, sound engineers, and hospitality directors, we
                                remove friction from live productions. Every touchpoint&mdash;from automated delegate check-in
                                to broadcast-grade multi-camera livestreaming&mdash;is engineered for absolute precision.
                            </p>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '30px' }}>
                                <div className="stat-card" style={{ textAlign: 'left', padding: '20px' }}>
                                    <StatNumber value="150+" style={{ fontSize: '2.2rem' }} />
                                    <div className="stat-label">Events Delivered</div>
                                </div>
                                <div className="stat-card" style={{ textAlign: 'left', padding: '20px' }}>
                                    <StatNumber value="99.8%" style={{ fontSize: '2.2rem', color: '#fff' }} />
                                    <div className="stat-label">Technical Reliability</div>
                                </div>
                            </div>

                            <a href="/#contact" className="btn btn-primary btn-sm">
                                <i className="fas fa-paper-plane" /> Request Event Proposal
                            </a>
                        </div>

                        <div style={{ position: 'relative' }}>
                            <div
                                style={{
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border-teal)',
                                    borderRadius: 'var(--radius-2xl)',
                                    overflow: 'hidden',
                                    boxShadow: 'var(--shadow-glow)',
                                }}
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80"
                                    alt="Eventure Hub Conference Staging"
                                    style={{ width: '100%', height: '380px', objectFit: 'cover', display: 'block' }}
                                />

                                <div style={{ padding: '24px', background: 'linear-gradient(180deg, rgba(11,20,36,0.95) 0%, rgba(7,13,24,0.98) 100%)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                        <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--teal-primary)', fontWeight: 700 }}>
                                            PRODUCTION INTEGRITY
                                        </span>
                                        <span
                                            style={{
                                                background: 'rgba(45, 212, 191, 0.15)',
                                                color: 'var(--teal-primary)',
                                                padding: '3px 10px',
                                                borderRadius: 'var(--radius-pill)',
                                                fontSize: '0.75rem',
                                                fontWeight: 700,
                                            }}
                                        >
                                            <i className="fas fa-check-circle" /> Certified Staging
                                        </span>
                                    </div>
                                    <h3 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 700, marginBottom: '6px' }}>
                                        Turnkey Staging &amp; Digital Direction
                                    </h3>
                                    <p style={{ color: 'var(--text-dim)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                                        From international maritime summits to arena music tours, we oversee every watt, frame,
                                        and delegate credential.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Guiding Principles */}
            <section className="section-padding" style={{ backgroundColor: 'var(--bg-surface)', borderTop: '1px solid var(--border-dark)' }}>
                <div className="container">
                    <div className="section-title-box">
                        <span className="section-tagline">
                            <i className="fas fa-compass" /> Guiding Principles
                        </span>
                        <h2 className="section-heading">
                            Our Mission &amp; <span className="teal-gradient">Core Philosophy</span>
                        </h2>
                        <p className="section-subtitle">
                            Four foundational values that govern every blueprint, sound check, and attendee interaction.
                        </p>
                    </div>

                    <div className="services-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
                        <div className="service-card">
                            <div className="service-icon-box">
                                <i className="fas fa-lightbulb" />
                            </div>
                            <h3 className="service-title">Understand Your Vision</h3>
                            <p className="service-desc">
                                We listen deeply to client objectives, analyzing brand identity and audience demographics
                                before drawing a single stage blueprint.
                            </p>
                        </div>

                        <div className="service-card">
                            <div className="service-icon-box">
                                <i className="fas fa-wand-magic-sparkles" />
                            </div>
                            <h3 className="service-title">Deliver Creative Excellence</h3>
                            <p className="service-desc">
                                Transforming spaces with dynamic lighting, spatial acoustic staging, and immersive storytelling
                                that captivates every guest.
                            </p>
                        </div>

                        <div className="service-card">
                            <div className="service-icon-box">
                                <i className="fas fa-bullseye" />
                            </div>
                            <h3 className="service-title">Execute with Precision</h3>
                            <p className="service-desc">
                                Down-to-the-second agenda coordination, bulletproof redundancy in audio-visual feeds, and
                                rapid crisis management protocols.
                            </p>
                        </div>

                        <div className="service-card">
                            <div className="service-icon-box">
                                <i className="fas fa-handshake" />
                            </div>
                            <h3 className="service-title">Build Lasting Relationships</h3>
                            <p className="service-desc">
                                Fostering decade-long partnerships with shipowners, corporate enterprises, artists, and
                                institutional bodies across India and abroad.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Leadership & Directors */}
            <section className="section-padding" style={{ borderTop: '1px solid var(--border-dark)' }}>
                <div className="container">
                    <div className="section-title-box">
                        <span className="section-tagline">
                            <i className="fas fa-users-gear" /> Leadership
                        </span>
                        <h2 className="section-heading">
                            Meet Our <span className="teal-gradient">Promoters &amp; Directors</span>
                        </h2>
                        <p className="section-subtitle">
                            Dedicated professionals uniting technical prowess with hospitality excellence.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', maxWidth: '960px', margin: '0 auto' }}>
                        <div className="service-card" style={{ padding: '32px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                                <div
                                    style={{
                                        width: '52px',
                                        height: '52px',
                                        borderRadius: '50%',
                                        background: 'var(--teal-dim)',
                                        border: '1px solid var(--teal-primary)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--teal-primary)',
                                        fontSize: '1.3rem',
                                    }}
                                >
                                    <i className="fas fa-user-tie" />
                                </div>
                                <div>
                                    <h3 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 700 }}>
                                        Executive Production Desk
                                    </h3>
                                    <span style={{ color: 'var(--teal-primary)', fontSize: '0.85rem', fontWeight: 600 }}>
                                        Strategic Leadership &amp; Operations
                                    </span>
                                </div>
                            </div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '20px' }}>
                                Directing flagship international symposiums such as the MARPORTS Global Conference and
                                managing nationwide concerts with celebrated artists.
                            </p>
                            <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <i className="fas fa-location-dot" style={{ color: 'var(--teal-primary)' }} /> Trivandrum
                                &amp; Kochi Bureau
                            </div>
                        </div>

                        <div className="service-card" style={{ padding: '32px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                                <div
                                    style={{
                                        width: '52px',
                                        height: '52px',
                                        borderRadius: '50%',
                                        background: 'var(--cyan-dim)',
                                        border: '1px solid var(--cyan-accent)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--cyan-accent)',
                                        fontSize: '1.3rem',
                                    }}
                                >
                                    <i className="fas fa-sliders" />
                                </div>
                                <div>
                                    <h3 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 700 }}>
                                        Technical &amp; Staging Bureau
                                    </h3>
                                    <span style={{ color: 'var(--cyan-accent)', fontSize: '0.85rem', fontWeight: 600 }}>
                                        Audio, Visual &amp; Hybrid Infrastructure
                                    </span>
                                </div>
                            </div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '20px' }}>
                                Overseeing broadcast switching, live multi-track relay, acoustic calibration, and real-time
                                delegate check-in technology.
                            </p>
                            <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <i className="fas fa-network-wired" style={{ color: 'var(--cyan-accent)' }} /> Dante &amp;
                                4K Broadcast Certified
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pre-Footer Callout */}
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
                            <a href="/#contact" className="btn btn-primary">
                                Submit Event RFP <i className="fas fa-arrow-right" />
                            </a>
                            <Link href="/#events" className="btn btn-outline">
                                View Active Event Portfolio
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <SiteFooter settings={settings} currentPage="about" onToast={showToast} />
            <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
        </>
    );
}
