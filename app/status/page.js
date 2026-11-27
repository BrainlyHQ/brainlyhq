'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function StatusPage() {
    const [seconds, setSeconds] = useState(5);
    const targetUrl = "https://stats.uptimerobot.com/c3s43Jfv8U";

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds((prev) => {
                if (prev <= 1) {
                    clearInterval(interval);
                    window.location.href = targetUrl;
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{
            minHeight: '70vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 20px',
        }}>
            <div style={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: '20px',
                padding: '40px',
                maxWidth: '480px',
                width: '100%',
                textAlign: 'center',
                boxShadow: 'var(--shadow-liquid)',
                boxSizing: 'border-box',
            }}>
                <div style={{
                    width: '64px',
                    height: '64px',
                    background: 'rgba(61, 168, 10, 0.1)',
                    border: '1px solid var(--color-brainly-green)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 24px auto',
                    color: 'var(--color-brainly-green)',
                }}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                </div>

                <h1 style={{ fontSize: '1.5rem', fontWeight: 900, margin: '0 0 12px 0', color: 'var(--text-primary)' }}>
                    External Status Page
                </h1>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: '0 0 28px 0' }}>
                    You are being redirected to our official status monitor hosted on UptimeRobot in <strong style={{ color: 'var(--color-brainly-green)' }}>{seconds}</strong> seconds.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <a
                        href={targetUrl}
                        style={{
                            backgroundColor: 'var(--color-brainly-green)',
                            color: '#000000',
                            textDecoration: 'none',
                            padding: '14px 24px',
                            borderRadius: '12px',
                            fontWeight: 900,
                            fontSize: '0.95rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            transition: 'all 0.2s ease',
                        }}
                    >
                        <span>Go to Status Page Now</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </a>
                    <Link
                        href="/"
                        style={{
                            background: 'transparent',
                            color: 'var(--text-secondary)',
                            textDecoration: 'none',
                            padding: '10px 18px',
                            borderRadius: '10px',
                            fontWeight: 700,
                            fontSize: '0.88rem',
                            transition: 'color 0.2s ease',
                        }}
                    >
                        Return to BrainlyHQ Hub
                    </Link>
                </div>
            </div>
        </div>
    );
}
