'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const DATABASE_API_URL = "https://script.google.com/macros/s/AKfycbz8b4O-3LXd4ZVbQb3YDoueoaK-wzJvOBUlDG6BqT1IOloyFrhMLClg-5tqDcWWyHPu/exec";

const COMPLETE_SUBJECTS_LIST = [
    "Arts", "Biology", "Business", "Chemistry", "Chinese", 
    "Computers and Technology", "Engineering", "English", "Exam", "French", 
    "Geography", "German", "Health", "Hindi", "History", 
    "India Languages", "Italian", "Law", "Mathematics", "Music", 
    "Nature", "Other Languages", "Physics", "Polish", "Psychology", 
    "Religion", "Russian", "Safety Education", "Social Studies", "Spanish"
];

export default function BrainlyHubPage() {
    const [database, setDatabase] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [market, setMarket] = useState('');
    const [level, setLevel] = useState('');
    const [subject, setSubject] = useState('');
    const [loading, setLoading] = useState(true);
    const [favorites, setFavorites] = useState([]);
    const [showFavModal, setShowFavModal] = useState(false);

    // Load cached & fresh database
    useEffect(() => {
        try {
            const cached = localStorage.getItem("brainly_db_cache");
            if (cached) {
                const parsed = JSON.parse(cached);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    setDatabase(parsed);
                }
            }

            const favs = localStorage.getItem("brainly_hub_favs");
            if (favs) {
                setFavorites(JSON.parse(favs));
            }
        } catch (e) {
            console.warn(e);
        }

        // Fetch JSONP
        const callbackName = 'jsonp_db_' + Math.round(100000 * Math.random());
        const script = document.createElement('script');

        window[callbackName] = function(data) {
            delete window[callbackName];
            if (script.parentNode) script.parentNode.removeChild(script);
            if (data && data.success && Array.isArray(data.data)) {
                setDatabase(data.data);
                try {
                    localStorage.setItem("brainly_db_cache", JSON.stringify(data.data));
                } catch (e) {}
            }
            setLoading(false);
        };

        script.onerror = function() {
            delete window[callbackName];
            if (script.parentNode) script.parentNode.removeChild(script);
            setLoading(false);
        };

        script.src = `${DATABASE_API_URL}?callback=${callbackName}&_t=${Date.now()}`;
        document.body.appendChild(script);

        return () => {
            if (script.parentNode) script.parentNode.removeChild(script);
            delete window[callbackName];
        };
    }, []);

    // Filter logic
    const filteredPackages = database.filter((pkg) => {
        const q = searchQuery.toLowerCase().trim();
        const matchesQuery = !q || (pkg.topic && pkg.topic.toLowerCase().includes(q)) || (pkg.subject && pkg.subject.toLowerCase().includes(q));
        const matchesMarket = !market || pkg.market === market;
        const matchesLevel = !level || pkg.level === level;
        const matchesSubject = !subject || pkg.subject === subject;

        return matchesQuery && matchesMarket && matchesLevel && matchesSubject;
    });

    const totalLinks = database.reduce((acc, curr) => acc + (curr.links ? curr.links.length : 0), 0);

    const toggleFavorite = (pkg) => {
        let updated;
        const exists = favorites.some(f => f.id === pkg.id);
        if (exists) {
            updated = favorites.filter(f => f.id !== pkg.id);
        } else {
            updated = [...favorites, pkg];
        }
        setFavorites(updated);
        try {
            localStorage.setItem("brainly_hub_favs", JSON.stringify(updated));
        } catch (e) {}
    };

    return (
        <main className="content-section" style={{ marginTop: '50px' }}>
            {/* HERO SEARCH */}
            <div style={{ textAlign: 'center', marginBottom: '36px' }}>
                <h1 className="content-title">Search Question Packages</h1>
                <p className="content-lead" style={{ maxWidth: '750px', margin: '12px auto 30px auto' }}>
                    Access global task resources, regional exams, and topic packages verified by community educators.
                </p>

                {/* SEARCH INPUT */}
                <div style={{
                    position: 'relative',
                    maxWidth: '800px',
                    margin: '0 auto 24px auto',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '20px',
                    padding: '8px 16px',
                    boxShadow: 'var(--shadow-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                }}>
                    <svg style={{ width: '22px', height: '22px', color: 'var(--text-secondary)', marginLeft: '8px', flexShrink: 0 }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search by topic, keyword, or subject..."
                        style={{
                            width: '100%',
                            border: 'none',
                            background: 'transparent',
                            padding: '14px 16px',
                            fontSize: '1.05rem',
                            color: 'var(--text-primary)',
                            fontFamily: 'inherit',
                            outline: 'none',
                        }}
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            style={{
                                background: 'rgba(0, 0, 0, 0.05)',
                                border: 'none',
                                color: 'var(--text-secondary)',
                                cursor: 'pointer',
                                width: '26px',
                                height: '26px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            &times;
                        </button>
                    )}
                </div>

                {/* FILTERS */}
                <div style={{
                    maxWidth: '800px',
                    margin: '0 auto 24px auto',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '12px',
                    textAlign: 'left',
                }}>
                    <div>
                        <label style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                            Market / Region
                        </label>
                        <select
                            value={market}
                            onChange={(e) => setMarket(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '10px 14px',
                                borderRadius: '10px',
                                border: '1px solid var(--border-color)',
                                backgroundColor: 'var(--bg-secondary)',
                                color: 'var(--text-primary)',
                                fontFamily: 'inherit',
                                outline: 'none',
                            }}
                        >
                            <option value="">All Markets</option>
                            <option value="PL">Poland (PL)</option>
                            <option value="US">United States (US)</option>
                            <option value="IN">India (IN)</option>
                            <option value="ID">Indonesia (ID)</option>
                            <option value="TR">Türkiye (TR)</option>
                            <option value="BR">Brazil (BR)</option>
                            <option value="RO">Romania (RO)</option>
                        </select>
                    </div>

                    <div>
                        <label style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                            Education Level
                        </label>
                        <select
                            value={level}
                            onChange={(e) => setLevel(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '10px 14px',
                                borderRadius: '10px',
                                border: '1px solid var(--border-color)',
                                backgroundColor: 'var(--bg-secondary)',
                                color: 'var(--text-primary)',
                                fontFamily: 'inherit',
                                outline: 'none',
                            }}
                        >
                            <option value="">All Levels</option>
                            <option value="Primary School">Primary School</option>
                            <option value="Middle School">Middle School</option>
                            <option value="High School">High School</option>
                            <option value="College">College</option>
                        </select>
                    </div>

                    <div>
                        <label style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                            Subject
                        </label>
                        <select
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '10px 14px',
                                borderRadius: '10px',
                                border: '1px solid var(--border-color)',
                                backgroundColor: 'var(--bg-secondary)',
                                color: 'var(--text-primary)',
                                fontFamily: 'inherit',
                                outline: 'none',
                            }}
                        >
                            <option value="">All Subjects</option>
                            {COMPLETE_SUBJECTS_LIST.map((s) => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* METRICS & FAVORITES BUTTON */}
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '14px',
                        padding: '8px 20px',
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '30px',
                        fontSize: '0.82rem',
                        color: 'var(--text-secondary)',
                        fontWeight: 600,
                    }}>
                        <span>Packages: <strong style={{ color: 'var(--color-brainly-green)' }}>{database.length}</strong></span>
                        <span>•</span>
                        <span>Links: <strong style={{ color: 'var(--color-brainly-green)' }}>{totalLinks}</strong></span>
                        <span>•</span>
                        <span>Markets: <strong style={{ color: 'var(--color-brainly-green)' }}>11</strong></span>
                    </div>

                    <button
                        onClick={() => setShowFavModal(true)}
                        style={{
                            background: 'var(--bg-secondary)',
                            border: '1px solid var(--border-color)',
                            color: '#ff4a4a',
                            width: '42px',
                            height: '42px',
                            borderRadius: '50%',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            position: 'relative',
                        }}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                        <span style={{
                            position: 'absolute',
                            top: '-4px',
                            right: '-4px',
                            backgroundColor: '#ff4a4a',
                            color: '#ffffff',
                            fontSize: '0.65rem',
                            fontWeight: 900,
                            padding: '1px 5px',
                            borderRadius: '10px',
                        }}>
                            {favorites.length}
                        </span>
                    </button>
                </div>
            </div>

            {/* PACKAGES GRID */}
            {loading && database.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-secondary)' }}>
                    Loading question database...
                </div>
            ) : filteredPackages.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-secondary)' }}>
                    No packages match your search filter criteria.
                </div>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '20px',
                    marginBottom: '50px',
                }}>
                    {filteredPackages.map((pkg) => {
                        const isFav = favorites.some(f => f.id === pkg.id);
                        return (
                            <div
                                key={pkg.id || pkg.topic}
                                style={{
                                    backgroundColor: 'var(--bg-secondary)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: '16px',
                                    padding: '24px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    transition: 'all 0.25s ease',
                                }}
                            >
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                            {pkg.market && (
                                                <span style={{ fontSize: '0.68rem', fontWeight: 800, padding: '3px 8px', borderRadius: '4px', backgroundColor: 'rgba(61, 168, 10, 0.12)', color: 'var(--color-brainly-green)' }}>
                                                    {pkg.market}
                                                </span>
                                            )}
                                            {pkg.level && (
                                                <span style={{ fontSize: '0.68rem', fontWeight: 800, padding: '3px 8px', borderRadius: '4px', backgroundColor: 'var(--bg-primary)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}>
                                                    {pkg.level}
                                                </span>
                                            )}
                                            {pkg.subject && (
                                                <span style={{ fontSize: '0.68rem', fontWeight: 800, padding: '3px 8px', borderRadius: '4px', backgroundColor: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
                                                    {pkg.subject}
                                                </span>
                                            )}
                                        </div>

                                        <button
                                            onClick={() => toggleFavorite(pkg)}
                                            style={{
                                                background: 'transparent',
                                                border: 'none',
                                                cursor: 'pointer',
                                                color: isFav ? '#ff4a4a' : 'var(--text-secondary)',
                                                padding: '4px',
                                            }}
                                        >
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill={isFav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                                            </svg>
                                        </button>
                                    </div>

                                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '16px', lineHeight: 1.4 }}>
                                        {pkg.topic}
                                    </h3>
                                </div>

                                <Link
                                    href={`/hub-package?id=${encodeURIComponent(pkg.id || pkg.topic)}`}
                                    style={{
                                        width: '100%',
                                        padding: '10px 14px',
                                        backgroundColor: 'var(--color-brainly-green)',
                                        color: '#000000',
                                        textAlign: 'center',
                                        textDecoration: 'none',
                                        fontWeight: 800,
                                        fontSize: '0.85rem',
                                        borderRadius: '8px',
                                        boxSizing: 'border-box',
                                        display: 'block',
                                    }}
                                >
                                    Open Package ({pkg.links ? pkg.links.length : 0} links)
                                </Link>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* FAVORITES MODAL */}
            {showFavModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    backgroundColor: 'rgba(0, 0, 0, 0.7)',
                    backdropFilter: 'blur(8px)',
                    zIndex: 2000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '20px',
                    boxSizing: 'border-box',
                }}>
                    <div style={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '20px',
                        maxWidth: '500px',
                        width: '100%',
                        maxHeight: '80vh',
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                        boxShadow: 'var(--shadow-liquid)',
                    }}>
                        <div style={{
                            padding: '20px 24px',
                            borderBottom: '1px solid var(--border-color)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                        }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 900, margin: 0 }}>Favorite Packages ({favorites.length})</h3>
                            <button
                                onClick={() => setShowFavModal(false)}
                                style={{ background: 'transparent', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-secondary)' }}
                            >
                                &times;
                            </button>
                        </div>

                        <div style={{ padding: '20px 24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {favorites.length === 0 ? (
                                <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '20px 0' }}>No favorite packages saved yet.</p>
                            ) : (
                                favorites.map((fav) => (
                                    <div
                                        key={fav.id || fav.topic}
                                        style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            padding: '12px 16px',
                                            backgroundColor: 'var(--bg-primary)',
                                            border: '1px solid var(--border-color)',
                                            borderRadius: '12px',
                                            gap: '12px',
                                        }}
                                    >
                                        <div style={{ fontWeight: 800, fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                                            {fav.topic}
                                        </div>
                                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                            <Link
                                                href={`/hub-package?id=${encodeURIComponent(fav.id || fav.topic)}`}
                                                onClick={() => setShowFavModal(false)}
                                                style={{
                                                    fontSize: '0.8rem',
                                                    fontWeight: 700,
                                                    backgroundColor: 'var(--color-brainly-green)',
                                                    color: '#000000',
                                                    padding: '6px 12px',
                                                    borderRadius: '6px',
                                                    textDecoration: 'none',
                                                }}
                                            >
                                                Open
                                            </Link>
                                            <button
                                                onClick={() => toggleFavorite(fav)}
                                                style={{
                                                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                                                    color: '#ef4444',
                                                    border: 'none',
                                                    padding: '6px 10px',
                                                    borderRadius: '6px',
                                                    cursor: 'pointer',
                                                    fontWeight: 800,
                                                }}
                                            >
                                                &times;
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
