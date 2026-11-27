'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function MaintenancePage() {
    const isMaintenanceActive = false; // System status flag

    const historyItems = [
        {
            service: 'Brainly Core Bot Gateway',
            date: '2026-10-15 14:00 - 15:30 UTC',
            details: 'Scheduled cloud database migration and API gateway failover upgrade. All systems restored with 100% data integrity.',
        },
        {
            service: 'Discord Verification System',
            date: '2026-09-02 08:20 - 09:00 UTC',
            details: 'Brief routine security patching of staff OAuth2 token validators. No disruption to public user roles.',
        },
        {
            service: 'Brainly Speech NLP Pipeline',
            date: '2026-08-11 19:00 - 20:15 UTC',
            details: 'Model weights reload and multi-dialect vocabulary caching optimizations.',
        },
    ];

    return (
        <main className="content-section" style={{ marginTop: '50px' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 className="content-title">System Status & Maintenance</h1>
                <p className="content-lead" style={{ maxWidth: '750px', margin: '12px auto 0 auto' }}>
                    Live operational heartbeat, scheduled infrastructure upgrades, and historical maintenance logs across all BrainlyHQ clusters.
                </p>
            </div>

            {/* Current Status Hero Banner */}
            <div style={{
                borderRadius: '16px',
                padding: '28px 32px',
                marginBottom: '40px',
                boxShadow: 'var(--shadow-subtle)',
                backgroundColor: isMaintenanceActive ? 'rgba(239, 68, 68, 0.1)' : 'rgba(61, 168, 10, 0.1)',
                border: isMaintenanceActive ? '2px solid #ef4444' : '2px solid var(--color-brainly-green)',
                color: 'var(--text-primary)',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginBottom: '12px', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.4rem', fontWeight: 900 }}>
                        <span style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            display: 'inline-block',
                            backgroundColor: isMaintenanceActive ? '#ef4444' : 'var(--color-brainly-green)',
                            boxShadow: isMaintenanceActive ? '0 0 10px #ef4444' : '0 0 10px var(--color-brainly-green)',
                        }} />
                        <span>{isMaintenanceActive ? 'System Maintenance Underway' : 'All Systems Fully Operational'}</span>
                    </div>

                    <a
                        href="https://stats.uptimerobot.com/c3s43Jfv8U"
                        target="_blank"
                        rel="noreferrer"
                        style={{
                            fontSize: '0.82rem',
                            fontWeight: 700,
                            color: 'var(--color-brainly-green)',
                            textDecoration: 'none',
                        }}
                    >
                        View Uptime Robot &rarr;
                    </a>
                </div>

                <p style={{ fontSize: '0.95rem', lineHeight: 1.6, margin: 0, color: 'var(--text-secondary)' }}>
                    {isMaintenanceActive 
                        ? 'We are executing essential maintenance on select ecosystem pipelines. Certain services may temporarily be in read-only mode.'
                        : 'Every primary cluster — Discord core services, verification gates, Brainly Speech, and web applications — is operating at nominal latency.'
                    }
                </p>
            </div>

            {/* Historical Maintenance Section */}
            <div style={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: '20px',
                padding: '32px',
                boxShadow: 'var(--shadow-subtle)',
            }}>
                <h2 style={{
                    fontSize: '1.1rem',
                    fontWeight: 900,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    color: 'var(--text-primary)',
                    marginTop: 0,
                    marginBottom: '24px',
                    borderBottom: '1px solid var(--border-color)',
                    paddingBottom: '12px',
                }}>
                    Recent Maintenance & Service Logs
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {historyItems.map((item, idx) => (
                        <div
                            key={idx}
                            style={{
                                backgroundColor: 'var(--bg-primary)',
                                border: '1px solid var(--border-color)',
                                borderRadius: '12px',
                                padding: '18px 20px',
                                textAlign: 'left',
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
                                <span style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--color-brainly-green)' }}>
                                    {item.service}
                                </span>
                                <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                    {item.date}
                                </span>
                            </div>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
                                {item.details}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
