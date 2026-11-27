'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    const isActive = (path) => {
        if (path === '/' && pathname === '/') return true;
        if (path !== '/' && pathname.startsWith(path)) return true;
        return false;
    };

    return (
        <div className="header-wrapper">
            <header>
                <div className="header-container">
                    {/* Logo */}
                    <div className="logo-container">
                        <Link href="/">
                            <img src="/assets/BRAINLYHQ LOGO.png" alt="BrainlyHQ Logo" className="logo-img" />
                        </Link>
                    </div>

                    {/* Nawigacja Kategoriami */}
                    <nav className={`categories-nav ${mobileMenuOpen ? 'mobile-active' : ''}`}>
                        <ul className="main-nav-list">
                            {/* 1. Home - Home jest sam */}
                            <li className="nav-item">
                                <Link 
                                    href="/" 
                                    className={`nav-link ${isActive('/') ? 'active' : ''}`}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <span>Home</span>
                                </Link>
                            </li>

                            {/* 2. Products */}
                            <li className="nav-item">
                                <Link 
                                    href="/products" 
                                    className={`nav-link ${isActive('/products') ? 'active' : ''}`}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <span>Products</span>
                                    <svg className="caret-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path d="M6 9l6 6 6-6" />
                                    </svg>
                                </Link>
                                <ul className="nav-submenu">
                                    <li><Link href="/products#speech" onClick={() => setMobileMenuOpen(false)}>Brainly Speech</Link></li>
                                    <li><Link href="/products#scavengers" onClick={() => setMobileMenuOpen(false)}>Science Scavengers</Link></li>
                                    <li><Link href="/brainlyhub" onClick={() => setMobileMenuOpen(false)}>Brainly Hub</Link></li>
                                </ul>
                            </li>

                            {/* 3. Careers */}
                            <li className="nav-item">
                                <Link 
                                    href="/careers" 
                                    className={`nav-link ${isActive('/careers') ? 'active' : ''}`}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <span>Careers</span>
                                    <svg className="caret-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path d="M6 9l6 6 6-6" />
                                    </svg>
                                </Link>
                                <ul className="nav-submenu">
                                    <li><Link href="/benefits" onClick={() => setMobileMenuOpen(false)}>Why Us</Link></li>
                                    <li><Link href="/careers#open-roles" onClick={() => setMobileMenuOpen(false)}>Open Positions</Link></li>
                                </ul>
                            </li>

                            {/* 4. Tools */}
                            <li className="nav-item">
                                <Link 
                                    href="/tools" 
                                    className={`nav-link ${isActive('/tools') ? 'active' : ''}`}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <span>Tools</span>
                                    <svg className="caret-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path d="M6 9l6 6 6-6" />
                                    </svg>
                                </Link>
                                <ul className="nav-submenu">
                                    <li><Link href="/verify" onClick={() => setMobileMenuOpen(false)}>Verify Moderator</Link></li>
                                    <li><Link href="/markdown" onClick={() => setMobileMenuOpen(false)}>Discord Markdown</Link></li>
                                    <li><Link href="/palette" onClick={() => setMobileMenuOpen(false)}>Brainly Hex Palette</Link></li>
                                    <li><a href="https://chromewebstore.google.com/detail/brainly-creatives/pgfbplkcnljoadikklfopgpdmehjhbic" target="_blank" rel="noreferrer">Brainly Creatives</a></li>
                                </ul>
                            </li>

                            {/* 5. Docs */}
                            <li className="nav-item">
                                <Link 
                                    href="/docs" 
                                    className={`nav-link ${isActive('/docs') ? 'active' : ''}`}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <span>Docs</span>
                                    <svg className="caret-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path d="M6 9l6 6 6-6" />
                                    </svg>
                                </Link>
                                <ul className="nav-submenu">
                                    <li><Link href="/docs#getting-started" onClick={() => setMobileMenuOpen(false)}>Getting Started</Link></li>
                                    <li><Link href="/docs#api" onClick={() => setMobileMenuOpen(false)}>API Reference</Link></li>
                                    <li><Link href="/status" onClick={() => setMobileMenuOpen(false)}>System Status</Link></li>
                                </ul>
                            </li>

                            {/* 6. Developers */}
                            <li className="nav-item">
                                <a href="https://github.com/BrainlyHQ" target="_blank" rel="noreferrer" className="nav-link">
                                    <span>Developers</span>
                                    <svg className="caret-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path d="M6 9l6 6 6-6" />
                                    </svg>
                                </a>
                                <ul className="nav-submenu">
                                    <li><a href="https://github.com/BrainlyHQ" target="_blank" rel="noreferrer">GitHub Organization</a></li>
                                    <li><a href="https://ksperix.dev" target="_blank" rel="noreferrer">Developer Profile</a></li>
                                </ul>
                            </li>

                            {/* 7. Partnership */}
                            <li className="nav-item">
                                <a href="https://partnershiphq.vercel.app/" target="_blank" rel="noreferrer" className="nav-link">
                                    <span>Partnership</span>
                                    <svg className="caret-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path d="M6 9l6 6 6-6" />
                                    </svg>
                                </a>
                                <ul className="nav-submenu">
                                    <li><a href="https://partnershiphq.vercel.app/" target="_blank" rel="noreferrer">Partnership Portal</a></li>
                                    <li><a href="https://dsc.gg/brainlyhq" target="_blank" rel="noreferrer">Discord Community</a></li>
                                </ul>
                            </li>
                        </ul>
                    </nav>

                    {/* Prawa sekcja */}
                    <div className="header-right-group">
                        <img src="/assets/hqid.png" alt="HQ ID" className="hq-logo-img" />

                        <a href="https://dsc.gg/brainlyhq" target="_blank" rel="noreferrer" className="get-started-btn">
                            <span>Get Started</span>
                            <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                            </svg>
                        </a>

                        <button 
                            className="action-btn mobile-only-btn" 
                            aria-label="Toggle navigation menu"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            style={{
                                background: 'transparent',
                                border: '1px solid var(--border-color)',
                                borderRadius: '8px',
                                padding: '6px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: '18px', height: '18px' }}>
                                <line x1="3" y1="12" x2="21" y2="12" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <line x1="3" y1="18" x2="21" y2="18" />
                            </svg>
                        </button>
                    </div>
                </div>
            </header>
        </div>
    );
}
