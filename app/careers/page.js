'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbws_afnyl5zqRfUJ6xsZbgu1zYPJabmQJlzRNTYGyjipvUdBbhaDvwqnOAElVFo-qmt/exec';

export default function CareersPage() {
    const canvasRef = useRef(null);
    const [vacancies, setVacancies] = useState([]);
    const [filteredVacancies, setFilteredVacancies] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [openDetails, setOpenDetails] = useState({});

    // Constellation Canvas Animation
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width = canvas.width = canvas.offsetWidth;
        let height = canvas.height = canvas.offsetHeight;

        const dots = [];
        const dotCount = Math.min(50, Math.floor((width * height) / 14000));
        const connectionDistance = 130;

        class Dot {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.35;
                this.vy = (Math.random() - 0.5) * 0.35;
                this.radius = Math.random() * 2.5 + 2;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = '#3da80a';
                ctx.fill();
            }
        }

        for (let i = 0; i < dotCount; i++) {
            dots.push(new Dot());
        }

        let animationFrameId;

        function animate() {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < dots.length; i++) {
                dots[i].update();
                dots[i].draw();

                for (let j = i + 1; j < dots.length; j++) {
                    const dx = dots[i].x - dots[j].x;
                    const dy = dots[i].y - dots[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < connectionDistance) {
                        ctx.beginPath();
                        ctx.moveTo(dots[i].x, dots[i].y);
                        ctx.lineTo(dots[j].x, dots[j].y);
                        const alpha = (1 - (dist / connectionDistance)) * 0.18;
                        ctx.strokeStyle = `rgba(61, 168, 10, ${alpha})`;
                        ctx.lineWidth = 1.1;
                        ctx.stroke();
                    }
                }
            }
            animationFrameId = requestAnimationFrame(animate);
        }

        const handleResize = () => {
            if (!canvas) return;
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
        };

        window.addEventListener('resize', handleResize);
        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    // Fetch Vacancies
    useEffect(() => {
        async function fetchJobs() {
            setLoading(true);
            try {
                const response = await fetch(APPS_SCRIPT_URL, {
                    method: 'GET',
                    redirect: 'follow',
                });

                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }

                const result = await response.json();

                if (result.status === 'success' && Array.isArray(result.data)) {
                    setVacancies(result.data);
                    setFilteredVacancies(result.data);
                } else if (result.status === 'error') {
                    setError(result.message || 'Error loading vacancies');
                } else {
                    setVacancies([]);
                    setFilteredVacancies([]);
                }
            } catch (err) {
                console.error('Error fetching job vacancies:', err);
                setError('Unable to load job vacancies at this moment.');
            } finally {
                setLoading(false);
            }
        }

        fetchJobs();
    }, []);

    // Filter vacancies on search
    const handleSearch = (e) => {
        const query = e.target.value.toLowerCase().trim();
        setSearchQuery(e.target.value);

        if (!query) {
            setFilteredVacancies(vacancies);
            return;
        }

        const filtered = vacancies.filter((job) => {
            const title = (job.title || '').toLowerCase();
            const workType = (job.workType || '').toLowerCase();
            const place = (job.place || '').toLowerCase();
            const generalInfo = (job.generalInfo || '').toLowerCase();
            const requirements = (job.requirements || '').toLowerCase();
            const goodToHave = (job.goodToHave || '').toLowerCase();
            const benefits = (job.benefits || '').toLowerCase();

            return (
                title.includes(query) ||
                workType.includes(query) ||
                place.includes(query) ||
                generalInfo.includes(query) ||
                requirements.includes(query) ||
                goodToHave.includes(query) ||
                benefits.includes(query)
            );
        });

        setFilteredVacancies(filtered);
    };

    const toggleDetails = (id) => {
        setOpenDetails(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const renderFormattedText = (rawText) => {
        if (!rawText || !rawText.trim()) return <p style={{ margin: 0, color: 'var(--text-secondary)' }}>None specified</p>;

        const lines = rawText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
        const hasBullets = lines.some(l => l.startsWith('-'));

        if (hasBullets) {
            return (
                <ul style={{ margin: 0, paddingLeft: '18px', color: 'var(--text-primary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    {lines.map((l, i) => {
                        const cleanLine = l.startsWith('-') ? l.substring(1).trim() : l;
                        return <li key={i} style={{ marginBottom: '6px' }}>{cleanLine}</li>;
                    })}
                </ul>
            );
        }

        return <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', margin: 0, whiteSpace: 'pre-line', lineHeight: 1.5 }}>{rawText}</p>;
    };

    return (
        <div>
            {/* HERO CANVAS */}
            <div style={{
                position: 'relative',
                width: '100%',
                height: '290px',
                background: 'linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                borderBottom: '1px solid var(--border-color)',
            }}>
                <canvas
                    ref={canvasRef}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        pointerEvents: 'none',
                        opacity: 0.65,
                    }}
                />
                <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 24px' }}>
                    <h1 className="content-title" style={{ marginBottom: '12px' }}>BrainlyHQ Careers</h1>
                    <p className="content-lead" style={{ marginBottom: 0, maxWidth: '760px' }}>
                        Explore ecosystem workflow models derived from standard development architecture. Join our staff team to shape automation systems and global community networks.
                    </p>
                </div>
            </div>

            <main className="content-section" style={{ marginTop: '50px' }}>
                {/* TERMINAL REKRUTACYJNY */}
                <div style={{
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    padding: '40px',
                    marginBottom: '50px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '40px',
                    alignItems: 'center',
                    boxSizing: 'border-box',
                }}>
                    <div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 900, margin: '0 0 12px 0' }}>Join the Recruitment Ecosystem</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, margin: '0 0 20px 0', maxWidth: '480px' }}>
                            We do not host static corporate listings. Our application sequences, verification tracks, and staff onboarding sequences are fully handled through our secure recruitment layout on Discord.
                        </p>
                        <a
                            href="https://dsc.gg/brainlyhq"
                            target="_blank"
                            rel="noreferrer"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                backgroundColor: '#5865F2',
                                color: '#FFFFFF',
                                textDecoration: 'none',
                                fontWeight: 700,
                                fontSize: '0.9rem',
                                padding: '12px 26px',
                                borderRadius: '24px',
                                transition: 'all 0.2s ease',
                            }}
                        >
                            <svg style={{ width: '16px', height: '16px', fill: 'currentColor' }} viewBox="0 0 127.14 96.36">
                                <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a77.7,77.7,0,0,0,6.63-10.85,68.43,68.43,0,0,1-10.4-5c.89-.65,1.76-1.34,2.58-2.06a75.22,75.22,0,0,0,72.57,0c.82.72,1.69,1.41,2.58,2.06a68.43,68.43,0,0,1-10.4,5,77.7,77.7,0,0,0,6.63,10.85,105.73,105.73,0,0,0,31-18.83C129.87,48.12,123.1,25.25,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.07,46,96.07,53,91,65.69,84.69,65.69Z"/>
                            </svg>
                            <span>Apply via Discord</span>
                        </a>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-brainly-green)', marginTop: '6px', flexShrink: 0 }} />
                            <div>
                                <h4 style={{ fontSize: '0.95rem', fontWeight: 800, margin: '0 0 4px 0' }}>01. Secure Verification Gate</h4>
                                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>Open an operational ticket via Discord to initialize your credentials.</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-brainly-green)', marginTop: '6px', flexShrink: 0 }} />
                            <div>
                                <h4 style={{ fontSize: '0.95rem', fontWeight: 800, margin: '0 0 4px 0' }}>02. Interactive Track Choice</h4>
                                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>Select your deployment sector and submit your experience profiles.</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-brainly-green)', marginTop: '6px', flexShrink: 0 }} />
                            <div>
                                <h4 style={{ fontSize: '0.95rem', fontWeight: 800, margin: '0 0 4px 0' }}>03. Automated Onboarding</h4>
                                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>Get instant role allocations and map out active team workflow matrices.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* SEKCJA OTWARTYCH REKRUTACJI */}
                <div style={{ textAlign: 'center', marginTop: '60px', marginBottom: '25px' }}>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: 900 }}>Open Vacancies</h2>
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>Explore our currently active recruitment slots updated in real-time.</p>
                </div>

                {/* PASEK WYSZUKIWANIA */}
                <div style={{
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    padding: '12px 20px',
                    marginBottom: '30px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                    flexWrap: 'wrap',
                }}>
                    <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
                        <input
                            type="text"
                            placeholder="Filter vacancies by title, section, or keywords..."
                            value={searchQuery}
                            onChange={handleSearch}
                            style={{
                                width: '100%',
                                padding: '10px 14px 10px 14px',
                                backgroundColor: 'var(--bg-primary)',
                                border: '1px solid var(--border-color)',
                                borderRadius: '10px',
                                color: 'var(--text-primary)',
                                fontFamily: 'inherit',
                                fontSize: '0.9rem',
                                outline: 'none',
                                boxSizing: 'border-box',
                            }}
                        />
                    </div>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        backgroundColor: 'var(--bg-primary)',
                        border: '1px solid var(--border-color)',
                        padding: '6px 12px',
                        borderRadius: '8px',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: 'var(--text-secondary)',
                    }}>
                        <span>Open positions:</span>
                        <span style={{ color: 'var(--color-brainly-green)', fontSize: '0.88rem', fontWeight: 900 }}>
                            {filteredVacancies.length}
                        </span>
                    </div>
                </div>

                {/* LISTA OFERT */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '60px' }}>
                    {loading && (
                        <div style={{
                            textAlign: 'center',
                            padding: '40px',
                            backgroundColor: 'var(--bg-secondary)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '16px',
                            color: 'var(--text-secondary)',
                        }}>
                            Loading vacancies from ecosystem spreadsheet...
                        </div>
                    )}

                    {error && (
                        <div style={{
                            textAlign: 'center',
                            padding: '40px',
                            backgroundColor: 'var(--bg-secondary)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '16px',
                            color: 'var(--text-secondary)',
                        }}>
                            {error}
                        </div>
                    )}

                    {!loading && !error && filteredVacancies.length === 0 && (
                        <div style={{
                            textAlign: 'center',
                            padding: '40px',
                            backgroundColor: 'var(--bg-secondary)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '16px',
                            color: 'var(--text-secondary)',
                        }}>
                            No matching vacancies found.
                        </div>
                    )}

                    {!loading && !error && filteredVacancies.map((job) => (
                        <div
                            key={job.id}
                            style={{
                                backgroundColor: 'var(--bg-secondary)',
                                border: '1px solid var(--border-color)',
                                borderRadius: '16px',
                                padding: '24px 28px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '16px',
                                transition: 'all 0.25s ease',
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--color-brainly-green)', margin: '0 0 8px 0' }}>
                                        {job.title}
                                    </h3>
                                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                        {job.workType && (
                                            <span style={{
                                                fontSize: '0.78rem',
                                                fontWeight: 700,
                                                padding: '4px 12px',
                                                borderRadius: '20px',
                                                backgroundColor: 'var(--bg-primary)',
                                                border: '1px solid var(--border-color)',
                                                color: 'var(--text-secondary)',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.5px',
                                            }}>
                                                {job.workType}
                                            </span>
                                        )}
                                        {job.place && (
                                            <span style={{
                                                fontSize: '0.78rem',
                                                fontWeight: 700,
                                                padding: '4px 12px',
                                                borderRadius: '20px',
                                                backgroundColor: 'var(--bg-primary)',
                                                border: '1px solid rgba(61, 168, 10, 0.3)',
                                                color: 'var(--color-brainly-green)',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.5px',
                                            }}>
                                                {job.place}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                                    <button
                                        onClick={() => toggleDetails(job.id)}
                                        style={{
                                            background: 'transparent',
                                            border: '1px solid var(--border-color)',
                                            color: 'var(--text-primary)',
                                            fontFamily: 'inherit',
                                            fontWeight: 700,
                                            fontSize: '0.82rem',
                                            padding: '9px 16px',
                                            borderRadius: '20px',
                                            cursor: 'pointer',
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '6px',
                                        }}
                                    >
                                        <span>{openDetails[job.id] ? 'Hide Details' : 'View Details'}</span>
                                        <svg style={{
                                            width: '12px',
                                            height: '12px',
                                            fill: 'currentColor',
                                            transform: openDetails[job.id] ? 'rotate(180deg)' : 'none',
                                            transition: 'transform 0.3s ease',
                                        }} viewBox="0 0 24 24">
                                            <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z"/>
                                        </svg>
                                    </button>

                                    <a
                                        href="https://dsc.gg/brainlyhq"
                                        target="_blank"
                                        rel="noreferrer"
                                        style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            backgroundColor: '#5865F2',
                                            color: '#FFFFFF',
                                            textDecoration: 'none',
                                            fontWeight: 700,
                                            fontSize: '0.82rem',
                                            padding: '9px 18px',
                                            borderRadius: '20px',
                                            whiteSpace: 'nowrap',
                                        }}
                                    >
                                        <svg style={{ width: '14px', height: '14px', fill: 'currentColor' }} viewBox="0 0 127.14 96.36">
                                            <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a77.7,77.7,0,0,0,6.63-10.85,68.43,68.43,0,0,1-10.4-5c.89-.65,1.76-1.34,2.58-2.06a75.22,75.22,0,0,0,72.57,0c.82.72,1.69,1.41,2.58,2.06a68.43,68.43,0,0,1-10.4,5,77.7,77.7,0,0,0,6.63,10.85,105.73,105.73,0,0,0,31-18.83C129.87,48.12,123.1,25.25,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.07,46,96.07,53,91,65.69,84.69,65.69Z"/>
                                        </svg>
                                        <span>Apply via Discord</span>
                                    </a>
                                </div>
                            </div>

                            {job.generalInfo && (
                                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                                    {job.generalInfo}
                                </p>
                            )}

                            {openDetails[job.id] && (
                                <div style={{
                                    borderTop: '1px solid var(--border-color)',
                                    paddingTop: '20px',
                                    marginTop: '4px',
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                                    gap: '24px',
                                }}>
                                    <div>
                                        <h5 style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 10px 0' }}>Requirements</h5>
                                        {renderFormattedText(job.requirements)}
                                    </div>
                                    <div>
                                        <h5 style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 10px 0' }}>Good to Have</h5>
                                        {renderFormattedText(job.goodToHave)}
                                    </div>
                                    <div>
                                        <h5 style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 10px 0' }}>Benefits</h5>
                                        {renderFormattedText(job.benefits)}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
