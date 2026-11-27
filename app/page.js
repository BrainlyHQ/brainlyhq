'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function HomePage() {
    const reviewsTrackRef = useRef(null);

    useEffect(() => {
        const track = reviewsTrackRef.current;
        if (!track) return;

        let interval = null;

        const scrollNext = () => {
            const firstCard = track.querySelector('.review-card');
            if (!firstCard) return;

            const cardWidth = firstCard.offsetWidth + 20;
            const maxScrollLeft = track.scrollWidth - track.clientWidth;

            if (track.scrollLeft >= maxScrollLeft - 10) {
                track.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                track.scrollBy({ left: cardWidth, behavior: 'smooth' });
            }
        };

        const startScroll = () => {
            if (!interval) {
                interval = setInterval(scrollNext, 3500);
            }
        };

        const stopScroll = () => {
            clearInterval(interval);
            interval = null;
        };

        startScroll();

        track.addEventListener('mouseenter', stopScroll);
        track.addEventListener('mouseleave', startScroll);
        track.addEventListener('touchstart', stopScroll, { passive: true });
        track.addEventListener('touchend', startScroll, { passive: true });

        return () => {
            stopScroll();
            track.removeEventListener('mouseenter', stopScroll);
            track.removeEventListener('mouseleave', startScroll);
            track.removeEventListener('touchstart', stopScroll);
            track.removeEventListener('touchend', startScroll);
        };
    }, []);

    const marqueeIcons = [
        { src: '/assets/brainlysynapse.png', alt: 'Brainly Synapse', title: 'Brainly Synapse' },
        { src: '/assets/brainlyfriends.png', alt: 'Brainly Friends', title: 'Partnership Program' },
        { src: '/assets/brainlyhub.png', alt: 'Brainly Hub', title: 'Brainly Hub' },
        { src: '/assets/brainlyspeech.png', alt: 'Brainly Speech', title: 'Brainly Speech' },
        { src: '/assets/brainlyscavengers.png', alt: 'Brainly Scavengers', title: 'Science Scavengers' },
        { src: '/assets/brainlysupport.png', alt: 'Brainly Support', title: 'Brainly Support' },
        { src: '/assets/brainlylab.png', alt: 'Brainly Lab', title: 'Brainly Lab' },
        { src: '/assets/brainlysynapse.png', alt: 'Brainly Synapse', title: 'Brainly Synapse' },
        { src: '/assets/brainlyfriends.png', alt: 'Brainly Friends', title: 'Partnership Program' },
        { src: '/assets/brainlyhub.png', alt: 'Brainly Hub', title: 'Brainly Hub' },
        { src: '/assets/brainlyspeech.png', alt: 'Brainly Speech', title: 'Brainly Speech' },
        { src: '/assets/brainlyscavengers.png', alt: 'Brainly Scavengers', title: 'Science Scavengers' },
        { src: '/assets/brainlysupport.png', alt: 'Brainly Support', title: 'Brainly Support' },
        { src: '/assets/brainlylab.png', alt: 'Brainly Lab', title: 'Brainly Lab' },
    ];

    const reviews = [
        {
            name: 'Ateş',
            role: 'Assistant Community Manager',
            avatar: '/assets/avatars/ates.jpg',
            text: 'BrainlyHQ serves as an essential bridge between the Brainly platform and its community. Their dedicated team works tirelessly behind the scenes to support members, resolve issues, and continuously develop welcoming initiatives.',
        },
        {
            name: 'Mirza',
            role: 'Community Contributor',
            avatar: '/assets/avatars/mirza.jpg',
            text: 'Working with BrainlyHQ has been such a meaningful experience for me. What I appreciate the most is how supportive and open the team is — we can share ideas, ask for help, and work together even when we’re from different countries and communities.',
        },
        {
            name: 'Gallaxxiey',
            role: 'Community Member',
            avatar: '/assets/avatars/galaxx.jpeg',
            text: 'Working with you and the BrainlyHQ team has been a great and enjoyable experience for me. I’m grateful for the opportunity to contribute, meet amazing people, and learn through different projects and activities.',
        },
        {
            name: 'Gaurab',
            role: 'Community Member',
            avatar: '/assets/avatars/gaurab.jpg',
            text: 'Being involved with BrainlyHQ has been awesome experience. It never felt like boring work because the team makes everything so fun and exciting.',
        },
    ];

    return (
        <div>
            {/* HERO SECTION */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">
                        One ecosystem. Many ways to build.
                    </h1>
                    <p className="hero-lead">
                        We engineer advanced bots, cross-platform modules, and data synchronization arrays to secure, gamify, and expand modern learning spaces.
                    </p>
                </div>

                {/* PASEK PRODUKTÓW W STYLU GOOGLE */}
                <div className="google-products-bar">
                    <div className="marquee-track">
                        <div className="marquee-group">
                            {marqueeIcons.map((icon, idx) => (
                                <img key={`g1-${idx}`} src={icon.src} alt={icon.alt} title={icon.title} />
                            ))}
                        </div>
                        <div className="marquee-group" aria-hidden="true">
                            {marqueeIcons.map((icon, idx) => (
                                <img key={`g2-${idx}`} src={icon.src} alt={icon.alt} title={icon.title} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* GOOGLE ABOUT STYLE: 3 ARTICLES SECTION */}
            <section className="google-articles-section" id="ecosystem">
                <div className="articles-grid">
                    {/* Karta 1: Services */}
                    <Link href="/products" className="article-card">
                        <div className="article-image-box">
                            <img src="/assets/brainlyhub.png" alt="Ecosystem Services" style={{ objectFit: 'contain', padding: '30px' }} />
                        </div>
                        <div className="article-body">
                            <h3 className="article-title">
                                Explore our core tools and features across Brainly Core, Speech, and custom integrations
                            </h3>
                            <div className="article-footer">
                                <span className="article-footer-label">Explore Products</span>
                                <svg className="external-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                    <polyline points="15 3 21 3 21 9"></polyline>
                                    <line x1="10" y1="14" x2="21" y2="3"></line>
                                </svg>
                            </div>
                        </div>
                    </Link>

                    {/* Karta 2: Technology */}
                    <Link href="/speech" className="article-card">
                        <div className="article-image-box" style={{ backgroundColor: '#0f172a' }}>
                            <img src="/assets/brainlysynapse.png" alt="Advanced Technology" style={{ objectFit: 'contain', padding: '30px' }} />
                        </div>
                        <div className="article-body">
                            <h3 className="article-title">
                                Learn about our advanced moderation AI models and real-time synchronization arrays
                            </h3>
                            <div className="article-footer">
                                <span className="article-footer-label">Explore Speech AI</span>
                                <svg className="external-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                    <polyline points="15 3 21 3 21 9"></polyline>
                                    <line x1="10" y1="14" x2="21" y2="3"></line>
                                </svg>
                            </div>
                        </div>
                    </Link>

                    {/* Karta 3: Research */}
                    <Link href="/careers" className="article-card">
                        <div className="article-image-box">
                            <img src="/assets/astronaut_2.png" alt="Research & Solutions" />
                        </div>
                        <div className="article-body">
                            <h3 className="article-title">
                                See how we solve complex multi-guild engagement and verification challenges at scale
                            </h3>
                            <div className="article-footer">
                                <span className="article-footer-label">Explore Roles</span>
                                <svg className="external-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                    <polyline points="15 3 21 3 21 9"></polyline>
                                    <line x1="10" y1="14" x2="21" y2="3"></line>
                                </svg>
                            </div>
                        </div>
                    </Link>
                </div>
            </section>

            {/* CORE STATS SECTION */}
            <section className="stats-section" id="stats-section">
                <div className="stats-container">
                    <div className="stats-grid">
                        <div className="stat-item">
                            <div className="stat-value">50K<span className="stat-accent">+</span></div>
                            <div className="stat-label">Community Members</div>
                            <div className="stat-desc">Collaborating across global Discord and Slack learning spaces.</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-value">99.98<span className="stat-accent">%</span></div>
                            <div className="stat-label">Service Reliability</div>
                            <div className="stat-desc">High-availability architecture backed by distributed failover nodes.</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-value">1.2M<span className="stat-accent">+</span></div>
                            <div className="stat-label">Messages Processed</div>
                            <div className="stat-desc">Low-latency moderation pipelines and real-time AI translations.</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-value">8<span className="stat-accent">+</span></div>
                            <div className="stat-label">Integrated Modules</div>
                            <div className="stat-desc">Custom bots and automation toolkits powering our ecosystem.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* EXPOSITION SECTION (SPEECH) */}
            <section className="exposition-section">
                <div className="exposition-container">
                    <div className="exposition-media">
                        <img src="/assets/speechphone.png" alt="Brainly Speech App Interface" className="speech-phone-img" />
                    </div>
                    <div className="exposition-content">
                        <h2 className="exposition-headline">
                            We change good products into great products.
                        </h2>
                        <p className="exposition-description">
                            Brainly Speech revolutionizes cross-border community collaboration. Driven by the Brainly Synapse AI model, it converts complex multi-language conversations into real-time, context-aware translation streams directly inside Slack workspaces.
                        </p>
                    </div>
                </div>
                <div className="bottom-blue-glow"></div>
            </section>

            {/* REVIEWS & AMBASSADORS SECTION */}
            <section className="reviews-section">
                <div className="reviews-container">
                    <div className="reviews-header">
                        <h3 className="reviews-title">Trusted by creators &amp; ambassadors</h3>
                        <p className="reviews-subtitle">What our team and Community Ambassadors say about building inside BrainlyHQ.</p>
                    </div>

                    <div className="reviews-track" ref={reviewsTrackRef}>
                        {[...reviews, ...reviews].map((rev, idx) => (
                            <div key={`rev-${idx}`} className="review-card">
                                <div className="stars-row">★★★★★</div>
                                <p className="review-text">&ldquo;{rev.text}&rdquo;</p>
                                <div className="review-author">
                                    <div className="author-avatar">
                                        <img src={rev.avatar} alt={rev.name} />
                                    </div>
                                    <div className="author-info">
                                        <span className="author-name">{rev.name}</span>
                                        <span className="author-role">{rev.role}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* COMMUNITY CTA SECTION */}
            <section className="cta-section" id="cta-section">
                <div className="cta-container">
                    <h2 className="cta-title">Join the future of collaborative learning.</h2>
                    <p className="cta-lead">
                        Experience lightning-fast AI tools, real-time translations, and automated community protection built for next-generation learning communities.
                    </p>
                    <div className="cta-buttons">
                        <a href="https://dsc.gg/brainlyhq" target="_blank" rel="noreferrer" className="cta-btn-primary">
                            <span>Get Started</span>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                        </a>
                    </div>
                </div>
            </section>

            <style jsx>{`
                /* HERO */
                .hero-section {
                    position: relative;
                    min-height: calc(100vh - 70px);
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    text-align: center;
                    padding: 100px 20px 80px 20px;
                    background-color: #ffffff;
                    overflow: hidden;
                }
                .hero-content {
                    position: relative;
                    z-index: 3;
                    max-width: 960px;
                    margin: 0 auto;
                }
                .hero-title {
                    font-size: 5.5rem;
                    font-weight: 900;
                    line-height: 1.02;
                    letter-spacing: -3.5px;
                    margin-bottom: 24px;
                    color: #000000;
                }
                .hero-lead {
                    font-size: 1.35rem;
                    color: #475569;
                    line-height: 1.6;
                    max-width: 720px;
                    margin: 0 auto;
                    font-weight: 500;
                    letter-spacing: -0.3px;
                }
                .google-products-bar {
                    width: 100%;
                    max-width: 100vw;
                    background-color: #ffffff;
                    margin-top: 110px;
                    padding: 20px 0;
                    overflow: hidden;
                    display: flex;
                    align-items: center;
                    position: relative;
                    z-index: 10;
                }
                .google-products-bar::before,
                .google-products-bar::after {
                    content: "";
                    position: absolute;
                    top: 0;
                    width: 140px;
                    height: 100%;
                    z-index: 2;
                    pointer-events: none;
                }
                .google-products-bar::before {
                    left: 0;
                    background: linear-gradient(to right, #ffffff 20%, transparent);
                }
                .google-products-bar::after {
                    right: 0;
                    background: linear-gradient(to left, #ffffff 20%, transparent);
                }
                .marquee-track {
                    display: flex;
                    width: max-content;
                    animation: marquee-scroll 45s linear infinite;
                    will-change: transform;
                    user-select: none;
                }
                .marquee-group {
                    display: flex;
                    align-items: center;
                    gap: 60px;
                    padding-right: 60px;
                    flex-shrink: 0;
                    min-width: max-content;
                }
                .marquee-group img {
                    height: 48px;
                    width: auto;
                    object-fit: contain;
                    filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.04));
                    transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), filter 0.2s ease;
                    cursor: pointer;
                }
                .marquee-group img:hover {
                    transform: scale(1.15);
                    filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.12));
                }
                @keyframes marquee-scroll {
                    0% { transform: translate3d(0, 0, 0); }
                    100% { transform: translate3d(-50%, 0, 0); }
                }

                /* 3 ARTICLES */
                .google-articles-section {
                    padding: 90px 20px;
                    max-width: 1240px;
                    margin: 0 auto;
                }
                .articles-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 24px;
                }
                .article-card {
                    background: #ffffff;
                    border: 1px solid #e2e8f0;
                    border-radius: 20px;
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
                    text-decoration: none;
                    color: inherit;
                    cursor: pointer;
                }
                .article-card:hover {
                    box-shadow: 0 16px 32px rgba(15, 23, 42, 0.08);
                    transform: translateY(-3px);
                    border-color: #cbd5e1;
                }
                .article-image-box {
                    width: 100%;
                    height: 220px;
                    background-color: #f1f5f9;
                    overflow: hidden;
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .article-image-box img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.4s ease;
                }
                .article-card:hover .article-image-box img {
                    transform: scale(1.04);
                }
                .article-body {
                    padding: 24px 24px 20px 24px;
                    display: flex;
                    flex-direction: column;
                    flex-grow: 1;
                }
                .article-title {
                    font-size: 1.15rem;
                    font-weight: 800;
                    color: #0f172a;
                    line-height: 1.45;
                    margin-bottom: 24px;
                    letter-spacing: -0.3px;
                }
                .article-footer {
                    margin-top: auto;
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    padding: 6px 14px;
                    border-radius: 999px;
                    background-color: #f1f5f9;
                    color: #2563eb;
                    font-size: 0.78rem;
                    font-weight: 700;
                    letter-spacing: -0.2px;
                    width: fit-content;
                    transition: all 0.2s ease;
                }
                .article-card:hover .article-footer {
                    background-color: #e0f2fe;
                    color: #0284c7;
                }
                .article-footer-label {
                    font-size: 0.78rem;
                    font-weight: 700;
                    color: inherit;
                    letter-spacing: -0.2px;
                }
                .external-link-icon {
                    width: 13px !important;
                    height: 13px !important;
                    stroke-width: 2.5;
                    color: inherit;
                    flex-shrink: 0;
                    display: inline-block;
                }

                /* STATS */
                .stats-section {
                    padding: 80px 20px;
                    background: #fafbfd;
                    border-top: 1px solid #eef2f6;
                    border-bottom: 1px solid #eef2f6;
                }
                .stats-container {
                    max-width: 1240px;
                    margin: 0 auto;
                }
                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 32px;
                }
                .stat-item {
                    display: flex;
                    flex-direction: column;
                    text-align: left;
                }
                .stat-value {
                    font-size: 3.5rem;
                    font-weight: 900;
                    line-height: 1.1;
                    letter-spacing: -2px;
                    color: #0f172a;
                    margin-bottom: 8px;
                    font-variant-numeric: tabular-nums;
                }
                .stat-accent {
                    color: #3da80a;
                }
                .stat-label {
                    font-size: 1.05rem;
                    font-weight: 700;
                    color: #1e293b;
                    margin-bottom: 4px;
                }
                .stat-desc {
                    font-size: 0.88rem;
                    color: #64748b;
                    line-height: 1.5;
                }

                /* EXPOSITION */
                .exposition-section {
                    position: relative;
                    background-color: #ffffff;
                    padding: 100px 20px 0 20px;
                    overflow: hidden;
                    display: flex;
                    justify-content: center;
                    align-items: flex-end;
                }
                .exposition-container {
                    max-width: 1240px;
                    width: 100%;
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: 1fr 1.1fr;
                    gap: 60px;
                    align-items: flex-end;
                    position: relative;
                    z-index: 2;
                }
                .exposition-media {
                    display: flex;
                    justify-content: center;
                    align-items: flex-end;
                }
                .speech-phone-img {
                    max-width: 100%;
                    height: auto;
                    display: block;
                    filter: drop-shadow(0 -10px 30px rgba(0, 0, 0, 0.08));
                }
                .exposition-content {
                    padding-bottom: 100px;
                }
                .exposition-headline {
                    font-size: 4.8rem;
                    font-weight: 900;
                    line-height: 1.02;
                    letter-spacing: -3.2px;
                    color: #000000;
                    margin-bottom: 24px;
                }
                .exposition-description {
                    font-size: 1.25rem;
                    color: #475569;
                    line-height: 1.6;
                    font-weight: 500;
                    letter-spacing: -0.3px;
                }
                .bottom-blue-glow {
                    position: absolute;
                    bottom: 0;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 800px;
                    height: 250px;
                    background: radial-gradient(ellipse at bottom, rgba(37, 99, 235, 0.12) 0%, transparent 70%);
                    pointer-events: none;
                    z-index: 1;
                }

                /* REVIEWS */
                .reviews-section {
                    background-color: #f8fafc;
                    border-top: 1px solid #e2e8f0;
                    border-bottom: 1px solid #e2e8f0;
                    padding: 64px 20px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    overflow: hidden;
                }
                .reviews-container {
                    max-width: 1240px;
                    width: 100%;
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    gap: 36px;
                }
                .reviews-header {
                    text-align: center;
                    max-width: 640px;
                    margin: 0 auto;
                }
                .reviews-title {
                    font-size: 1.8rem;
                    font-weight: 800;
                    color: #0f172a;
                    letter-spacing: -0.8px;
                    margin-bottom: 8px;
                }
                .reviews-subtitle {
                    font-size: 0.95rem;
                    color: #64748b;
                    font-weight: 500;
                    line-height: 1.5;
                }
                .reviews-track {
                    display: flex;
                    gap: 20px;
                    overflow-x: auto;
                    scroll-snap-type: x mandatory;
                    padding: 8px 4px 12px 4px;
                    scroll-behavior: smooth;
                    -webkit-overflow-scrolling: touch;
                    scrollbar-width: none;
                }
                .reviews-track::-webkit-scrollbar {
                    display: none !important;
                }
                .review-card {
                    flex: 0 0 calc(33.333% - 14px);
                    min-width: 320px;
                    scroll-snap-align: start;
                    background: #ffffff;
                    border: 1px solid #e2e8f0;
                    border-radius: 16px;
                    padding: 24px;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.03);
                    transition: transform 0.2s ease, border-color 0.2s ease;
                }
                .review-card:hover {
                    transform: translateY(-2px);
                    border-color: #cbd5e1;
                }
                .stars-row {
                    color: #f59e0b;
                    font-size: 0.9rem;
                    letter-spacing: 2px;
                    margin-bottom: 12px;
                }
                .review-text {
                    font-size: 0.88rem;
                    color: #334155;
                    line-height: 1.55;
                    font-weight: 400;
                    margin-bottom: 20px;
                    flex-grow: 1;
                }
                .review-author {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    border-top: 1px solid #f1f5f9;
                    padding-top: 14px;
                }
                .author-avatar {
                    width: 42px;
                    height: 42px;
                    border-radius: 50%;
                    background-color: #0f172a;
                    flex-shrink: 0;
                    overflow: hidden;
                    border: 1px solid #e2e8f0;
                }
                .author-avatar img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    display: block;
                }
                .author-info {
                    display: flex;
                    flex-direction: column;
                }
                .author-name {
                    font-size: 0.85rem;
                    font-weight: 700;
                    color: #0f172a;
                }
                .author-role {
                    font-size: 0.72rem;
                    color: #64748b;
                    font-weight: 500;
                }

                /* CTA */
                .cta-section {
                    padding: 100px 20px;
                    background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
                    text-align: center;
                    position: relative;
                    overflow: hidden;
                    border-top: 1px solid #e2e8f0;
                }
                .cta-container {
                    max-width: 820px;
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                }
                .cta-title {
                    font-size: 3.6rem;
                    font-weight: 900;
                    line-height: 1.08;
                    letter-spacing: -2.5px;
                    color: #000000;
                    margin-bottom: 18px;
                }
                .cta-lead {
                    font-size: 1.2rem;
                    color: #475569;
                    line-height: 1.6;
                    margin-bottom: 36px;
                    max-width: 640px;
                    font-weight: 500;
                }
                .cta-buttons {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 16px;
                }
                .cta-btn-primary {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    padding: 14px 32px;
                    background-color: #000000;
                    color: #ffffff;
                    font-size: 0.95rem;
                    font-weight: 700;
                    border-radius: 999px;
                    text-decoration: none;
                    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
                    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
                }
                .cta-btn-primary:hover {
                    background-color: #1e293b;
                    transform: translateY(-2px);
                    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
                    color: #ffffff;
                }

                /* RESPONSIVE */
                @media (max-width: 1024px) {
                    .hero-title { font-size: 3.8rem; letter-spacing: -2px; }
                    .articles-grid { grid-template-columns: 1fr; }
                    .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 40px 24px; }
                    .exposition-container { grid-template-columns: 1fr; gap: 40px; }
                    .exposition-headline { font-size: 3.6rem; letter-spacing: -2px; }
                    .review-card { flex: 0 0 calc(50% - 10px); }
                }
                @media (max-width: 640px) {
                    .hero-title { font-size: 2.6rem; letter-spacing: -1.5px; }
                    .hero-lead { font-size: 1.1rem; }
                    .google-products-bar { margin-top: 60px; }
                    .stats-grid { grid-template-columns: 1fr; gap: 32px; }
                    .stat-value { font-size: 2.8rem; }
                    .exposition-headline { font-size: 2.5rem; letter-spacing: -1.5px; }
                    .cta-title { font-size: 2.4rem; letter-spacing: -1.5px; }
                    .cta-lead { font-size: 1.05rem; }
                    .review-card { flex: 0 0 85%; }
                }
            `}</style>
        </div>
    );
}
