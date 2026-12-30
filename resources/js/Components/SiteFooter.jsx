import { Link, useForm } from '@inertiajs/react';

export default function SiteFooter({ settings = {}, currentPage = 'home', onToast }) {
    const { data, setData, post, processing, reset } = useForm({
        email: '',
    });

    const sectionHref = (hash) => (currentPage === 'home' ? hash : `/${hash}`);

    const handleSubscribe = (e) => {
        e.preventDefault();
        post('/newsletter', {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                onToast?.('Subscribed to Eventure Hub newsletter!', 'success');
            },
        });
    };

    return (
        <footer className="site-footer">
            <div className="container">
                <div className="footer-top-grid">
                    <div className="footer-brand">
                        <div className="brand-logo-wrap" style={{ marginBottom: '12px' }}>
                            <div className="soundwave-icon-box" style={{ height: '16px' }}>
                                <span className="soundwave-bar" style={{ height: '8px' }} />
                                <span className="soundwave-bar" style={{ height: '14px' }} />
                                <span className="soundwave-bar" style={{ height: '10px' }} />
                            </div>
                            <span className="brand-title">
                                Eventure<span>Hub</span>
                            </span>
                        </div>
                        <p>
                            Eventure Hub is South India&apos;s premier corporate event management and symposium production
                            house. Bringing visions to life with cutting-edge technology, intelligent acoustics, and
                            world-class delegate hospitality.
                        </p>
                        <div className="footer-socials">
                            <a href={settings.facebook || 'https://facebook.com/ehubevents'} target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="Facebook">
                                <i className="fab fa-facebook-f" />
                            </a>
                            <a href={settings.linkedin || 'https://linkedin.com/company/eventurehub'} target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="LinkedIn">
                                <i className="fab fa-linkedin-in" />
                            </a>
                            <a href={settings.twitter || 'https://x.com/ehubevents'} target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="X Twitter">
                                <i className="fab fa-x-twitter" />
                            </a>
                            <a href={settings.instagram || 'https://instagram.com/ehubevents'} target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="Instagram">
                                <i className="fab fa-instagram" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="footer-col-title">Quick Links</h4>
                        <ul className="footer-links-list">
                            <li>
                                <Link href="/" className="footer-link">
                                    <i className="fas fa-chevron-right" /> Home Overview
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="footer-link">
                                    <i className="fas fa-chevron-right" /> About Eventure Hub
                                </Link>
                            </li>
                            <li>
                                <a href={sectionHref('#events')} className="footer-link">
                                    <i className="fas fa-chevron-right" /> Event Calendar
                                </a>
                            </li>
                            <li>
                                <a href={sectionHref('#staging')} className="footer-link">
                                    <i className="fas fa-chevron-right" /> Staging &amp; Acoustics
                                </a>
                            </li>
                            <li>
                                <a href={sectionHref('#speakers')} className="footer-link">
                                    <i className="fas fa-chevron-right" /> Keynote Directory
                                </a>
                            </li>
                            <li>
                                <a href={sectionHref('#gallery')} className="footer-link">
                                    <i className="fas fa-chevron-right" /> Photo Galleries
                                </a>
                            </li>
                            <li>
                                <a href={sectionHref('#blog')} className="footer-link">
                                    <i className="fas fa-chevron-right" /> Dispatches &amp; Blog
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="footer-col-title">Core Services</h4>
                        <ul className="footer-links-list">
                            <li>
                                <a href={sectionHref('#services')} className="footer-link">
                                    <i className="fas fa-chevron-right" /> Corporate Conferences
                                </a>
                            </li>
                            <li>
                                <a href={sectionHref('#services')} className="footer-link">
                                    <i className="fas fa-chevron-right" /> Trade Exhibitions
                                </a>
                            </li>
                            <li>
                                <a href={sectionHref('#services')} className="footer-link">
                                    <i className="fas fa-chevron-right" /> Hybrid Live Streaming
                                </a>
                            </li>
                            <li>
                                <a href={sectionHref('#services')} className="footer-link">
                                    <i className="fas fa-chevron-right" /> Arena Concerts
                                </a>
                            </li>
                            <li>
                                <a href={sectionHref('#services')} className="footer-link">
                                    <i className="fas fa-chevron-right" /> Destination Hospitality
                                </a>
                            </li>
                            <li>
                                <a href={sectionHref('#services')} className="footer-link">
                                    <i className="fas fa-chevron-right" /> VIP Luxury Retreats
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="footer-col-title">Newsletter &amp; Updates</h4>
                        <div className="newsletter-box">
                            <p>Subscribe for early notifications on conference tickets, speaker lineups, and concert schedules.</p>
                            <form className="newsletter-form" onSubmit={handleSubscribe}>
                                <input
                                    type="email"
                                    className="newsletter-input"
                                    placeholder="Your email address..."
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    required
                                />
                                <button type="submit" className="btn btn-primary btn-sm" disabled={processing}>
                                    <i className="fas fa-arrow-right" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div>
                        &copy; 2026 <strong>Eventure Hub</strong> (ehub.events). All Rights Reserved.
                    </div>
                    <div className="agency-credit">
                        Designed and developed by <strong>{settings.developedBy || 'Qubit Codes'}</strong>
                    </div>
                </div>
            </div>
        </footer>
    );
}
