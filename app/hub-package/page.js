'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

const DATABASE_API_URL = "https://script.google.com/macros/s/AKfycbz8b4O-3LXd4ZVbQb3YDoueoaK-wzJvOBUlDG6BqT1IOloyFrhMLClg-5tqDcWWyHPu/exec";

function HubPackageContent() {
    const searchParams = useSearchParams();
    const packageId = searchParams.get('id');

    const [packageData, setPackageData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [completedTasks, setCompletedTasks] = useState({});
    const [toastMessage, setToastMessage] = useState(null);

    useEffect(() => {
        if (!packageId) {
            setLoading(false);
            return;
        }

        // Load checked tasks
        try {
            const savedTasks = localStorage.getItem(`tasks_${packageId}`);
            if (savedTasks) {
                setCompletedTasks(JSON.parse(savedTasks));
            }
        } catch (e) {}

        // Check local storage cache first
        try {
            const cached = localStorage.getItem("brainly_db_cache");
            if (cached) {
                const list = JSON.parse(cached);
                const match = list.find(p => String(p.id) === String(packageId) || p.topic === packageId);
                if (match) {
                    setPackageData(match);
                    setLoading(false);
                    return;
                }
            }
        } catch (e) {}

        // Fetch JSONP if not in cache
        const callbackName = 'jsonp_pkg_db_' + Math.round(100000 * Math.random());
        const script = document.createElement('script');

        window[callbackName] = function(data) {
            delete window[callbackName];
            if (script.parentNode) script.parentNode.removeChild(script);
            if (data && data.success && Array.isArray(data.data)) {
                const match = data.data.find(p => String(p.id) === String(packageId) || p.topic === packageId);
                if (match) setPackageData(match);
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
    }, [packageId]);

    const toggleTask = (index) => {
        const next = { ...completedTasks, [index]: !completedTasks[index] };
        setCompletedTasks(next);
        try {
            localStorage.setItem(`tasks_${packageId}`, JSON.stringify(next));
        } catch (e) {}
    };

    const copyShareLink = () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(window.location.href);
        }
        setToastMessage("Package link copied to clipboard!");
        setTimeout(() => setToastMessage(null), 2000);
    };

    return (
        <main className="content-section" style={{ marginTop: '40px', maxWidth: '850px' }}>
            {/* Top Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <Link
                    href="/brainlyhub"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        color: 'var(--text-primary)',
                        padding: '8px 16px',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                    }}
                >
                    &larr; Back to Search
                </Link>

                <button
                    onClick={copyShareLink}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        color: 'var(--text-primary)',
                        padding: '8px 16px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                    }}
                >
                    Share Package
                </button>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)' }}>
                    Loading package details...
                </div>
            ) : !packageData ? (
                <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)' }}>
                    <h3>Package not found</h3>
                    <p>The requested package ID does not exist or has expired.</p>
                    <Link href="/brainlyhub" style={{ color: 'var(--color-brainly-green)', fontWeight: 700 }}>
                        Return to Hub Search
                    </Link>
                </div>
            ) : (
                <div>
                    {/* Header Card */}
                    <div style={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '20px',
                        padding: '32px',
                        marginBottom: '30px',
                        boxShadow: 'var(--shadow-subtle)',
                    }}>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                            {packageData.market && (
                                <span style={{ fontSize: '0.75rem', fontWeight: 800, padding: '4px 10px', borderRadius: '6px', backgroundColor: 'rgba(61, 168, 10, 0.12)', color: 'var(--color-brainly-green)' }}>
                                    {packageData.market}
                                </span>
                            )}
                            {packageData.level && (
                                <span style={{ fontSize: '0.75rem', fontWeight: 800, padding: '4px 10px', borderRadius: '6px', backgroundColor: 'var(--bg-primary)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}>
                                    {packageData.level}
                                </span>
                            )}
                            {packageData.subject && (
                                <span style={{ fontSize: '0.75rem', fontWeight: 800, padding: '4px 10px', borderRadius: '6px', backgroundColor: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
                                    {packageData.subject}
                                </span>
                            )}
                        </div>

                        <h1 style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 12px 0' }}>
                            {packageData.topic}
                        </h1>

                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: 0 }}>
                            Curated package consisting of {packageData.links ? packageData.links.length : 0} verified problem tasks and solution explanations.
                        </p>
                    </div>

                    {/* Task List */}
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '16px', color: 'var(--text-secondary)' }}>
                        Learning Tasks ({packageData.links ? packageData.links.length : 0})
                    </h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {packageData.links && packageData.links.map((link, idx) => {
                            const isDone = completedTasks[idx];
                            return (
                                <div
                                    key={idx}
                                    style={{
                                        backgroundColor: 'var(--bg-secondary)',
                                        border: '1px solid var(--border-color)',
                                        borderRadius: '12px',
                                        padding: '16px 20px',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        gap: '16px',
                                        opacity: isDone ? 0.6 : 1,
                                        transition: 'all 0.2s ease',
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                                        <input
                                            type="checkbox"
                                            checked={!!isDone}
                                            onChange={() => toggleTask(idx)}
                                            style={{
                                                width: '20px',
                                                height: '20px',
                                                accentColor: 'var(--color-brainly-green)',
                                                cursor: 'pointer',
                                            }}
                                        />
                                        <span style={{
                                            fontWeight: 700,
                                            fontSize: '0.95rem',
                                            color: 'var(--text-primary)',
                                            textDecoration: isDone ? 'line-through' : 'none',
                                        }}>
                                            Task #{idx + 1}
                                        </span>
                                    </div>

                                    <a
                                        href={link}
                                        target="_blank"
                                        rel="noreferrer"
                                        style={{
                                            backgroundColor: 'var(--color-brainly-green)',
                                            color: '#000000',
                                            textDecoration: 'none',
                                            padding: '8px 16px',
                                            borderRadius: '8px',
                                            fontWeight: 800,
                                            fontSize: '0.82rem',
                                            whiteSpace: 'nowrap',
                                        }}
                                    >
                                        Open Task &rarr;
                                    </a>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {toastMessage && (
                <div style={{
                    position: 'fixed',
                    bottom: '30px',
                    right: '30px',
                    backgroundColor: '#111214',
                    color: '#ffffff',
                    border: '1px solid var(--color-brainly-green)',
                    padding: '12px 20px',
                    borderRadius: '10px',
                    fontWeight: 700,
                    boxShadow: '0 10px 25px rgba(0,0,0,0.4)',
                    zIndex: 2000,
                }}>
                    {toastMessage}
                </div>
            )}
        </main>
    );
}

export default function HubPackagePage() {
    return (
        <Suspense fallback={
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)' }}>
                Loading package...
            </div>
        }>
            <HubPackageContent />
        </Suspense>
    );
}
