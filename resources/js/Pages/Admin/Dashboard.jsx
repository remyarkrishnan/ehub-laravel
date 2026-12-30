import { useEffect, useRef, useState } from 'react';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import Toast from '../../Components/Toast';

const TAB_TITLES = {
    dashboard: { title: 'Executive Dashboard', breadcrumb: 'Overview & Analytics' },
    'visibility-mgmt': { title: 'Feature Toggles', breadcrumb: 'Real-time Section Controls' },
    'registrations-crm': { title: 'Registrations CRM', breadcrumb: 'Delegate Passes & Attendance' },
    'inquiries-crm': { title: 'Inquiries & Leads', breadcrumb: 'Inbound Pipeline CRM' },
    'events-mgmt': { title: 'Events Manager', breadcrumb: 'Active Event Portfolio' },
    'services-mgmt': { title: 'Services Catalog', breadcrumb: 'Core Offerings' },
    'speakers-mgmt': { title: 'Speakers Roster', breadcrumb: 'Keynote & Stage Talent' },
    'banners-mgmt': { title: 'Hero Banners', breadcrumb: 'Homepage Carousel Slides' },
    'gallery-mgmt': { title: 'Event Gallery', breadcrumb: 'Media & Visual Chronicles' },
    'blogs-mgmt': { title: 'Articles & Blog', breadcrumb: 'Editorial Dispatches' },
    'testimonials-mgmt': { title: 'Testimonials', breadcrumb: 'Client Endorsements' },
    'users-mgmt': { title: 'Admin Users', breadcrumb: 'Staff Accounts' },
    'settings-mgmt': { title: 'General Settings', breadcrumb: 'Contact & Routing Config' },
};

export default function Dashboard({
    registrations = [],
    inquiries = [],
    events = [],
    services = [],
    speakers = [],
    banners = [],
    gallery = [],
    blogs = [],
    testimonials = [],
    users = [],
}) {
    const { auth, settings = {}, visibility = {}, flash = {} } = usePage().props;

    const [activeTab, setActiveTab] = useState('dashboard');
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [globalSearch, setGlobalSearch] = useState('');
    const [regSearch, setRegSearch] = useState('');
    const [regStatusFilter, setRegStatusFilter] = useState('all');
    const [inqPipelineFilter, setInqPipelineFilter] = useState('all');
    const [toast, setToast] = useState(null);

    // Modals
    const [editingReg, setEditingReg] = useState(null);
    const [editingInq, setEditingInq] = useState(null);
    const [showAddEventModal, setShowAddEventModal] = useState(false);

    // Canvas refs
    const barChartRef = useRef(null);
    const donutChartRef = useRef(null);

    const showAdminToast = (message, type = 'success') => setToast({ message, type });

    useEffect(() => {
        if (flash?.success) {
            showAdminToast(flash.success, 'success');
        }
    }, [flash?.success]);

    // Draw Canvas Charts when on dashboard tab
    useEffect(() => {
        if (activeTab !== 'dashboard') return;

        const barCanvas = barChartRef.current;
        if (barCanvas && barCanvas.parentElement) {
            const ctx = barCanvas.getContext('2d');
            const w = (barCanvas.width = barCanvas.parentElement.clientWidth);
            const h = (barCanvas.height = 230);
            ctx.clearRect(0, 0, w, h);

            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const values = [12, 19, 28, 35 + inquiries.length, 22, 30, 45, 52, 48, 60, 68, 75];
            const maxVal = Math.max(...values) * 1.15;
            const paddingLeft = 35;
            const paddingBottom = 25;
            const chartW = w - paddingLeft - 20;
            const chartH = h - paddingBottom - 20;

            ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
            ctx.lineWidth = 1;
            for (let i = 0; i <= 4; i++) {
                const y = 15 + (chartH / 4) * i;
                ctx.beginPath();
                ctx.moveTo(paddingLeft, y);
                ctx.lineTo(w - 20, y);
                ctx.stroke();

                ctx.fillStyle = '#64748b';
                ctx.font = '10px Inter, sans-serif';
                ctx.fillText(Math.round(maxVal - (maxVal / 4) * i), 5, y + 3);
            }

            const barWidth = Math.min(24, chartW / months.length - 8);
            months.forEach((m, idx) => {
                const x = paddingLeft + idx * (chartW / months.length) + (chartW / months.length - barWidth) / 2;
                const barH = (values[idx] / maxVal) * chartH;
                const y = 15 + chartH - barH;

                const grad = ctx.createLinearGradient(0, y, 0, y + barH);
                grad.addColorStop(0, '#2dd4bf');
                grad.addColorStop(1, '#38bdf8');

                ctx.fillStyle = grad;
                ctx.beginPath();
                if (ctx.roundRect) {
                    ctx.roundRect(x, y, barWidth, barH, [4, 4, 0, 0]);
                } else {
                    ctx.rect(x, y, barWidth, barH);
                }
                ctx.fill();

                ctx.fillStyle = '#94a3b8';
                ctx.font = '10px Inter, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(m, x + barWidth / 2, h - 8);
            });
        }

        const donutCanvas = donutChartRef.current;
        if (donutCanvas && donutCanvas.parentElement) {
            const ctx = donutCanvas.getContext('2d');
            const size = Math.min(donutCanvas.parentElement.clientWidth, 220);
            donutCanvas.width = size;
            donutCanvas.height = size;

            const data = [
                { label: 'Corporate Events', val: 34, color: '#2dd4bf' },
                { label: 'Concerts & Staging', val: 24, color: '#38bdf8' },
                { label: 'Exhibitions', val: 18, color: '#818cf8' },
                { label: 'Hybrid Streaming', val: 14, color: '#fbbf24' },
                { label: 'Luxury Experiences', val: 10, color: '#f43f5e' },
            ];
            const total = data.reduce((acc, d) => acc + d.val, 0);
            let startAngle = -Math.PI / 2;
            const centerX = size / 2;
            const centerY = size / 2;
            const outerRadius = size / 2 - 10;
            const innerRadius = outerRadius - 28;

            ctx.clearRect(0, 0, size, size);
            data.forEach((slice) => {
                const sliceAngle = (slice.val / total) * Math.PI * 2;
                ctx.beginPath();
                ctx.arc(centerX, centerY, outerRadius, startAngle, startAngle + sliceAngle);
                ctx.arc(centerX, centerY, innerRadius, startAngle + sliceAngle, startAngle, true);
                ctx.closePath();
                ctx.fillStyle = slice.color;
                ctx.fill();
                startAngle += sliceAngle;
            });

            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 20px Space Grotesk, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('100%', centerX, centerY + 3);
            ctx.fillStyle = '#8a99ad';
            ctx.font = '10px Inter, sans-serif';
            ctx.fillText('Distribution', centerX, centerY + 18);
        }
    }, [activeTab, inquiries.length]);

    // Edit Registration form
    const regForm = useForm({ status: 'Confirmed', notes: '' });
    const openEditReg = (reg) => {
        regForm.setData({ status: reg.status || 'Confirmed', notes: reg.notes || '' });
        setEditingReg(reg);
    };
    const saveRegUpdate = (e) => {
        e.preventDefault();
        if (!editingReg) return;
        regForm.patch(`/admin/registrations/${editingReg.id}`, {
            preserveScroll: true,
            onSuccess: () => setEditingReg(null),
        });
    };

    // Edit Inquiry form
    const inqForm = useForm({ status: 'Opened', follow_up_date: '', follow_up_time: '', comments: '' });
    const openEditInq = (inq) => {
        inqForm.setData({
            status: inq.status || 'Opened',
            follow_up_date: inq.follow_up_date || '',
            follow_up_time: inq.follow_up_time || '',
            comments: inq.comments || '',
        });
        setEditingInq(inq);
    };
    const saveInqUpdate = (e) => {
        e.preventDefault();
        if (!editingInq) return;
        inqForm.patch(`/admin/inquiries/${editingInq.id}`, {
            preserveScroll: true,
            onSuccess: () => setEditingInq(null),
        });
    };

    // Add Event form
    const newEventForm = useForm({
        title: '',
        category: 'conference',
        badge: '',
        event_date: '',
        time: '09:00 AM - 06:00 PM IST',
        venue: '',
        city: '',
        short_desc: '',
        total_seats: 250,
        image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    });
    const submitNewEvent = (e) => {
        e.preventDefault();
        newEventForm.post('/admin/events', {
            preserveScroll: true,
            onSuccess: () => {
                newEventForm.reset();
                setShowAddEventModal(false);
            },
        });
    };

    // General Settings form
    const settingsForm = useForm({
        phone: settings.phone || '',
        phoneAlt: settings.phoneAlt || '',
        email1: settings.email1 || '',
        shortAddress: settings.shortAddress || '',
        fullAddress: settings.fullAddress || '',
        recipient1: settings.recipient1 || '',
        recipient2: settings.recipient2 || '',
        recipient3: settings.recipient3 || '',
    });
    const saveSettings = (e) => {
        e.preventDefault();
        settingsForm.patch('/admin/settings', { preserveScroll: true });
    };

    const toggleVisibility = (key, value) => {
        router.patch('/admin/visibility', { key, value }, { preserveScroll: true });
    };

    const handleDeleteReg = (reg) => {
        if (window.confirm(`Are you sure you want to delete registration ${reg.reg_code}?`)) {
            router.delete(`/admin/registrations/${reg.id}`, { preserveScroll: true });
        }
    };

    const handleDeleteInq = (inq) => {
        if (window.confirm(`Delete inquiry ${inq.inq_code}?`)) {
            router.delete(`/admin/inquiries/${inq.id}`, { preserveScroll: true });
        }
    };

    const handleDeleteEvent = (evt) => {
        if (window.confirm(`Delete event "${evt.title}"?`)) {
            router.delete(`/admin/events/${evt.id}`, { preserveScroll: true });
        }
    };

    const handleResetDefaults = () => {
        if (window.confirm('Reset all CMS data, registrations, and settings to official defaults?')) {
            router.post('/admin/reset-defaults', {}, { preserveScroll: true });
        }
    };

    const queryLower = (regSearch || globalSearch).toLowerCase();
    const filteredRegistrations = registrations.filter((r) => {
        const matchesQuery =
            !queryLower ||
            r.name.toLowerCase().includes(queryLower) ||
            r.company.toLowerCase().includes(queryLower) ||
            r.email.toLowerCase().includes(queryLower) ||
            r.reg_code.toLowerCase().includes(queryLower);
        const matchesStatus = regStatusFilter === 'all' || r.status.toLowerCase() === regStatusFilter.toLowerCase();
        return matchesQuery && matchesStatus;
    });

    const filteredInquiries = inquiries.filter((inq) => {
        const matchesGlobal =
            !globalSearch ||
            inq.name.toLowerCase().includes(globalSearch.toLowerCase()) ||
            inq.service.toLowerCase().includes(globalSearch.toLowerCase()) ||
            inq.inq_code.toLowerCase().includes(globalSearch.toLowerCase());
        const normalized = inq.status.toLowerCase().replace(/\s+/g, '-');
        const matchesPipeline = inqPipelineFilter === 'all' || normalized === inqPipelineFilter;
        return matchesGlobal && matchesPipeline;
    });

    const currentMeta = TAB_TITLES[activeTab] || TAB_TITLES.dashboard;

    const selectTab = (tab) => {
        setActiveTab(tab);
        setMobileSidebarOpen(false);
    };

    const userInitials = (auth?.user?.name || 'AS')
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

    return (
        <>
            <Head title="Admin Suite | Eventure Hub CMS & Registrations CRM" />
            <div className="admin-body">
                <div className="admin-layout">
                    {/* Sidebar */}
                    <aside className={`admin-sidebar ${mobileSidebarOpen ? 'mobile-open' : ''}`} id="adminSidebar">
                        <div className="sidebar-header">
                            <img
                                src="/images/logo.png"
                                alt="Eventure Hub"
                                className="sidebar-brand-img"
                                onError={(e) => {
                                    e.currentTarget.src = '/images/logo-light.png';
                                }}
                            />
                            <div className="sidebar-brand-text">
                                Eventure Hub
                                <span>Admin Suite</span>
                            </div>
                        </div>

                        <div className="sidebar-menu-wrap">
                            <div className="sidebar-group-label">Core Dashboard</div>
                            <div className={`sidebar-nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => selectTab('dashboard')}>
                                <i className="fas fa-th-large" />
                                <span>Dashboard</span>
                            </div>
                            <div className={`sidebar-nav-item ${activeTab === 'visibility-mgmt' ? 'active' : ''}`} onClick={() => selectTab('visibility-mgmt')}>
                                <i className="fas fa-toggle-on" />
                                <span>Feature Toggles</span>
                            </div>

                            <div className="sidebar-group-label">Event Operations &amp; CRM</div>
                            <div className={`sidebar-nav-item ${activeTab === 'registrations-crm' ? 'active' : ''}`} onClick={() => selectTab('registrations-crm')}>
                                <i className="fas fa-id-badge" />
                                <span>Registrations CRM</span>
                                <span className="sidebar-badge">{registrations.length}</span>
                            </div>
                            <div className={`sidebar-nav-item ${activeTab === 'inquiries-crm' ? 'active' : ''}`} onClick={() => selectTab('inquiries-crm')}>
                                <i className="fas fa-envelope-open-text" />
                                <span>Inquiries &amp; Leads</span>
                                <span className="sidebar-badge">{inquiries.length}</span>
                            </div>
                            <div className={`sidebar-nav-item ${activeTab === 'events-mgmt' ? 'active' : ''}`} onClick={() => selectTab('events-mgmt')}>
                                <i className="fas fa-calendar-alt" />
                                <span>Events Manager</span>
                            </div>
                            <div className={`sidebar-nav-item ${activeTab === 'services-mgmt' ? 'active' : ''}`} onClick={() => selectTab('services-mgmt')}>
                                <i className="fas fa-concierge-bell" />
                                <span>Services Catalog</span>
                            </div>

                            <div className="sidebar-group-label">Content &amp; Media CMS</div>
                            <div className={`sidebar-nav-item ${activeTab === 'speakers-mgmt' ? 'active' : ''}`} onClick={() => selectTab('speakers-mgmt')}>
                                <i className="fas fa-microphone" />
                                <span>Speakers Roster</span>
                            </div>
                            <div className={`sidebar-nav-item ${activeTab === 'banners-mgmt' ? 'active' : ''}`} onClick={() => selectTab('banners-mgmt')}>
                                <i className="fas fa-images" />
                                <span>Hero Banners</span>
                            </div>
                            <div className={`sidebar-nav-item ${activeTab === 'gallery-mgmt' ? 'active' : ''}`} onClick={() => selectTab('gallery-mgmt')}>
                                <i className="fas fa-photo-film" />
                                <span>Event Gallery</span>
                            </div>
                            <div className={`sidebar-nav-item ${activeTab === 'blogs-mgmt' ? 'active' : ''}`} onClick={() => selectTab('blogs-mgmt')}>
                                <i className="fas fa-newspaper" />
                                <span>Articles &amp; Blog</span>
                            </div>
                            <div className={`sidebar-nav-item ${activeTab === 'testimonials-mgmt' ? 'active' : ''}`} onClick={() => selectTab('testimonials-mgmt')}>
                                <i className="fas fa-star" />
                                <span>Testimonials</span>
                            </div>

                            <div className="sidebar-group-label">Administration</div>
                            <div className={`sidebar-nav-item ${activeTab === 'users-mgmt' ? 'active' : ''}`} onClick={() => selectTab('users-mgmt')}>
                                <i className="fas fa-users-gear" />
                                <span>Admin Users</span>
                            </div>
                            <div className={`sidebar-nav-item ${activeTab === 'settings-mgmt' ? 'active' : ''}`} onClick={() => selectTab('settings-mgmt')}>
                                <i className="fas fa-sliders" />
                                <span>General Settings</span>
                            </div>
                        </div>

                        <div className="sidebar-footer">
                            Designed &amp; Developed by
                            <br />
                            <strong>{settings.developedBy || 'Qubit Codes'}</strong> &middot; Laravel + Inertia
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="admin-main">
                        <header className="admin-header">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <button
                                    type="button"
                                    className="admin-mobile-toggle"
                                    onClick={() => setMobileSidebarOpen((prev) => !prev)}
                                >
                                    <i className="fas fa-bars" />
                                </button>
                                <div className="admin-header-search">
                                    <i className="fas fa-search" style={{ color: 'var(--admin-text-dim)' }} />
                                    <input
                                        type="text"
                                        placeholder="Search delegates, events, inquiries..."
                                        value={globalSearch}
                                        onChange={(e) => setGlobalSearch(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="admin-header-actions">
                                <Link href="/" className="btn btn-outline btn-sm">
                                    <i className="fas fa-arrow-up-right-from-square" /> Visit Public Site
                                </Link>

                                <button
                                    type="button"
                                    className="btn btn-outline btn-sm"
                                    onClick={() => router.post('/logout')}
                                    title="Sign out"
                                >
                                    <i className="fas fa-right-from-bracket" /> Logout
                                </button>

                                <div style={{ height: '24px', width: '1px', background: 'var(--admin-border)' }} />

                                <div className="admin-user-profile">
                                    <div className="admin-avatar">{userInitials}</div>
                                    <div className="admin-user-info">
                                        <span className="admin-user-name">{auth?.user?.name || 'Adarsh S.'}</span>
                                        <span className="admin-user-role">{auth?.user?.role || 'Super Administrator'}</span>
                                    </div>
                                </div>
                            </div>
                        </header>

                        <div className="admin-content-body">
                            <div className="admin-page-header">
                                <div>
                                    <h1 className="admin-page-title">{currentMeta.title}</h1>
                                    <div className="admin-breadcrumb">
                                        Eventure Hub &middot; <span>{currentMeta.breadcrumb}</span>
                                    </div>
                                </div>
                                <div>
                                    <button type="button" className="btn btn-primary btn-sm" onClick={handleResetDefaults}>
                                        <i className="fas fa-rotate" /> Reset Defaults
                                    </button>
                                </div>
                            </div>

                            {/* TAB: DASHBOARD */}
                            {activeTab === 'dashboard' && (
                                <div className="admin-tab-pane active">
                                    <div className="admin-stats-grid">
                                        <div className="admin-stat-card">
                                            <div className="admin-stat-icon orange">
                                                <i className="fas fa-id-badge" />
                                            </div>
                                            <div>
                                                <div className="admin-stat-val">{registrations.length}</div>
                                                <div className="admin-stat-label">Total Registrations</div>
                                            </div>
                                        </div>
                                        <div className="admin-stat-card">
                                            <div className="admin-stat-icon">
                                                <i className="fas fa-envelope-open-text" />
                                            </div>
                                            <div>
                                                <div className="admin-stat-val">{inquiries.length}</div>
                                                <div className="admin-stat-label">Inbound Inquiries</div>
                                            </div>
                                        </div>
                                        <div className="admin-stat-card">
                                            <div className="admin-stat-icon green">
                                                <i className="fas fa-calendar-check" />
                                            </div>
                                            <div>
                                                <div className="admin-stat-val">{events.length}</div>
                                                <div className="admin-stat-label">Active Events</div>
                                            </div>
                                        </div>
                                        <div className="admin-stat-card">
                                            <div className="admin-stat-icon purple">
                                                <i className="fas fa-layer-group" />
                                            </div>
                                            <div>
                                                <div className="admin-stat-val">{services.length}</div>
                                                <div className="admin-stat-label">Core Services</div>
                                            </div>
                                        </div>
                                        <div className="admin-stat-card">
                                            <div className="admin-stat-icon">
                                                <i className="fas fa-microphone" />
                                            </div>
                                            <div>
                                                <div className="admin-stat-val">{speakers.length}</div>
                                                <div className="admin-stat-label">Featured Speakers</div>
                                            </div>
                                        </div>
                                        <div className="admin-stat-card">
                                            <div className="admin-stat-icon orange">
                                                <i className="fas fa-sliders" />
                                            </div>
                                            <div>
                                                <div className="admin-stat-val">{banners.length}</div>
                                                <div className="admin-stat-label">Hero Slides</div>
                                            </div>
                                        </div>
                                        <div className="admin-stat-card">
                                            <div className="admin-stat-icon green">
                                                <i className="fas fa-newspaper" />
                                            </div>
                                            <div>
                                                <div className="admin-stat-val">{blogs.length}</div>
                                                <div className="admin-stat-label">Published Articles</div>
                                            </div>
                                        </div>
                                        <div className="admin-stat-card">
                                            <div className="admin-stat-icon purple">
                                                <i className="fas fa-user-shield" />
                                            </div>
                                            <div>
                                                <div className="admin-stat-val">{users.length}</div>
                                                <div className="admin-stat-label">Admin Accounts</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="charts-grid">
                                        <div className="chart-card">
                                            <div className="chart-card-header">
                                                <h3 className="chart-card-title">
                                                    <i className="fas fa-chart-bar" style={{ color: '#fbbf24' }} /> Inquiries Received Per Month (2026)
                                                </h3>
                                                <span className="status-chip confirmed">Real-time Metrics</span>
                                            </div>
                                            <div className="chart-canvas-wrap">
                                                <canvas ref={barChartRef} />
                                            </div>
                                        </div>

                                        <div className="chart-card">
                                            <div className="chart-card-header">
                                                <h3 className="chart-card-title">
                                                    <i className="fas fa-chart-pie" style={{ color: '#38bdf8' }} /> Service Demand Distribution
                                                </h3>
                                            </div>
                                            <div className="chart-canvas-wrap">
                                                <canvas ref={donutChartRef} />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="admin-card-table">
                                        <div className="table-header-bar">
                                            <h3 className="table-title">Recent Delegate Registrations</h3>
                                            <button
                                                type="button"
                                                className="btn btn-primary btn-sm"
                                                onClick={() => selectTab('registrations-crm')}
                                            >
                                                Open Full Registrations CRM <i className="fas fa-arrow-right" />
                                            </button>
                                        </div>
                                        <table className="custom-table">
                                            <thead>
                                                <tr>
                                                    <th>Delegate &amp; Company</th>
                                                    <th>Conference / Event</th>
                                                    <th>Status</th>
                                                    <th>Received On</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {registrations.slice(0, 4).map((r) => (
                                                    <tr key={r.id}>
                                                        <td>
                                                            <strong>{r.name}</strong>
                                                            <br />
                                                            <small style={{ color: 'var(--admin-text-muted)' }}>{r.company}</small>
                                                        </td>
                                                        <td>{r.event_name}</td>
                                                        <td>
                                                            <span className={`status-chip ${r.status.toLowerCase()}`}>{r.status}</span>
                                                        </td>
                                                        <td>{r.created_at ? r.created_at.slice(0, 10) : '-'}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* TAB: REGISTRATIONS CRM */}
                            {activeTab === 'registrations-crm' && (
                                <div className="admin-tab-pane active">
                                    <div className="admin-card-table">
                                        <div className="table-header-bar">
                                            <div>
                                                <h3 className="table-title">
                                                    <i className="fas fa-id-badge" style={{ color: '#fbbf24' }} /> Delegate &amp; Attendee Registrations CRM
                                                </h3>
                                                <span style={{ fontSize: '0.82rem', color: 'var(--admin-text-muted)' }}>
                                                    Manage attendee confirmation, notes, and CSV exports.
                                                </span>
                                            </div>
                                            <div className="table-filter-group">
                                                <input
                                                    type="text"
                                                    className="table-search-input"
                                                    placeholder="Search delegate, company, email..."
                                                    value={regSearch}
                                                    onChange={(e) => setRegSearch(e.target.value)}
                                                />
                                                <select
                                                    className="table-select"
                                                    value={regStatusFilter}
                                                    onChange={(e) => setRegStatusFilter(e.target.value)}
                                                >
                                                    <option value="all">All Statuses</option>
                                                    <option value="pending">Pending</option>
                                                    <option value="confirmed">Confirmed</option>
                                                    <option value="attended">Attended</option>
                                                    <option value="cancelled">Cancelled</option>
                                                </select>
                                                <a href="/admin/registrations/export" className="btn btn-primary btn-sm">
                                                    <i className="fas fa-file-csv" /> Export CSV
                                                </a>
                                            </div>
                                        </div>
                                        <table className="custom-table">
                                            <thead>
                                                <tr>
                                                    <th>Reg ID</th>
                                                    <th>Delegate Name &amp; Role</th>
                                                    <th>Company / Organization</th>
                                                    <th>Contact Details</th>
                                                    <th>Event Registered</th>
                                                    <th>Status</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {filteredRegistrations.length === 0 ? (
                                                    <tr>
                                                        <td colSpan={7} style={{ textAlign: 'center', padding: '30px', color: 'var(--admin-text-muted)' }}>
                                                            No delegate registrations found.
                                                        </td>
                                                    </tr>
                                                ) : (
                                                    filteredRegistrations.map((reg) => (
                                                        <tr key={reg.id}>
                                                            <td>
                                                                <strong>{reg.reg_code}</strong>
                                                            </td>
                                                            <td>
                                                                <strong style={{ color: '#fff' }}>{reg.name}</strong>
                                                                <div style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>
                                                                    {reg.designation}
                                                                </div>
                                                            </td>
                                                            <td>{reg.company}</td>
                                                            <td>
                                                                <div>
                                                                    <i className="fas fa-envelope" style={{ color: 'var(--admin-primary)', fontSize: '0.8rem' }} />{' '}
                                                                    {reg.email}
                                                                </div>
                                                                <div>
                                                                    <i className="fas fa-phone" style={{ color: 'var(--admin-primary)', fontSize: '0.8rem' }} />{' '}
                                                                    {reg.phone}
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <span style={{ fontSize: '0.85rem', color: '#d1d5db' }}>{reg.event_name}</span>
                                                            </td>
                                                            <td>
                                                                <span className={`status-chip ${reg.status.toLowerCase()}`}>{reg.status}</span>
                                                            </td>
                                                            <td>
                                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-outline btn-sm"
                                                                        title="Edit Status & Notes"
                                                                        onClick={() => openEditReg(reg)}
                                                                    >
                                                                        <i className="fas fa-edit" />
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-outline btn-sm"
                                                                        style={{ color: '#ef4444', borderColor: 'rgba(239,68,68,0.3)' }}
                                                                        title="Delete Record"
                                                                        onClick={() => handleDeleteReg(reg)}
                                                                    >
                                                                        <i className="fas fa-trash" />
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* TAB: INQUIRIES CRM */}
                            {activeTab === 'inquiries-crm' && (
                                <div className="admin-tab-pane active">
                                    <div className="admin-card-table">
                                        <div className="table-header-bar">
                                            <div>
                                                <h3 className="table-title">
                                                    <i className="fas fa-envelope-open-text" style={{ color: '#60a5fa' }} /> Inbound Lead Pipeline CRM
                                                </h3>
                                                <span style={{ fontSize: '0.82rem', color: 'var(--admin-text-muted)' }}>
                                                    Follow up with corporate event organizers, schedule demos, and log communications.
                                                </span>
                                            </div>
                                            <div className="table-filter-group">
                                                {[
                                                    { key: 'all', label: 'All Leads' },
                                                    { key: 'opened', label: 'Opened' },
                                                    { key: 'need-follow-up', label: 'Need Follow Up' },
                                                    { key: 'follow-up-scheduled', label: 'Follow Up Scheduled' },
                                                    { key: 'replayed', label: 'Proposal Sent' },
                                                    { key: 'closed', label: 'Closed / Won' },
                                                ].map((tab) => (
                                                    <button
                                                        key={tab.key}
                                                        type="button"
                                                        className={`filter-btn inquiry-pipeline-tab ${inqPipelineFilter === tab.key ? 'active' : ''}`}
                                                        onClick={() => setInqPipelineFilter(tab.key)}
                                                    >
                                                        {tab.label}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <table className="custom-table">
                                            <thead>
                                                <tr>
                                                    <th>Lead ID</th>
                                                    <th>Client Contact</th>
                                                    <th>Service Category</th>
                                                    <th>Message / Scope</th>
                                                    <th>Pipeline Status</th>
                                                    <th>Scheduled Follow-up</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {filteredInquiries.length === 0 ? (
                                                    <tr>
                                                        <td colSpan={7} style={{ textAlign: 'center', padding: '30px', color: 'var(--admin-text-muted)' }}>
                                                            No inquiries logged for this stage.
                                                        </td>
                                                    </tr>
                                                ) : (
                                                    filteredInquiries.map((inq) => {
                                                        const statusClass = inq.status.toLowerCase().replace(/\s+/g, '-');
                                                        return (
                                                            <tr key={inq.id}>
                                                                <td>
                                                                    <strong>{inq.inq_code}</strong>
                                                                </td>
                                                                <td>
                                                                    <strong style={{ color: '#fff' }}>{inq.name}</strong>
                                                                    <div style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>
                                                                        <i className="fas fa-envelope" /> {inq.email}
                                                                    </div>
                                                                    <div style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>
                                                                        <i className="fas fa-phone" /> {inq.phone}
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <span style={{ background: 'rgba(255,255,255,0.06)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.82rem' }}>
                                                                        {inq.service}
                                                                    </span>
                                                                </td>
                                                                <td style={{ maxWidth: '240px', fontSize: '0.85rem', color: 'var(--admin-text-muted)' }}>
                                                                    {inq.message}
                                                                </td>
                                                                <td>
                                                                    <span className={`status-chip ${statusClass}`}>{inq.status}</span>
                                                                </td>
                                                                <td>
                                                                    <div style={{ fontSize: '0.82rem', color: '#fff' }}>
                                                                        {inq.follow_up_date || 'Not Scheduled'}
                                                                    </div>
                                                                    <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)' }}>
                                                                        {inq.follow_up_time || ''}
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <div style={{ display: 'flex', gap: '8px' }}>
                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-outline btn-sm"
                                                                            title="Update Pipeline Status"
                                                                            onClick={() => openEditInq(inq)}
                                                                        >
                                                                            <i className="fas fa-tasks" />
                                                                        </button>
                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-outline btn-sm"
                                                                            style={{ color: '#ef4444', borderColor: 'rgba(239,68,68,0.3)' }}
                                                                            title="Delete"
                                                                            onClick={() => handleDeleteInq(inq)}
                                                                        >
                                                                            <i className="fas fa-trash" />
                                                                        </button>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        );
                                                    })
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* TAB: EVENTS MANAGER */}
                            {activeTab === 'events-mgmt' && (
                                <div className="admin-tab-pane active">
                                    <div className="admin-card-table">
                                        <div className="table-header-bar">
                                            <h3 className="table-title">Events Portfolio</h3>
                                            <button type="button" className="btn btn-primary btn-sm" onClick={() => setShowAddEventModal(true)}>
                                                <i className="fas fa-plus" /> Add New Event
                                            </button>
                                        </div>
                                        <table className="custom-table">
                                            <thead>
                                                <tr>
                                                    <th>Cover</th>
                                                    <th>Event Title</th>
                                                    <th>Category</th>
                                                    <th>Date &amp; Time</th>
                                                    <th>Venue</th>
                                                    <th>Registration</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {events.map((evt) => (
                                                    <tr key={evt.id}>
                                                        <td>
                                                            <img
                                                                src={evt.image}
                                                                alt={evt.title}
                                                                style={{ width: '60px', height: '40px', objectFit: 'cover', borderRadius: '4px' }}
                                                            />
                                                        </td>
                                                        <td>
                                                            <strong style={{ color: '#fff' }}>{evt.title}</strong>
                                                        </td>
                                                        <td>
                                                            <span className="section-tagline" style={{ fontSize: '0.72rem', padding: '2px 8px', marginBottom: 0 }}>
                                                                {evt.category}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            {evt.event_date} &middot; {evt.time}
                                                        </td>
                                                        <td style={{ maxWidth: '200px', fontSize: '0.82rem', color: 'var(--admin-text-muted)' }}>
                                                            {evt.venue}
                                                        </td>
                                                        <td>
                                                            <span className={`status-chip ${evt.registration_open ? 'confirmed' : 'cancelled'}`}>
                                                                {evt.registration_open ? 'Registration Active' : 'Closed'}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline btn-sm"
                                                                style={{ color: '#ef4444', borderColor: 'rgba(239,68,68,0.3)' }}
                                                                onClick={() => handleDeleteEvent(evt)}
                                                            >
                                                                <i className="fas fa-trash" />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* TAB: SERVICES CATALOG */}
                            {activeTab === 'services-mgmt' && (
                                <div className="admin-tab-pane active">
                                    <div className="admin-card-table">
                                        <div className="table-header-bar">
                                            <h3 className="table-title">Services &amp; Offerings Catalog</h3>
                                        </div>
                                        <table className="custom-table">
                                            <thead>
                                                <tr>
                                                    <th>Icon</th>
                                                    <th>Service Name</th>
                                                    <th>Short Description</th>
                                                    <th>Capabilities</th>
                                                    <th>Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {services.map((srv) => (
                                                    <tr key={srv.id}>
                                                        <td>
                                                            <i className={`fas ${srv.icon}`} style={{ color: 'var(--admin-primary)', fontSize: '1.2rem' }} />
                                                        </td>
                                                        <td>
                                                            <strong style={{ color: '#fff' }}>{srv.title}</strong>
                                                        </td>
                                                        <td style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)', maxWidth: '300px' }}>
                                                            {srv.short_desc}
                                                        </td>
                                                        <td>{(srv.features || []).length} Delivery Modules</td>
                                                        <td>
                                                            <span className="status-chip confirmed">Active</span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* TAB: SPEAKERS ROSTER */}
                            {activeTab === 'speakers-mgmt' && (
                                <div className="admin-tab-pane active">
                                    <div className="admin-card-table">
                                        <div className="table-header-bar">
                                            <h3 className="table-title">Keynote Speakers &amp; Artists</h3>
                                        </div>
                                        <table className="custom-table">
                                            <thead>
                                                <tr>
                                                    <th>Photo</th>
                                                    <th>Speaker Name</th>
                                                    <th>Title / Designation</th>
                                                    <th>Assigned Event</th>
                                                    <th>Display Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {speakers.map((spk) => (
                                                    <tr key={spk.id}>
                                                        <td>
                                                            <img
                                                                src={spk.image}
                                                                alt={spk.name}
                                                                style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                                                            />
                                                        </td>
                                                        <td>
                                                            <strong style={{ color: '#fff' }}>{spk.name}</strong>
                                                        </td>
                                                        <td style={{ color: 'var(--admin-primary)', fontSize: '0.85rem' }}>{spk.role}</td>
                                                        <td>{spk.event_name}</td>
                                                        <td>
                                                            <span className="status-chip confirmed">Featured</span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* TAB: HERO BANNERS */}
                            {activeTab === 'banners-mgmt' && (
                                <div className="admin-tab-pane active">
                                    <div className="admin-card-table">
                                        <div className="table-header-bar">
                                            <h3 className="table-title">Hero Carousel Slides</h3>
                                        </div>
                                        <table className="custom-table">
                                            <thead>
                                                <tr>
                                                    <th>Preview</th>
                                                    <th>Headline Title</th>
                                                    <th>Subtitle Tagline</th>
                                                    <th>Event Date &amp; Time</th>
                                                    <th>Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {banners.map((b) => (
                                                    <tr key={b.id}>
                                                        <td>
                                                            <img
                                                                src={b.image}
                                                                alt={b.title}
                                                                style={{ width: '70px', height: '40px', borderRadius: '4px', objectFit: 'cover' }}
                                                            />
                                                        </td>
                                                        <td>
                                                            <strong style={{ color: '#fff' }}>{b.title}</strong>
                                                        </td>
                                                        <td style={{ color: 'var(--admin-primary)', fontSize: '0.85rem' }}>{b.subtitle}</td>
                                                        <td>
                                                            {b.date} &middot; {b.time}
                                                        </td>
                                                        <td>
                                                            <span className="status-chip confirmed">Active Slide</span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* TAB: EVENT GALLERY */}
                            {activeTab === 'gallery-mgmt' && (
                                <div className="admin-tab-pane active">
                                    <div className="admin-card-table">
                                        <div className="table-header-bar">
                                            <h3 className="table-title">Photo Gallery Media</h3>
                                        </div>
                                        <table className="custom-table">
                                            <thead>
                                                <tr>
                                                    <th>Thumbnail</th>
                                                    <th>Photo Title</th>
                                                    <th>Linked Event</th>
                                                    <th>Category</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {gallery.map((g) => (
                                                    <tr key={g.id}>
                                                        <td>
                                                            <img
                                                                src={g.image}
                                                                alt={g.title}
                                                                style={{ width: '60px', height: '40px', borderRadius: '4px', objectFit: 'cover' }}
                                                            />
                                                        </td>
                                                        <td>
                                                            <strong style={{ color: '#fff' }}>{g.title}</strong>
                                                        </td>
                                                        <td>{g.event_title}</td>
                                                        <td>
                                                            <span className="section-tagline" style={{ fontSize: '0.7rem', padding: '2px 8px', marginBottom: 0 }}>
                                                                {g.category}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* TAB: BLOGS */}
                            {activeTab === 'blogs-mgmt' && (
                                <div className="admin-tab-pane active">
                                    <div className="admin-card-table">
                                        <div className="table-header-bar">
                                            <h3 className="table-title">Published Articles &amp; Dispatches</h3>
                                        </div>
                                        <table className="custom-table">
                                            <thead>
                                                <tr>
                                                    <th>Cover</th>
                                                    <th>Article Headline</th>
                                                    <th>Author</th>
                                                    <th>Publication Date</th>
                                                    <th>Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {blogs.map((b) => (
                                                    <tr key={b.id}>
                                                        <td>
                                                            <img
                                                                src={b.image}
                                                                alt={b.title}
                                                                style={{ width: '60px', height: '40px', borderRadius: '4px', objectFit: 'cover' }}
                                                            />
                                                        </td>
                                                        <td>
                                                            <strong style={{ color: '#fff' }}>{b.title}</strong>
                                                        </td>
                                                        <td>{b.author}</td>
                                                        <td>{b.published_date}</td>
                                                        <td>
                                                            <span className="status-chip confirmed">Published</span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* TAB: TESTIMONIALS */}
                            {activeTab === 'testimonials-mgmt' && (
                                <div className="admin-tab-pane active">
                                    <div className="admin-card-table">
                                        <div className="table-header-bar">
                                            <h3 className="table-title">Client Reviews &amp; Testimonials</h3>
                                        </div>
                                        <table className="custom-table">
                                            <thead>
                                                <tr>
                                                    <th>Client Name</th>
                                                    <th>Company &amp; Title</th>
                                                    <th>Rating</th>
                                                    <th>Feedback Comment</th>
                                                    <th>Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {testimonials.map((t) => (
                                                    <tr key={t.id}>
                                                        <td>
                                                            <strong style={{ color: '#fff' }}>{t.author}</strong>
                                                        </td>
                                                        <td>
                                                            {t.designation} &middot; {t.company}
                                                        </td>
                                                        <td>
                                                            <span style={{ color: '#fbbf24' }}>{'★'.repeat(t.rating || 5)}</span>
                                                        </td>
                                                        <td style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)', maxWidth: '280px' }}>
                                                            &ldquo;{t.quote}&rdquo;
                                                        </td>
                                                        <td>
                                                            <span className="status-chip confirmed">Displayed</span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* TAB: ADMIN USERS */}
                            {activeTab === 'users-mgmt' && (
                                <div className="admin-tab-pane active">
                                    <div className="admin-card-table">
                                        <div className="table-header-bar">
                                            <h3 className="table-title">Administrative Staff Accounts</h3>
                                        </div>
                                        <table className="custom-table">
                                            <thead>
                                                <tr>
                                                    <th>ID</th>
                                                    <th>Staff Name</th>
                                                    <th>Email</th>
                                                    <th>Phone</th>
                                                    <th>Role</th>
                                                    <th>Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {users.map((u) => (
                                                    <tr key={u.id}>
                                                        <td>
                                                            <strong>#{u.id}</strong>
                                                        </td>
                                                        <td>
                                                            <strong style={{ color: '#fff' }}>{u.name}</strong>
                                                        </td>
                                                        <td>{u.email}</td>
                                                        <td>{u.phone || '-'}</td>
                                                        <td>
                                                            <span className="status-chip confirmed">{u.role}</span>
                                                        </td>
                                                        <td>{u.status || 'Active'}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* TAB: VISIBILITY TOGGLES */}
                            {activeTab === 'visibility-mgmt' && (
                                <div className="admin-tab-pane active">
                                    <div className="admin-form-card">
                                        <h3 className="form-title" style={{ fontSize: '1.3rem' }}>
                                            Real-time Dynamic Section Toggles
                                        </h3>
                                        <p style={{ color: 'var(--admin-text-muted)', fontSize: '0.9rem', marginBottom: '24px' }}>
                                            These switches persist to the Laravel database and immediately show or hide sections on the live public website.
                                        </p>

                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '600px' }}>
                                            {[
                                                {
                                                    key: 'eventsSection',
                                                    title: 'Events & Calendar Section',
                                                    desc: 'Displays the featured events schedule on the user portal.',
                                                },
                                                {
                                                    key: 'servicesSection',
                                                    title: 'Services Showcase Section',
                                                    desc: 'Shows the 7 corporate and luxury event services.',
                                                },
                                                {
                                                    key: 'speakersSection',
                                                    title: 'Speakers & Keynotes Section',
                                                    desc: 'Controls display of speaker profile cards.',
                                                },
                                                {
                                                    key: 'gallerySection',
                                                    title: 'Event Photo Gallery Section',
                                                    desc: 'Enables public access to the masonry image gallery.',
                                                },
                                                {
                                                    key: 'testimonialsSection',
                                                    title: 'Client Testimonials Carousel',
                                                    desc: 'Toggles the client reviews and ratings slider.',
                                                },
                                                {
                                                    key: 'blogSection',
                                                    title: 'News & Blog Articles Section',
                                                    desc: 'Controls display of published articles on the website.',
                                                },
                                            ].map((item) => (
                                                <div
                                                    key={item.key}
                                                    style={{
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        alignItems: 'center',
                                                        padding: '14px 18px',
                                                        background: 'var(--admin-bg-input)',
                                                        borderRadius: 'var(--radius-md)',
                                                    }}
                                                >
                                                    <div>
                                                        <strong style={{ color: '#fff' }}>{item.title}</strong>
                                                        <div style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>{item.desc}</div>
                                                    </div>
                                                    <label className="toggle-switch">
                                                        <input
                                                            type="checkbox"
                                                            checked={Boolean(visibility[item.key])}
                                                            onChange={(e) => toggleVisibility(item.key, e.target.checked)}
                                                        />
                                                        <span className="toggle-slider" />
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* TAB: GENERAL SETTINGS */}
                            {activeTab === 'settings-mgmt' && (
                                <div className="admin-tab-pane active">
                                    <form onSubmit={saveSettings} className="admin-form-card">
                                        <h3 className="form-title" style={{ fontSize: '1.3rem' }}>
                                            Contact Information &amp; Multi-Recipient Routing
                                        </h3>
                                        <p style={{ color: 'var(--admin-text-muted)', fontSize: '0.9rem', marginBottom: '24px' }}>
                                            Configures phone handlers, physical address, and automatic form notifications dispatched to up to 3 recipients.
                                        </p>

                                        <div className="admin-form-grid">
                                            <div className="admin-form-group">
                                                <label className="admin-form-label">Primary Hotline Phone</label>
                                                <input
                                                    type="text"
                                                    className="admin-form-control"
                                                    value={settingsForm.data.phone}
                                                    onChange={(e) => settingsForm.setData('phone', e.target.value)}
                                                />
                                            </div>
                                            <div className="admin-form-group">
                                                <label className="admin-form-label">Secondary / Operations Phone</label>
                                                <input
                                                    type="text"
                                                    className="admin-form-control"
                                                    value={settingsForm.data.phoneAlt}
                                                    onChange={(e) => settingsForm.setData('phoneAlt', e.target.value)}
                                                />
                                            </div>
                                            <div className="admin-form-group">
                                                <label className="admin-form-label">Public Inquiries Email</label>
                                                <input
                                                    type="email"
                                                    className="admin-form-control"
                                                    value={settingsForm.data.email1}
                                                    onChange={(e) => settingsForm.setData('email1', e.target.value)}
                                                />
                                            </div>
                                            <div className="admin-form-group">
                                                <label className="admin-form-label">Short Physical Location</label>
                                                <input
                                                    type="text"
                                                    className="admin-form-control"
                                                    value={settingsForm.data.shortAddress}
                                                    onChange={(e) => settingsForm.setData('shortAddress', e.target.value)}
                                                />
                                            </div>
                                        </div>

                                        <div className="admin-form-group">
                                            <label className="admin-form-label">Full Headquarters Address</label>
                                            <textarea
                                                className="admin-form-control"
                                                rows={2}
                                                value={settingsForm.data.fullAddress}
                                                onChange={(e) => settingsForm.setData('fullAddress', e.target.value)}
                                            />
                                        </div>

                                        <h4 style={{ color: '#fff', fontSize: '1.05rem', margin: '24px 0 12px', borderTop: '1px solid var(--admin-border)', paddingTop: '20px' }}>
                                            <i className="fas fa-paper-plane" style={{ color: '#fbbf24' }} /> Multi-Recipient Form Dispatch Routing
                                        </h4>

                                        <div className="admin-form-grid">
                                            <div className="admin-form-group">
                                                <label className="admin-form-label">Recipient #1 (Primary)</label>
                                                <input
                                                    type="email"
                                                    className="admin-form-control"
                                                    value={settingsForm.data.recipient1}
                                                    onChange={(e) => settingsForm.setData('recipient1', e.target.value)}
                                                />
                                            </div>
                                            <div className="admin-form-group">
                                                <label className="admin-form-label">Recipient #2 (Operations / Senior Lead)</label>
                                                <input
                                                    type="email"
                                                    className="admin-form-control"
                                                    value={settingsForm.data.recipient2}
                                                    onChange={(e) => settingsForm.setData('recipient2', e.target.value)}
                                                />
                                            </div>
                                            <div className="admin-form-group">
                                                <label className="admin-form-label">Recipient #3 (Executive Escalation)</label>
                                                <input
                                                    type="email"
                                                    className="admin-form-control"
                                                    value={settingsForm.data.recipient3}
                                                    onChange={(e) => settingsForm.setData('recipient3', e.target.value)}
                                                />
                                            </div>
                                        </div>

                                        <button type="submit" className="btn btn-primary btn-sm" style={{ marginTop: '15px' }} disabled={settingsForm.processing}>
                                            <i className="fas fa-save" /> {settingsForm.processing ? 'Saving...' : 'Save All Settings & Routing'}
                                        </button>
                                    </form>
                                </div>
                            )}
                        </div>
                    </main>
                </div>

                {/* Edit Registration Modal */}
                {editingReg && (
                    <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && setEditingReg(null)}>
                        <form className="modal-content" onSubmit={saveRegUpdate}>
                            <h3 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '15px' }}>
                                Update Delegate Record {editingReg.reg_code}
                            </h3>
                            <p style={{ color: 'var(--admin-text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>
                                {editingReg.name} &middot; {editingReg.company} ({editingReg.event_name})
                            </p>

                            <div className="admin-form-group">
                                <label className="admin-form-label">Attendee Pipeline Status</label>
                                <select
                                    className="admin-form-control"
                                    value={regForm.data.status}
                                    onChange={(e) => regForm.setData('status', e.target.value)}
                                >
                                    <option value="Pending">Pending Verification</option>
                                    <option value="Confirmed">Confirmed &amp; Approved</option>
                                    <option value="Attended">Attended Event</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>
                            </div>

                            <div className="admin-form-group">
                                <label className="admin-form-label">Internal Admin Notes</label>
                                <textarea
                                    className="admin-form-control"
                                    rows={4}
                                    value={regForm.data.notes}
                                    onChange={(e) => regForm.setData('notes', e.target.value)}
                                />
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
                                <button type="button" className="btn btn-outline" onClick={() => setEditingReg(null)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary" disabled={regForm.processing}>
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Edit Inquiry Modal */}
                {editingInq && (
                    <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && setEditingInq(null)}>
                        <form className="modal-content" onSubmit={saveInqUpdate}>
                            <h3 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '15px' }}>
                                Update Lead Status {editingInq.inq_code}
                            </h3>
                            <div style={{ background: 'var(--admin-bg-input)', padding: '12px', borderRadius: 'var(--radius-md)', marginBottom: '18px' }}>
                                <strong style={{ color: '#fff' }}>{editingInq.name}</strong> ({editingInq.service})
                                <br />
                                <span style={{ color: 'var(--admin-text-muted)', fontSize: '0.85rem' }}>
                                    &ldquo;{editingInq.message}&rdquo;
                                </span>
                            </div>

                            <div className="admin-form-group">
                                <label className="admin-form-label">Lead Pipeline Stage</label>
                                <select
                                    className="admin-form-control"
                                    value={inqForm.data.status}
                                    onChange={(e) => inqForm.setData('status', e.target.value)}
                                >
                                    <option value="Opened">Opened (New Lead)</option>
                                    <option value="Replayed">Replayed / Proposal Sent</option>
                                    <option value="Need Follow Up">Need Follow Up</option>
                                    <option value="Follow Up Scheduled">Follow Up Scheduled</option>
                                    <option value="Closed">Closed / Won</option>
                                </select>
                            </div>

                            <div className="admin-form-grid" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: '16px' }}>
                                <div>
                                    <label className="admin-form-label">Follow Up Date</label>
                                    <input
                                        type="date"
                                        className="admin-form-control"
                                        value={inqForm.data.follow_up_date}
                                        onChange={(e) => inqForm.setData('follow_up_date', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="admin-form-label">Follow Up Time</label>
                                    <input
                                        type="text"
                                        className="admin-form-control"
                                        placeholder="e.g. 11:30 AM"
                                        value={inqForm.data.follow_up_time}
                                        onChange={(e) => inqForm.setData('follow_up_time', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="admin-form-group">
                                <label className="admin-form-label">Staff Notes / Log</label>
                                <textarea
                                    className="admin-form-control"
                                    rows={3}
                                    value={inqForm.data.comments}
                                    onChange={(e) => inqForm.setData('comments', e.target.value)}
                                />
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
                                <button type="button" className="btn btn-outline" onClick={() => setEditingInq(null)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary" disabled={inqForm.processing}>
                                    Save Follow Up
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Add Event Modal */}
                {showAddEventModal && (
                    <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && setShowAddEventModal(false)}>
                        <form className="modal-content" onSubmit={submitNewEvent}>
                            <h3 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '18px' }}>Add New Event</h3>

                            <div className="admin-form-group">
                                <label className="admin-form-label">Event Title *</label>
                                <input
                                    type="text"
                                    className="admin-form-control"
                                    value={newEventForm.data.title}
                                    onChange={(e) => newEventForm.setData('title', e.target.value)}
                                    required
                                />
                            </div>

                            <div className="admin-form-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                                <div className="admin-form-group">
                                    <label className="admin-form-label">Category *</label>
                                    <select
                                        className="admin-form-control"
                                        value={newEventForm.data.category}
                                        onChange={(e) => newEventForm.setData('category', e.target.value)}
                                    >
                                        <option value="conference">Conference</option>
                                        <option value="concert">Concert</option>
                                        <option value="awards">Awards</option>
                                    </select>
                                </div>
                                <div className="admin-form-group">
                                    <label className="admin-form-label">Event Date *</label>
                                    <input
                                        type="date"
                                        className="admin-form-control"
                                        value={newEventForm.data.event_date}
                                        onChange={(e) => newEventForm.setData('event_date', e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="admin-form-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                                <div className="admin-form-group">
                                    <label className="admin-form-label">Time *</label>
                                    <input
                                        type="text"
                                        className="admin-form-control"
                                        value={newEventForm.data.time}
                                        onChange={(e) => newEventForm.setData('time', e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="admin-form-group">
                                    <label className="admin-form-label">Total Seats *</label>
                                    <input
                                        type="number"
                                        min={1}
                                        className="admin-form-control"
                                        value={newEventForm.data.total_seats}
                                        onChange={(e) => newEventForm.setData('total_seats', Number(e.target.value))}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="admin-form-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                                <div className="admin-form-group">
                                    <label className="admin-form-label">Venue *</label>
                                    <input
                                        type="text"
                                        className="admin-form-control"
                                        value={newEventForm.data.venue}
                                        onChange={(e) => newEventForm.setData('venue', e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="admin-form-group">
                                    <label className="admin-form-label">City</label>
                                    <input
                                        type="text"
                                        className="admin-form-control"
                                        value={newEventForm.data.city}
                                        onChange={(e) => newEventForm.setData('city', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="admin-form-group">
                                <label className="admin-form-label">Cover Image URL *</label>
                                <input
                                    type="url"
                                    className="admin-form-control"
                                    value={newEventForm.data.image}
                                    onChange={(e) => newEventForm.setData('image', e.target.value)}
                                    required
                                />
                            </div>

                            <div className="admin-form-group">
                                <label className="admin-form-label">Short Description *</label>
                                <textarea
                                    className="admin-form-control"
                                    rows={3}
                                    value={newEventForm.data.short_desc}
                                    onChange={(e) => newEventForm.setData('short_desc', e.target.value)}
                                    required
                                />
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '18px' }}>
                                <button type="button" className="btn btn-outline" onClick={() => setShowAddEventModal(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary" disabled={newEventForm.processing}>
                                    Create Event
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
            </div>
        </>
    );
}
