'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ProductsPage() {
    const [filter, setFilter] = useState('all');

    const products = [
        {
            id: 'brainly-core',
            status: 'active',
            statusLabel: 'Active',
            isRestricted: false,
            title: 'Brainly Core',
            desc: 'Our flagship administration utility. Engineered to secure operations, manage automated moderation logs, and maintain user safety parameters across public community networks.',
            img: '/assets/Brainly Core.png',
            actionType: 'link',
            actionUrl: 'https://dsc.gg/brainlyhq',
            actionText: 'Join Discord to check',
        },
        {
            id: 'brainly-speech',
            status: 'active',
            statusLabel: 'Active • Moderators Only',
            isRestricted: true,
            title: 'Brainly Speech',
            desc: 'An internal translation application for Slack powered by the Brainly Synapse 1.0 AI model. Designed for instant multilingual text conversion to streamline communication across international moderation teams.',
            img: '/assets/Brainly Speech.png',
            actionType: 'disabled',
            actionText: 'Exclusive Moderator Access',
        },
        {
            id: 'partnership',
            status: 'active',
            statusLabel: 'Active',
            isRestricted: false,
            title: 'Partnership Program',
            desc: 'The official community-driven network portal. Connecting verified structures and managers under a shared ecosystem to execute joint campaigns and exchange resources.',
            img: '/assets/Partnership Programme.png',
            actionType: 'link',
            actionUrl: 'https://partnershiphq.vercel.app/',
            actionText: 'Launch External Site',
        },
        {
            id: 'scavengers',
            status: 'active',
            statusLabel: 'Active',
            isRestricted: false,
            title: 'Science Scavengers',
            desc: 'An interactive, gamified community economy. Hunt for rare scientific elements, trade collectibles, smelt items, and unlock specialized profile roles through custom algorithm drop-rates.',
            img: '/assets/Science Scavengers.png',
            actionType: 'link',
            actionUrl: 'https://dsc.gg/brainlyhq',
            actionText: 'Join Discord to check',
        },
        {
            id: 'brainly-hub',
            status: 'dev',
            statusLabel: 'In Development',
            isRestricted: false,
            title: 'Brainly Hub',
            desc: 'An advanced academic discovery framework. Allows users to query educational databases directly by keyword, filter results by difficulty curves, and locate verified answers instantly.',
            img: '/assets/Brainly Hub.png',
            actionType: 'disabled',
            actionText: 'Development in Progress',
        },
        {
            id: 'brainly-synapse',
            status: 'dev',
            statusLabel: 'In Development',
            isRestricted: false,
            title: 'Brainly Synapse',
            desc: 'Our proprietary artificial intelligence engine. Specialized in natural language processing, contextual text translation, and automated data processing to power intelligent tools across the BrainlyHQ ecosystem.',
            img: '/assets/Brainly Synapse.png',
            actionType: 'disabled',
            actionText: 'Development in Progress',
        },
        {
            id: 'brainly-lab',
            status: 'dev',
            statusLabel: 'In Development',
            isRestricted: false,
            title: 'Brainly Lab',
            desc: 'The official entertainment and experimental research sandbox. A dedicated platform featuring interactive community minigames, prototype features, and game-design showcases.',
            img: '/assets/Brainly Lab.png',
            actionType: 'disabled',
            actionText: 'Development in Progress',
        },
    ];

    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.status === filter);

    return (
        <main className="content-section" style={{ marginTop: '50px' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 className="content-title">Our Products</h1>
                <p className="content-lead" style={{ maxWidth: '750px', margin: '12px auto 0 auto' }}>
                    Explore innovative solutions, integration extensions, and interactive experiences engineered by our teams.
                </p>
            </div>

            {/* Kontener filtrów */}
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '12px',
                marginBottom: '40px',
                flexWrap: 'wrap'
            }}>
                <button
                    onClick={() => setFilter('all')}
                    style={{
                        backgroundColor: filter === 'all' ? 'rgba(61, 168, 10, 0.12)' : 'var(--bg-secondary)',
                        borderColor: filter === 'all' ? 'var(--color-brainly-green)' : 'var(--border-color)',
                        color: filter === 'all' ? 'var(--color-brainly-green)' : 'var(--text-secondary)',
                        border: '1px solid',
                        padding: '10px 22px',
                        borderRadius: '30px',
                        fontSize: '0.88rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                    }}
                >
                    All Products
                </button>
                <button
                    onClick={() => setFilter('active')}
                    style={{
                        backgroundColor: filter === 'active' ? 'rgba(61, 168, 10, 0.12)' : 'var(--bg-secondary)',
                        borderColor: filter === 'active' ? 'var(--color-brainly-green)' : 'var(--border-color)',
                        color: filter === 'active' ? 'var(--color-brainly-green)' : 'var(--text-secondary)',
                        border: '1px solid',
                        padding: '10px 22px',
                        borderRadius: '30px',
                        fontSize: '0.88rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                    }}
                >
                    Active
                </button>
                <button
                    onClick={() => setFilter('dev')}
                    style={{
                        backgroundColor: filter === 'dev' ? 'rgba(61, 168, 10, 0.12)' : 'var(--bg-secondary)',
                        borderColor: filter === 'dev' ? 'var(--color-brainly-green)' : 'var(--border-color)',
                        color: filter === 'dev' ? 'var(--color-brainly-green)' : 'var(--text-secondary)',
                        border: '1px solid',
                        padding: '10px 22px',
                        borderRadius: '30px',
                        fontSize: '0.88rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                    }}
                >
                    In Development
                </button>
            </div>

            {/* Siatka produktów */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '30px',
                marginBottom: '50px',
            }}>
                {filteredProducts.map((p) => {
                    const isDev = p.status === 'dev';
                    return (
                        <div
                            key={p.id}
                            style={{
                                backgroundColor: 'var(--bg-secondary)',
                                border: '1px solid var(--border-color)',
                                borderRadius: '20px',
                                padding: '32px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                boxSizing: 'border-box',
                                transition: 'transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
                                minHeight: '440px',
                                opacity: isDev ? 0.9 : 1,
                            }}
                        >
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                                <div style={{
                                    width: '100%',
                                    height: '180px',
                                    borderRadius: '12px',
                                    backgroundColor: 'var(--bg-primary)',
                                    backgroundImage: 'linear-gradient(var(--border-color) 1px, transparent 1px), linear-gradient(90deg, var(--border-color) 1px, transparent 1px)',
                                    backgroundSize: '20px 20px',
                                    backgroundPosition: 'center',
                                    border: '1px solid var(--border-color)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    overflow: 'hidden',
                                    padding: '16px',
                                    boxSizing: 'border-box',
                                    position: 'relative',
                                }}>
                                    <img
                                        src={p.img}
                                        alt={p.title}
                                        style={{
                                            maxWidth: '85%',
                                            maxHeight: '85%',
                                            objectFit: 'contain',
                                            zIndex: 1,
                                            transition: 'transform 0.3s ease',
                                        }}
                                    />
                                </div>

                                <span style={{
                                    alignSelf: 'flex-start',
                                    fontSize: '0.75rem',
                                    fontWeight: 800,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.5px',
                                    padding: '4px 10px',
                                    borderRadius: '6px',
                                    backgroundColor: isDev ? 'rgba(0, 0, 0, 0.05)' : 'rgba(61, 168, 10, 0.12)',
                                    color: isDev ? 'var(--text-secondary)' : 'var(--color-brainly-green)',
                                    border: p.isRestricted ? '1px solid rgba(61, 168, 10, 0.3)' : '1px solid var(--border-color)',
                                }}>
                                    {p.statusLabel}
                                </span>

                                <h3 style={{
                                    fontSize: '1.4rem',
                                    fontWeight: 900,
                                    color: 'var(--text-primary)',
                                    margin: 0,
                                    letterSpacing: '-0.5px',
                                }}>
                                    {p.title}
                                </h3>

                                <p style={{
                                    color: 'var(--text-secondary)',
                                    fontSize: '0.95rem',
                                    lineHeight: 1.6,
                                    margin: 0,
                                }}>
                                    {p.desc}
                                </p>
                            </div>

                            {p.actionType === 'link' ? (
                                <a
                                    href={p.actionUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    style={{
                                        marginTop: '24px',
                                        width: '100%',
                                        backgroundColor: 'var(--bg-primary)',
                                        border: '1px solid var(--border-color)',
                                        color: 'var(--text-primary)',
                                        padding: '14px',
                                        borderRadius: '12px',
                                        fontWeight: 700,
                                        fontSize: '0.9rem',
                                        cursor: 'pointer',
                                        textAlign: 'center',
                                        textDecoration: 'none',
                                        display: 'inline-block',
                                        boxSizing: 'border-box',
                                        transition: 'all 0.2s ease',
                                    }}
                                >
                                    {p.actionText}
                                </a>
                            ) : (
                                <button
                                    disabled
                                    style={{
                                        marginTop: '24px',
                                        width: '100%',
                                        backgroundColor: 'var(--bg-primary)',
                                        border: '1px solid var(--border-color)',
                                        color: 'var(--text-secondary)',
                                        padding: '14px',
                                        borderRadius: '12px',
                                        fontWeight: 700,
                                        fontSize: '0.9rem',
                                        cursor: 'not-allowed',
                                        textAlign: 'center',
                                        opacity: 0.65,
                                        boxSizing: 'border-box',
                                    }}
                                >
                                    {p.actionText}
                                </button>
                            )}
                        </div>
                    );
                })}
            </div>
        </main>
    );
}
