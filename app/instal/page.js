'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function InstallPage() {
    const [activeTab, setActiveTab] = useState('android');

    const platforms = {
        android: {
            title: 'Android (Google Chrome / Brave)',
            steps: [
                'Open Google Chrome or Brave on your Android smartphone.',
                'Tap the three dots menu icon in the top right corner.',
                'Select "Install app" or "Add to Home screen" from the menu.',
                'Confirm the installation prompt to complete setup.',
            ],
            bonus: '+150 BrainlyCoins bonus awarded on first launch.',
        },
        ios: {
            title: 'iOS (Apple Safari)',
            steps: [
                'Open this website using Apple Safari on your iPhone or iPad.',
                'Tap the Share button (square icon with an upward arrow) in the toolbar.',
                'Scroll down and tap "Add to Home Screen".',
                'Tap "Add" in the top-right corner to place BrainlyHQ on your screen.',
            ],
            bonus: 'Native iOS web app integration with zero performance overhead.',
        },
        pc: {
            title: 'Desktop (Chrome / Edge / Brave)',
            steps: [
                'Look at the right side of your browser address bar.',
                'Click the "Install app" computer icon next to the bookmark star.',
                'Click "Install" in the modal prompt.',
                'BrainlyHQ will now launch in its own dedicated, clean window.',
            ],
            bonus: 'Instant desktop shortcuts and dedicated taskbar pinning.',
        },
    };

    return (
        <main className="content-section" style={{ marginTop: '50px' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 className="content-title">Get the BrainlyHQ App</h1>
                <p className="content-lead" style={{ maxWidth: '750px', margin: '12px auto 0 auto' }}>
                    Install our Progressive Web App (PWA) directly to your home screen or desktop. No app store download required.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '32px',
                alignItems: 'stretch',
                marginBottom: '50px',
            }}>
                {/* Left Column: Interactive tabs & steps */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {/* Tabs */}
                    <div style={{
                        display: 'flex',
                        gap: '10px',
                        backgroundColor: 'var(--bg-secondary)',
                        padding: '6px',
                        borderRadius: '14px',
                        border: '1px solid var(--border-color)',
                    }}>
                        <button
                            onClick={() => setActiveTab('android')}
                            style={{
                                flex: 1,
                                padding: '12px 14px',
                                border: 'none',
                                backgroundColor: activeTab === 'android' ? 'var(--color-brainly-green)' : 'transparent',
                                color: activeTab === 'android' ? '#000000' : 'var(--text-secondary)',
                                fontWeight: 800,
                                fontSize: '0.9rem',
                                borderRadius: '10px',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                            }}
                        >
                            Android
                        </button>
                        <button
                            onClick={() => setActiveTab('ios')}
                            style={{
                                flex: 1,
                                padding: '12px 14px',
                                border: 'none',
                                backgroundColor: activeTab === 'ios' ? 'var(--color-brainly-green)' : 'transparent',
                                color: activeTab === 'ios' ? '#000000' : 'var(--text-secondary)',
                                fontWeight: 800,
                                fontSize: '0.9rem',
                                borderRadius: '10px',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                            }}
                        >
                            iOS Safari
                        </button>
                        <button
                            onClick={() => setActiveTab('pc')}
                            style={{
                                flex: 1,
                                padding: '12px 14px',
                                border: 'none',
                                backgroundColor: activeTab === 'pc' ? 'var(--color-brainly-green)' : 'transparent',
                                color: activeTab === 'pc' ? '#000000' : 'var(--text-secondary)',
                                fontWeight: 800,
                                fontSize: '0.9rem',
                                borderRadius: '10px',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                            }}
                        >
                            Desktop
                        </button>
                    </div>

                    {/* Instruction Card */}
                    <div style={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '2px solid var(--color-brainly-green)',
                        borderRadius: '20px',
                        padding: '28px 32px',
                        boxShadow: 'var(--shadow-subtle)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        minHeight: '340px',
                    }}>
                        <div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '20px', color: 'var(--text-primary)' }}>
                                {platforms[activeTab].title}
                            </h3>

                            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                {platforms[activeTab].steps.map((step, idx) => (
                                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                                        <span style={{
                                            backgroundColor: 'var(--color-brainly-green)',
                                            color: '#000000',
                                            fontWeight: 900,
                                            fontSize: '0.85rem',
                                            width: '26px',
                                            height: '26px',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0,
                                            marginTop: '2px',
                                        }}>
                                            {idx + 1}
                                        </span>
                                        <span>{step}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div style={{
                            backgroundColor: 'rgba(61, 168, 10, 0.08)',
                            border: '1px solid rgba(61, 168, 10, 0.3)',
                            borderRadius: '12px',
                            padding: '12px 18px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            fontSize: '0.85rem',
                            fontWeight: 700,
                            color: 'var(--color-brainly-green)',
                        }}>
                            <span>&#9733;</span>
                            <span>{platforms[activeTab].bonus}</span>
                        </div>
                    </div>
                </div>

                {/* Right Column: App Preview Mockup */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    <div style={{
                        width: '100%',
                        maxWidth: '280px',
                        height: '480px',
                        backgroundColor: '#0d1117',
                        border: '8px solid #1a202c',
                        borderRadius: '40px',
                        boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4), 0 0 20px rgba(61, 168, 10, 0.12)',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        position: 'relative',
                        boxSizing: 'border-box',
                    }}>
                        <div style={{
                            width: '90px',
                            height: '14px',
                            backgroundColor: '#1a202c',
                            position: 'absolute',
                            top: 0,
                            left: '50%',
                            transform: 'translateX(-50%)',
                            borderBottomLeftRadius: '10px',
                            borderBottomRightRadius: '10px',
                            zIndex: 2,
                        }} />
                        <img
                            src="/assets/speechphone.png"
                            alt="Brainly App Phone Mockup"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>
                </div>
            </div>
        </main>
    );
}
