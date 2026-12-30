import { useEffect, useState } from 'react';
import { useForm, usePage } from '@inertiajs/react';

export default function RegistrationModal({ isOpen, initialEvent = '', events = [], onClose, onToast }) {
    const { flash } = usePage().props;
    const [createdPass, setCreatedPass] = useState(null);

    const defaultEventTitle =
        events[0]?.title || 'MARPORTS Global Conference & Awards 2026';

    const { data, setData, post, processing, errors, reset } = useForm({
        event_name: initialEvent || defaultEventTitle,
        name: '',
        email: '',
        company: '',
        designation: '',
        phone: '',
        notes: '',
    });

    useEffect(() => {
        if (isOpen) {
            setCreatedPass(null);
            reset();
            if (initialEvent) {
                const matched = events.find(
                    (ev) =>
                        ev.title.toLowerCase().includes(initialEvent.toLowerCase()) ||
                        initialEvent.toLowerCase().includes(ev.title.toLowerCase())
                );
                setData('event_name', matched ? matched.title : initialEvent);
            } else {
                setData('event_name', defaultEventTitle);
            }
        }
    }, [isOpen, initialEvent]);

    useEffect(() => {
        if (isOpen && flash?.createdRegistration) {
            setCreatedPass(flash.createdRegistration);
        }
    }, [flash?.createdRegistration, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/registrations', {
            preserveScroll: true,
            onSuccess: (page) => {
                const pass = page.props?.flash?.createdRegistration;
                if (pass) {
                    setCreatedPass(pass);
                }
                onToast?.('Delegate registration verified successfully!', 'success');
            },
            onError: () => {
                onToast?.('Please check the required fields and try again.', 'error');
            },
        });
    };

    const handleResetForm = () => {
        setCreatedPass(null);
        reset();
    };

    const passHash = createdPass
        ? btoa(`${createdPass.reg_code}${createdPass.email}`).slice(0, 24)
        : '';

    return (
        <div className="modal-overlay active" id="registrationModal" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className="modal-content">
                <button type="button" className="modal-close-btn" onClick={onClose}>
                    &times;
                </button>
                <span className="section-tagline">
                    <i className="fas fa-ticket" /> Delegate Pass
                </span>
                <h3 style={{ color: '#fff', fontSize: '1.6rem', margin: '10px 0 6px' }}>Register as Delegate</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '24px' }}>
                    Reserve your verified pass for upcoming conferences and gala evenings. Your dynamic pass will be
                    instantly generated.
                </p>

                {!createdPass ? (
                    <form id="delegateRegistrationForm" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="regEvent">
                                Select Event / Conference *
                            </label>
                            <select
                                id="regEvent"
                                className="form-control"
                                value={data.event_name}
                                onChange={(e) => setData('event_name', e.target.value)}
                                required
                            >
                                {events.map((ev) => (
                                    <option key={ev.id} value={ev.title}>
                                        {ev.title} ({ev.venue})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group-row">
                            <div className="form-group">
                                <label className="form-label" htmlFor="regName">
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    id="regName"
                                    className="form-control"
                                    placeholder="e.g. Dr. Kavitha Pillai"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    required
                                />
                                {errors.name && <small style={{ color: '#f87171' }}>{errors.name}</small>}
                            </div>
                            <div className="form-group">
                                <label className="form-label" htmlFor="regEmail">
                                    Corporate Email *
                                </label>
                                <input
                                    type="email"
                                    id="regEmail"
                                    className="form-control"
                                    placeholder="kavitha@cochinshipyard.com"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    required
                                />
                                {errors.email && <small style={{ color: '#f87171' }}>{errors.email}</small>}
                            </div>
                        </div>

                        <div className="form-group-row">
                            <div className="form-group">
                                <label className="form-label" htmlFor="regCompany">
                                    Organization / Firm *
                                </label>
                                <input
                                    type="text"
                                    id="regCompany"
                                    className="form-control"
                                    placeholder="e.g. Cochin Shipyard"
                                    value={data.company}
                                    onChange={(e) => setData('company', e.target.value)}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label" htmlFor="regDesignation">
                                    Professional Title *
                                </label>
                                <input
                                    type="text"
                                    id="regDesignation"
                                    className="form-control"
                                    placeholder="e.g. VP Operations"
                                    value={data.designation}
                                    onChange={(e) => setData('designation', e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="regPhone">
                                Contact / WhatsApp Number *
                            </label>
                            <input
                                type="tel"
                                id="regPhone"
                                className="form-control"
                                placeholder="+91 98470 12345"
                                value={data.phone}
                                onChange={(e) => setData('phone', e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="regNotes">
                                Special Dietary, Seating or Transit Requests
                            </label>
                            <textarea
                                id="regNotes"
                                className="form-control"
                                rows="2"
                                placeholder="Airport transfer needed, dietary preference, etc."
                                value={data.notes}
                                onChange={(e) => setData('notes', e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-glow"
                            style={{ width: '100%', marginTop: '10px' }}
                            disabled={processing}
                        >
                            <i className="fas fa-check-circle" />{' '}
                            {processing ? 'Generating Pass...' : 'Confirm & Generate Delegate Pass'}
                        </button>
                    </form>
                ) : (
                    <div className="ticket-pass-card">
                        <div className="ticket-header">
                            <div>
                                <span
                                    style={{
                                        fontSize: '0.72rem',
                                        letterSpacing: '1.5px',
                                        textTransform: 'uppercase',
                                        color: 'var(--text-dim)',
                                    }}
                                >
                                    VERIFIED PASS
                                </span>
                                <div className="ticket-id">{createdPass.reg_code}</div>
                            </div>
                            <div className="ticket-status">
                                <i className="fas fa-check-circle" /> {createdPass.status}
                            </div>
                        </div>

                        <div className="ticket-body-grid">
                            <div className="ticket-field">
                                <label>Attendee Name</label>
                                <span>{createdPass.name}</span>
                            </div>
                            <div className="ticket-field">
                                <label>Designation</label>
                                <span>{createdPass.designation}</span>
                            </div>
                            <div className="ticket-field">
                                <label>Organization</label>
                                <span>{createdPass.company}</span>
                            </div>
                            <div className="ticket-field">
                                <label>Event Pass</label>
                                <span style={{ color: 'var(--teal-primary)' }}>{createdPass.event_name}</span>
                            </div>
                        </div>

                        <div
                            style={{
                                background: 'rgba(45, 212, 191, 0.08)',
                                border: '1px dashed var(--teal-primary)',
                                borderRadius: 'var(--radius-md)',
                                padding: '14px',
                                textAlign: 'center',
                                marginBottom: '20px',
                            }}
                        >
                            <i
                                className="fas fa-qrcode"
                                style={{ fontSize: '3.5rem', color: 'var(--teal-primary)', marginBottom: '8px' }}
                            />
                            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
                                HASH: {passHash}
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button type="button" className="btn btn-outline btn-sm" onClick={() => window.print()} style={{ flex: 1 }}>
                                <i className="fas fa-print" /> Print Pass
                            </button>
                            <button type="button" className="btn btn-primary btn-sm" onClick={handleResetForm} style={{ flex: 1 }}>
                                <i className="fas fa-rotate" /> New Registration
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
