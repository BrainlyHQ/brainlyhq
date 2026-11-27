'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbyNnMUmAX5uLMdAsBLCZPqi2qPIoVdj5SXDHkLXKTo7-et7z6RnCx6g8NU-3c7ZFBRL/exec";

export default function SupportPage() {
    // FAQ search state
    const [faqDatabase, setFaqDatabase] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [openFaqId, setOpenFaqId] = useState(null);
    const [loadingFaq, setLoadingFaq] = useState(true);

    // Ticket form state
    const [nickname, setNickname] = useState('');
    const [question, setQuestion] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [createdTicketId, setCreatedTicketId] = useState(null);
    const [clientIp, setClientIp] = useState('Unknown');

    // Ticket status check state
    const [checkId, setCheckId] = useState('');
    const [checkingStatus, setCheckingStatus] = useState(false);
    const [ticketData, setTicketData] = useState(null);
    const [checkError, setCheckError] = useState(null);

    // Fetch IP and FAQ DB
    useEffect(() => {
        async function init() {
            try {
                const ipRes = await fetch("https://api.ipify.org?format=json");
                if (ipRes.ok) {
                    const ipData = await ipRes.json();
                    setClientIp(ipData.ip || "Unknown");
                }
            } catch (e) {
                console.log("IP fetch fallback:", e);
            }

            try {
                const dbRes = await fetch("/support-db.json");
                if (dbRes.ok) {
                    const data = await dbRes.json();
                    setFaqDatabase(data);
                }
            } catch (e) {
                console.error("Support DB load error:", e);
            } finally {
                setLoadingFaq(false);
            }
        }

        init();
    }, []);

    // FAQ Search Handler
    const handleSearch = (e) => {
        const query = e.target.value;
        setSearchQuery(query);
        const trimmed = query.toLowerCase().trim();

        if (!trimmed) {
            setSearchResults([]);
            return;
        }

        const words = trimmed.split(/\s+/).filter(w => w.length > 0);
        const scored = faqDatabase.map(item => {
            const q = (item.question || '').toLowerCase();
            const a = (item.answer || '').toLowerCase();

            const matchesAll = words.every(word => q.includes(word) || a.includes(word));
            if (!matchesAll) return null;

            let score = 0;
            words.forEach(w => {
                if (q.includes(w)) score += 10;
                if (a.includes(w)) score += 2;
            });
            return { item, score };
        }).filter(Boolean);

        scored.sort((a, b) => b.score - a.score);
        setSearchResults(scored.map(s => s.item));
    };

    // Ticket Submission
    const handleTicketSubmit = async (e) => {
        e.preventDefault();
        if (!nickname.trim() || !question.trim()) return;

        setSubmitting(true);
        try {
            const res = await fetch(WEB_APP_URL, {
                method: 'POST',
                body: JSON.stringify({
                    action: "createTicket",
                    email: nickname,
                    question: question,
                    userIp: clientIp,
                }),
            });
            const result = await res.json();

            if (result.status === "success") {
                setCreatedTicketId(result.ticketId);
                setNickname('');
                setQuestion('');
            } else {
                alert("Error saving ticket. Please try again.");
            }
        } catch (err) {
            console.error(err);
            alert("Connection error with support database.");
        } finally {
            setSubmitting(false);
        }
    };

    // Check Ticket Status
    const handleCheckStatus = async () => {
        if (!checkId.trim()) {
            alert("Please enter a valid Ticket ID.");
            return;
        }

        setCheckingStatus(true);
        setTicketData(null);
        setCheckError(null);

        try {
            const res = await fetch(`${WEB_APP_URL}?action=getTicket&ticketId=${encodeURIComponent(checkId.trim())}`);
            const result = await res.json();

            if (result.found) {
                setTicketData(result);
            } else {
                setCheckError("Ticket not found. Please double-check your ID.");
            }
        } catch (err) {
            console.error(err);
            setCheckError("Network error while checking status.");
        } finally {
            setCheckingStatus(false);
        }
    };

    return (
        <main className="content-section" style={{ marginTop: '50px' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 className="content-title">Support & Knowledge Base</h1>
                <p className="content-lead" style={{ maxWidth: '750px', margin: '12px auto 0 auto' }}>
                    Find answers instantly from our knowledge base or open an official support ticket with community staff.
                </p>
            </div>

            {/* TWO COLUMN SPLIT */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                gap: '36px',
                alignItems: 'start',
                marginBottom: '50px',
            }}>
                {/* LEFT: TICKET SUBMISSION & STATUS */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div style={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '20px',
                        padding: '32px',
                        boxShadow: 'var(--shadow-subtle)',
                    }}>
                        <h2 style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--color-brainly-green)', margin: '0 0 8px 0' }}>
                            Submit a Support Ticket
                        </h2>
                        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: '0 0 20px 0', lineHeight: 1.5 }}>
                            Need assistance with Discord roles, Economy issues, or verification? Open a ticket below.
                        </p>

                        {!createdTicketId ? (
                            <form onSubmit={handleTicketSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px', color: 'var(--text-primary)' }}>
                                        Discord Username / Nickname
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={nickname}
                                        onChange={(e) => setNickname(e.target.value)}
                                        placeholder="e.g. BrainlyUser#0000"
                                        style={{
                                            width: '100%',
                                            padding: '12px 16px',
                                            borderRadius: '10px',
                                            border: '1px solid var(--border-color)',
                                            backgroundColor: 'var(--bg-primary)',
                                            color: 'var(--text-primary)',
                                            fontFamily: 'inherit',
                                            fontSize: '0.92rem',
                                            outline: 'none',
                                            boxSizing: 'border-box',
                                        }}
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px', color: 'var(--text-primary)' }}>
                                        Your Inquiry / Issue Description
                                    </label>
                                    <textarea
                                        required
                                        rows={4}
                                        value={question}
                                        onChange={(e) => setQuestion(e.target.value)}
                                        placeholder="Describe what you need help with..."
                                        style={{
                                            width: '100%',
                                            padding: '12px 16px',
                                            borderRadius: '10px',
                                            border: '1px solid var(--border-color)',
                                            backgroundColor: 'var(--bg-primary)',
                                            color: 'var(--text-primary)',
                                            fontFamily: 'inherit',
                                            fontSize: '0.92rem',
                                            outline: 'none',
                                            resize: 'none',
                                            boxSizing: 'border-box',
                                        }}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    style={{
                                        backgroundColor: 'var(--color-brainly-green)',
                                        color: '#000000',
                                        padding: '14px 20px',
                                        border: 'none',
                                        borderRadius: '12px',
                                        fontWeight: 800,
                                        fontSize: '0.95rem',
                                        cursor: submitting ? 'not-allowed' : 'pointer',
                                        opacity: submitting ? 0.7 : 1,
                                        transition: 'all 0.2s ease',
                                    }}
                                >
                                    {submitting ? 'Submitting...' : 'Submit Ticket'}
                                </button>
                            </form>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '20px 0' }}>
                                <div style={{ fontSize: '2rem', marginBottom: '10px' }}>&#9989;</div>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '8px' }}>Ticket Created Successfully!</h3>
                                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                                    Save this unique Ticket ID to check responses:
                                </p>
                                <div style={{
                                    fontFamily: 'monospace',
                                    fontSize: '1.3rem',
                                    fontWeight: 900,
                                    color: 'var(--color-brainly-green)',
                                    backgroundColor: 'rgba(61, 168, 10, 0.1)',
                                    border: '1px dashed var(--color-brainly-green)',
                                    padding: '8px 16px',
                                    borderRadius: '8px',
                                    display: 'inline-block',
                                    marginBottom: '20px',
                                }}>
                                    {createdTicketId}
                                </div>
                                <div>
                                    <button
                                        onClick={() => setCreatedTicketId(null)}
                                        style={{
                                            background: 'transparent',
                                            border: '1px solid var(--border-color)',
                                            color: 'var(--text-primary)',
                                            padding: '8px 16px',
                                            borderRadius: '8px',
                                            fontWeight: 700,
                                            fontSize: '0.82rem',
                                            cursor: 'pointer',
                                        }}
                                    >
                                        Submit Another Ticket
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* CHECK TICKET STATUS WIDGET */}
                    <div style={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '20px',
                        padding: '28px 32px',
                        boxShadow: 'var(--shadow-subtle)',
                    }}>
                        <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 8px 0' }}>Check Ticket Status</h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0 0 16px 0' }}>
                            Enter your Ticket ID to review the status and moderator replies.
                        </p>

                        <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
                            <input
                                type="text"
                                value={checkId}
                                onChange={(e) => setCheckId(e.target.value)}
                                placeholder="e.g. TICKET-12345"
                                style={{
                                    flex: 1,
                                    padding: '10px 14px',
                                    borderRadius: '10px',
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: 'var(--bg-primary)',
                                    color: 'var(--text-primary)',
                                    fontFamily: 'inherit',
                                    fontSize: '0.9rem',
                                    outline: 'none',
                                }}
                            />
                            <button
                                onClick={handleCheckStatus}
                                disabled={checkingStatus}
                                style={{
                                    backgroundColor: 'var(--bg-primary)',
                                    border: '1px solid var(--border-color)',
                                    color: 'var(--text-primary)',
                                    padding: '10px 18px',
                                    borderRadius: '10px',
                                    fontWeight: 700,
                                    fontSize: '0.88rem',
                                    cursor: checkingStatus ? 'not-allowed' : 'pointer',
                                }}
                            >
                                {checkingStatus ? 'Checking...' : 'Check'}
                            </button>
                        </div>

                        {checkError && (
                            <p style={{ color: '#ef4444', fontSize: '0.85rem', margin: '8px 0' }}>{checkError}</p>
                        )}

                        {ticketData && (
                            <div style={{
                                backgroundColor: 'var(--bg-primary)',
                                border: '1px solid var(--border-color)',
                                borderRadius: '12px',
                                padding: '16px',
                                marginTop: '12px',
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-secondary)' }}>STATUS</span>
                                    <span style={{
                                        fontSize: '0.8rem',
                                        fontWeight: 800,
                                        color: ticketData.status === 'Resolved' ? 'var(--color-brainly-green)' : '#f59e0b',
                                    }}>
                                        {ticketData.status || 'Pending'}
                                    </span>
                                </div>
                                {ticketData.admin && (
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                                        <strong>Assigned Staff: </strong>{ticketData.admin}
                                    </div>
                                )}
                                {ticketData.reply && (
                                    <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid var(--border-color)' }}>
                                        <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-brainly-green)', marginBottom: '4px' }}>RESPONSE:</div>
                                        <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', margin: 0, lineHeight: 1.5 }}>
                                            {ticketData.reply}
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* RIGHT: KNOWLEDGE BASE / FAQ SEARCH */}
                <div style={{
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '20px',
                    padding: '32px',
                    boxShadow: 'var(--shadow-subtle)',
                }}>
                    <h2 style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 8px 0' }}>
                        Knowledge Base & FAQ
                    </h2>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: '0 0 20px 0', lineHeight: 1.5 }}>
                        Search rules, loot drop odds, pets, server economy, or moderation guidelines.
                    </p>

                    <div style={{ position: 'relative', marginBottom: '20px' }}>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={handleSearch}
                            placeholder="Type keyword (e.g. coins, rules, verification)..."
                            style={{
                                width: '100%',
                                padding: '14px 18px',
                                borderRadius: '12px',
                                border: '1px solid var(--border-color)',
                                backgroundColor: 'var(--bg-primary)',
                                color: 'var(--text-primary)',
                                fontFamily: 'inherit',
                                fontSize: '0.95rem',
                                outline: 'none',
                                boxSizing: 'border-box',
                            }}
                        />
                    </div>

                    {loadingFaq ? (
                        <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '20px 0' }}>Loading knowledge base...</p>
                    ) : searchQuery.trim() === '' ? (
                        <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-secondary)' }}>
                            <svg style={{ width: '36px', height: '36px', margin: '0 auto 12px auto', display: 'block', opacity: 0.5 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                            <p style={{ fontSize: '0.9rem', margin: 0 }}>Start typing above to search articles</p>
                        </div>
                    ) : searchResults.length === 0 ? (
                        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '30px 0' }}>
                            No knowledge base articles matched your query.
                        </p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '550px', overflowY: 'auto', paddingRight: '4px' }}>
                            {searchResults.map((item, idx) => (
                                <div
                                    key={idx}
                                    style={{
                                        backgroundColor: 'var(--bg-primary)',
                                        border: '1px solid var(--border-color)',
                                        borderRadius: '12px',
                                        overflow: 'hidden',
                                    }}
                                >
                                    <button
                                        onClick={() => setOpenFaqId(openFaqId === idx ? null : idx)}
                                        style={{
                                            width: '100%',
                                            padding: '14px 18px',
                                            background: 'none',
                                            border: 'none',
                                            color: 'var(--text-primary)',
                                            fontSize: '0.92rem',
                                            fontWeight: 700,
                                            textAlign: 'left',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            cursor: 'pointer',
                                            gap: '12px',
                                        }}
                                    >
                                        <span>{item.question}</span>
                                        <span style={{ color: 'var(--color-brainly-green)', fontWeight: 800 }}>
                                            {openFaqId === idx ? '−' : '+'}
                                        </span>
                                    </button>

                                    {openFaqId === idx && (
                                        <div style={{
                                            padding: '0 18px 16px 18px',
                                            color: 'var(--text-secondary)',
                                            fontSize: '0.88rem',
                                            lineHeight: 1.6,
                                            borderTop: '1px solid var(--border-color)',
                                            paddingTop: '12px',
                                        }}>
                                            {item.answer}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
