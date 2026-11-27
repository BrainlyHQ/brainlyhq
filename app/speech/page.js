'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function SpeechPage() {
    const [openFaq, setOpenFaq] = useState(null);

    const toggleFaq = (index) => {
        setOpenFaq(prev => prev === index ? null : index);
    };

    const faqs = [
        {
            q: "How does Brainly Speech handle translation accuracy?",
            a: "Brainly Speech is powered by the Brainly Synapse 1.0 AI engine, tuned specifically for moderation, community slang, academic queries, and multi-dialect translation without dropping nuance."
        },
        {
            q: "Is Brainly Speech available for Discord as well?",
            a: "Brainly Speech was architected for Slack environments for internal operations, while our Discord bot utilities are integrated into Brainly Core."
        },
        {
            q: "Who has access to Brainly Speech?",
            a: "Brainly Speech is restricted to active verified community staff and regional managers across India, Indonesia, Türkiye, and global chapters."
        }
    ];

    return (
        <main className="content-section" style={{ marginTop: '50px' }}>
            {/* HERO */}
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
                    <img
                        src="/assets/Brainly Speech.png"
                        alt="Brainly Speech"
                        style={{ height: '90px', width: 'auto', objectFit: 'contain' }}
                    />
                </div>
                <h1 className="content-title" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>
                    Native Translation for Slack Workspaces
                </h1>
                <p className="content-lead" style={{ maxWidth: '780px', margin: '0 auto 30px auto' }}>
                    Eliminate language barriers across distributed moderation cells. Translate messages, generate thread summaries, and coordinate global actions in real time.
                </p>

                <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a
                        href="https://dsc.gg/brainlyhq"
                        target="_blank"
                        rel="noreferrer"
                        className="get-started-btn"
                        style={{ padding: '12px 28px', fontSize: '0.9rem' }}
                    >
                        <span>Join Community Discord</span>
                    </a>
                    <Link
                        href="/products"
                        style={{
                            padding: '12px 24px',
                            borderRadius: 'var(--liquid-radius-pill)',
                            border: '1px solid var(--border-color)',
                            backgroundColor: 'var(--bg-secondary)',
                            color: 'var(--text-primary)',
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            textDecoration: 'none',
                        }}
                    >
                        All Products
                    </Link>
                </div>
            </div>

            {/* PREVIEW CONTAINER */}
            <div style={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: '20px',
                padding: '32px',
                maxWidth: '820px',
                margin: '0 auto 60px auto',
                boxShadow: 'var(--shadow-liquid)',
            }}>
                <div style={{
                    backgroundColor: 'var(--bg-primary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '20px',
                    display: 'flex',
                    gap: '16px',
                    alignItems: 'flex-start',
                }}>
                    <img
                        src="/assets/Brainly Speech.png"
                        alt="App Avatar"
                        style={{ width: '42px', height: '42px', borderRadius: '8px', objectFit: 'cover' }}
                    />
                    <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                            <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>Brainly Speech</strong>
                            <span style={{
                                backgroundColor: 'var(--bg-secondary)',
                                border: '1px solid var(--border-color)',
                                color: 'var(--color-brainly-green)',
                                padding: '1px 6px',
                                borderRadius: '4px',
                                fontSize: '0.68rem',
                                fontWeight: 800,
                            }}>
                                APP
                            </span>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>12:45 PM</span>
                        </div>
                        <p style={{ fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: 1.5, margin: '0 0 14px 0' }}>
                            [ID &rarr; EN] Translated message from Indonesian regional hub: &ldquo;Mohon periksa laporan spam di kanal matematika.&rdquo; &rarr; <em>&ldquo;Please check the spam reports in the mathematics channel.&rdquo;</em>
                        </p>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            <span style={{ fontSize: '0.78rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '5px 12px', borderRadius: '6px', fontWeight: 600 }}>
                                Copy Translated Text
                            </span>
                            <span style={{ fontSize: '0.78rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '5px 12px', borderRadius: '6px', fontWeight: 600 }}>
                                View Thread Context
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* FEATURES GRID */}
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h2 style={{ fontSize: '1.8rem', fontWeight: 900 }}>Key Capabilities</h2>
            </div>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '24px',
                marginBottom: '60px',
            }}>
                <div style={{
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    padding: '28px',
                }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '10px' }}>Instant Translation</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.5, margin: 0 }}>
                        Trigger instant translation of foreign language messages across dozens of regional dialects with zero latency.
                    </p>
                </div>

                <div style={{
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    padding: '28px',
                }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '10px' }}>Thread Summaries</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.5, margin: 0 }}>
                        Get automated multi-message thread syntheses so international supervisors can digest long incidents in seconds.
                    </p>
                </div>

                <div style={{
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    padding: '28px',
                }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '10px' }}>Synapse AI Engine</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.5, margin: 0 }}>
                        Powered by custom-tuned contextual models ensuring moderation terminology and platform lingo remain intact.
                    </p>
                </div>
            </div>

            {/* FAQ */}
            <div style={{ maxWidth: '800px', margin: '0 auto 60px auto' }}>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 900, textAlign: 'center', marginBottom: '24px' }}>Frequently Asked Questions</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {faqs.map((faq, idx) => (
                        <div
                            key={idx}
                            style={{
                                backgroundColor: 'var(--bg-secondary)',
                                border: '1px solid var(--border-color)',
                                borderRadius: '12px',
                                overflow: 'hidden',
                            }}
                        >
                            <button
                                onClick={() => toggleFaq(idx)}
                                style={{
                                    width: '100%',
                                    padding: '18px 22px',
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--text-primary)',
                                    fontSize: '1rem',
                                    fontWeight: 700,
                                    textAlign: 'left',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    cursor: 'pointer',
                                }}
                            >
                                <span>{faq.q}</span>
                                <span>{openFaq === idx ? '−' : '+'}</span>
                            </button>
                            {openFaq === idx && (
                                <div style={{ padding: '0 22px 18px 22px', color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                                    {faq.a}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
