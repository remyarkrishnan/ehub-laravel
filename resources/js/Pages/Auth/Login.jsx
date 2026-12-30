import { Head, Link, useForm } from '@inertiajs/react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: 'admin@ehub.events',
        password: 'password',
        remember: true,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <>
            <Head title="Admin Login | Eventure Hub" />
            <div
                className="admin-body"
                style={{
                    minHeight: '100vh',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '24px',
                    position: 'relative',
                }}
            >
                <div className="ambient-glow ambient-teal" style={{ top: '-80px', left: '15%' }} />
                <div className="ambient-glow ambient-warm" style={{ bottom: '-80px', right: '15%' }} />

                <div
                    className="admin-form-card"
                    style={{
                        width: '100%',
                        maxWidth: '440px',
                        position: 'relative',
                        zIndex: 2,
                        borderColor: 'var(--border-teal)',
                        boxShadow: 'var(--shadow-glow)',
                    }}
                >
                    <div style={{ textAlign: 'center', marginBottom: '26px' }}>
                        <img
                            src="/images/logo.png"
                            alt="Eventure Hub"
                            style={{ height: '42px', margin: '0 auto 12px' }}
                            onError={(e) => {
                                e.currentTarget.src = '/images/logo-light.png';
                            }}
                        />
                        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#fff', marginBottom: '6px' }}>
                            Eventure Hub Admin Suite
                        </h1>
                        <p style={{ color: 'var(--admin-text-muted)', fontSize: '0.88rem' }}>
                            Sign in to manage delegate CRM, inquiries, events, and visibility toggles.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="admin-form-group">
                            <label className="admin-form-label" htmlFor="loginEmail">
                                Admin Email
                            </label>
                            <input
                                id="loginEmail"
                                type="email"
                                className="admin-form-control"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                required
                                autoFocus
                            />
                            {errors.email && (
                                <div style={{ color: '#f87171', fontSize: '0.8rem', marginTop: '6px' }}>{errors.email}</div>
                            )}
                        </div>

                        <div className="admin-form-group">
                            <label className="admin-form-label" htmlFor="loginPassword">
                                Password
                            </label>
                            <input
                                id="loginPassword"
                                type="password"
                                className="admin-form-control"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                required
                            />
                        </div>

                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: '20px',
                                fontSize: '0.85rem',
                            }}
                        >
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--admin-text-muted)', cursor: 'pointer' }}>
                                <input
                                    type="checkbox"
                                    checked={data.remember}
                                    onChange={(e) => setData('remember', e.target.checked)}
                                />
                                Remember session
                            </label>
                            <Link href="/" style={{ color: 'var(--admin-primary)' }}>
                                Back to Public Site
                            </Link>
                        </div>

                        <button type="submit" className="btn btn-primary btn-glow" style={{ width: '100%' }} disabled={processing}>
                            <i className="fas fa-shield-halved" /> {processing ? 'Signing In...' : 'Enter Admin Suite'}
                        </button>
                    </form>

                    <div
                        style={{
                            marginTop: '20px',
                            padding: '12px 14px',
                            background: 'rgba(45, 212, 191, 0.08)',
                            border: '1px solid rgba(45, 212, 191, 0.2)',
                            borderRadius: '10px',
                            fontSize: '0.8rem',
                            color: 'var(--admin-text-muted)',
                        }}
                    >
                        <strong style={{ color: 'var(--admin-primary)' }}>Seeded Demo Credentials:</strong>
                        <div>Email: <code>admin@ehub.events</code></div>
                        <div>Password: <code>password</code></div>
                    </div>
                </div>
            </div>
        </>
    );
}
