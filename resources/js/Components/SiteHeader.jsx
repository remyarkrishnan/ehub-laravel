import { useState } from 'react';
import { Link } from '@inertiajs/react';

export default function SiteHeader({ settings = {}, currentPage = 'home', onOpenRegistration }) {
    const [mobileOpen, setMobileOpen] = useState(false);

    const phone = settings.phone || '+91 9400184465';
    const phoneAlt = settings.phoneAlt || '+91 96339 58465';
    const email1 = settings.email1 || 'enquiries@ehub.events';
    const shortAddress = settings.shortAddress || 'KEK Tower, Vazuthacaud, Trivandrum';

    const closeMenu = () => setMobileOpen(false);
    const sectionHref = (hash) => (currentPage === 'home' ? hash : `/${hash}`);

    return (
        <>
            {/* Top Notification & Contact Bar */}
            <div className="top-bar">
                <div className="container top-bar-inner">
                    <div className="top-bar-left">
                        <div className="top-bar-item">
                            <i className="fas fa-phone-alt" />
                            <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a> &middot;{' '}
                            <a href={`tel:${phoneAlt.replace(/\s+/g, '')}`}>{phoneAlt}</a>
                        </div>
                        <div className="top-bar-item">
                            <i className="fas fa-envelope" />
                            <a href={`mailto:${email1}`}>{email1}</a>
                        </div>
                        <div className="top-bar-item">
                            <i className="fas fa-map-marker-alt" />
                            <span>{shortAddress}</span>
                        </div>
                    </div>
                    <div className="top-bar-right">
                        <div className="top-bar-item" style={{ gap: '12px' }}>
                            <a href={settings.facebook || 'https://facebook.com/ehubevents'} target="_blank" rel="noreferrer" aria-label="Facebook">
                                <i className="fab fa-facebook-f" />
                            </a>
                            <a href={settings.linkedin || 'https://linkedin.com/company/eventurehub'} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                                <i className="fab fa-linkedin-in" />
                            </a>
                            <a href={settings.twitter || 'https://x.com/ehubevents'} target="_blank" rel="noreferrer" aria-label="X Twitter">
                                <i className="fab fa-x-twitter" />
                            </a>
                            <a href={settings.instagram || 'https://instagram.com/ehubevents'} target="_blank" rel="noreferrer" aria-label="Instagram">
                                <i className="fab fa-instagram" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating Pill Navigation Header */}
            <header className="main-header" id="mainHeader">
                <div className="container">
                    <div className="header-inner">
                        <Link href="/" className="brand-logo-wrap">
                            <div className="soundwave-icon-box">
                                <span className="soundwave-bar" />
                                <span className="soundwave-bar" />
                                <span className="soundwave-bar" />
                                <span className="soundwave-bar" />
                                <span className="soundwave-bar" />
                            </div>
                            <img
                                src="/images/logo.png"
                                alt="Eventure Hub Logo"
                                className="brand-logo-img"
                                onError={(e) => {
                                    e.currentTarget.src = '/images/logo-light.png';
                                }}
                            />
                            <div className="brand-logo-text">
                                <span className="brand-title">
                                    Eventure<span>Hub</span>
                                </span>
                                <span className="brand-sub">Events &amp; Conferences</span>
                            </div>
                        </Link>

                        <nav className={`nav-menu ${mobileOpen ? 'open' : ''}`} id="navMenu">
                            <Link
                                href="/"
                                className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
                                onClick={closeMenu}
                            >
                                Home
                            </Link>
                            <Link
                                href="/about"
                                className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
                                onClick={closeMenu}
                            >
                                About
                            </Link>
                            <a href={sectionHref('#events')} className="nav-link" onClick={closeMenu}>
                                Events
                            </a>
                            <a href={sectionHref('#staging')} className="nav-link" onClick={closeMenu}>
                                Staging Demo
                            </a>
                            <a href={sectionHref('#services')} className="nav-link" onClick={closeMenu}>
                                Services
                            </a>
                            <a href={sectionHref('#speakers')} className="nav-link" onClick={closeMenu}>
                                Speakers
                            </a>
                            <a href={sectionHref('#gallery')} className="nav-link" onClick={closeMenu}>
                                Gallery
                            </a>
                            <a href={sectionHref('#blog')} className="nav-link" onClick={closeMenu}>
                                Blog
                            </a>
                            <a href={sectionHref('#contact')} className="nav-link" onClick={closeMenu}>
                                Contact
                            </a>
                        </nav>

                        <div className="header-actions">
                            {currentPage === 'home' && onOpenRegistration ? (
                                <button
                                    type="button"
                                    className="btn btn-primary btn-sm btn-glow"
                                    onClick={() => onOpenRegistration('MARPORTS Global Conference & Awards 2026')}
                                >
                                    <i className="fas fa-ticket-alt" /> Register Pass
                                </button>
                            ) : (
                                <a href="/#contact" className="btn btn-primary btn-sm btn-glow">
                                    Get a Quote
                                </a>
                            )}
                            <button
                                type="button"
                                className="mobile-toggle"
                                id="mobileToggle"
                                aria-label="Toggle Navigation"
                                onClick={() => setMobileOpen((prev) => !prev)}
                            >
                                <i className="fas fa-bars" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
}
