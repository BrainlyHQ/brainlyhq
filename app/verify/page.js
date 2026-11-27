'use client';

import { useState } from 'react';

const STAFF_DATABASE = [
    { nickname: "159Oskar378", usertag: "_1oskar2_", discordId: "969273113021923350" },
    { nickname: "ajr111", usertag: "a_j_r_uttam", discordId: "917039383067103242" },
    { nickname: "Andrij", usertag: "andrij_zn_br", discordId: "1244976655454441506" },
    { nickname: "ateş", usertag: "bronzmelek", discordId: "816988966939131925" },
    { nickname: "Emircan", usertag: "glaxynova", discordId: "1205596264201199617" },
    { nickname: "kinga5606", usertag: "kinga5606", discordId: "464400654656602122" },
    { nickname: "Ksperix", usertag: "ksperix.dev", discordId: "743056866593996832" },
    { nickname: "brainlymods", usertag: "brainlymods", discordId: "1352379443028430901" },
    { nickname: "-SιɳιʂƚҽZDυƙҽ-", usertag: "duke99y_35816", discordId: "1325405206355378227" },
    { nickname: "Axcyyl03", usertag: "axcyyl03", discordId: "1499973941639381062" },
    { nickname: "Ibas", usertag: "ibasnibos", discordId: "1359149418628256020" },
    { nickname: "~mathbb{I}vaaZz🇮🇩", usertag: "itzmealtarz", discordId: "1362043467311611998" },
    { nickname: "SMM - Cess", usertag: "princessaletheiiaaa", discordId: "1403171986267705366" },
    { nickname: "MA - Galaxxieyy", usertag: "galaxxieyy", discordId: "1356460486970966036" },
    { nickname: "Sefton", usertag: "fl_int11", discordId: "1074683252025081867" },
    { nickname: "UniquelyGaurab", usertag: "uniquelygaurab", discordId: "1080142276518481961" },
    { nickname: "hediye ࣪ ִֶָ☾.", usertag: "geceama24saat", discordId: "1390631943695241310" },
    { nickname: "dreeblissa", usertag: "roselee09", discordId: "1037228914008928256" },
    { nickname: "2021a", usertag: "2021a.", discordId: "676159999663144962" }
];

export default function VerifyPage() {
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState('idle'); // 'idle' | 'checking' | 'verified' | 'failed'
    const [matchedStaff, setMatchedStaff] = useState(null);
    const [timeRemaining, setTimeRemaining] = useState(3);

    const handleVerify = () => {
        const cleanQuery = query.trim().toLowerCase();
        if (!cleanQuery) return;

        setStatus('checking');
        setTimeRemaining(3);

        const match = STAFF_DATABASE.find((s) => 
            s.nickname.toLowerCase() === cleanQuery ||
            s.usertag.toLowerCase() === cleanQuery ||
            s.discordId.toLowerCase() === cleanQuery
        );

        let timer = 3;
        const interval = setInterval(() => {
            timer--;
            setTimeRemaining(timer);
            if (timer <= 0) {
                clearInterval(interval);
                if (match) {
                    setMatchedStaff(match);
                    setStatus('verified');
                } else {
                    setMatchedStaff(null);
                    setStatus('failed');
                }
            }
        }, 600);
    };

    const handleReset = () => {
        setStatus('idle');
        setQuery('');
        setMatchedStaff(null);
    };

    return (
        <main className="verify-page-wrapper">
            <h1 className="content-title" style={{ textAlign: 'center', color: 'var(--color-brainly-green)' }}>
                Staff Authentication
            </h1>
            <p className="content-lead" style={{ textAlign: 'center', maxWidth: '750px', margin: '8px auto 30px auto' }}>
                Verify the identity of active BrainlyHQ administrators and moderators to avoid phishing or impersonation scams.
            </p>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '24px',
                marginTop: '40px',
            }}>
                {/* Form Column */}
                <div style={{
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '24px',
                    padding: '36px',
                    boxShadow: 'var(--shadow-subtle)',
                }}>
                    <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '12px', color: 'var(--text-primary)' }}>
                        Verify Moderator Identity
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '24px', lineHeight: 1.5 }}>
                        Enter any known detail of the user (their Discord Nickname, User Tag, or Discord ID) below to perform a security query.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                User Nickname, Tag, or ID
                            </label>
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleVerify()}
                                placeholder="Enter credentials (e.g. Ksperix or ID)"
                                style={{
                                    width: '100%',
                                    padding: '14px 20px',
                                    backgroundColor: 'var(--bg-primary)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: '12px',
                                    color: 'var(--text-primary)',
                                    fontFamily: 'inherit',
                                    fontSize: '0.95rem',
                                    fontWeight: 600,
                                    outline: 'none',
                                    boxSizing: 'border-box',
                                }}
                            />
                        </div>

                        <button
                            onClick={handleVerify}
                            disabled={status === 'checking' || !query.trim()}
                            style={{
                                width: '100%',
                                backgroundColor: 'var(--color-brainly-green)',
                                color: '#000000',
                                fontFamily: 'inherit',
                                fontWeight: 800,
                                fontSize: '0.95rem',
                                border: 'none',
                                padding: '16px 24px',
                                borderRadius: '12px',
                                cursor: (status === 'checking' || !query.trim()) ? 'not-allowed' : 'pointer',
                                opacity: (status === 'checking' || !query.trim()) ? 0.6 : 1,
                                transition: 'all 0.2s ease',
                            }}
                        >
                            {status === 'checking' ? 'Querying...' : 'Perform Query'}
                        </button>
                    </div>
                </div>

                {/* Result Column */}
                <div style={{
                    backgroundColor: status === 'verified' ? 'rgba(61, 168, 10, 0.05)' : status === 'failed' ? 'rgba(239, 68, 68, 0.05)' : 'var(--bg-secondary)',
                    border: status === 'verified' ? '2px solid var(--color-brainly-green)' : status === 'failed' ? '2px solid #ef4444' : '2px dashed var(--border-color)',
                    borderRadius: '24px',
                    padding: '36px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    minHeight: '320px',
                    boxSizing: 'border-box',
                    transition: 'all 0.3s ease',
                }}>
                    {status === 'idle' && (
                        <div>
                            <svg style={{ width: '40px', height: '40px', marginBottom: '12px', color: 'var(--text-secondary)' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5zM9 7a3 3 0 0 1 6 0v3H9V7zm3 9a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/>
                            </svg>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                                Waiting for query input...<br />
                                <span style={{ fontSize: '0.78rem', opacity: 0.65 }}>Fill out the form to verify credentials.</span>
                            </p>
                        </div>
                    )}

                    {status === 'checking' && (
                        <div>
                            <div style={{
                                width: '36px',
                                height: '36px',
                                border: '3px solid var(--border-color)',
                                borderTop: '3px solid var(--color-brainly-green)',
                                borderRadius: '50%',
                                animation: 'spinLoader 0.8s linear infinite',
                                margin: '0 auto 16px auto',
                            }} />
                            <p style={{ fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 4px 0' }}>
                                Initializing secure database lookup...
                            </p>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
                                Time remaining: {timeRemaining}s
                            </p>
                        </div>
                    )}

                    {status === 'verified' && matchedStaff && (
                        <div style={{ width: '100%', maxWidth: '360px' }}>
                            <div style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                backgroundColor: 'rgba(61, 168, 10, 0.15)',
                                color: 'var(--color-brainly-green)',
                                padding: '8px 18px',
                                borderRadius: '30px',
                                fontWeight: 800,
                                fontSize: '0.88rem',
                                marginBottom: '20px',
                            }}>
                                <span>&#10003; Official Staff Member</span>
                            </div>

                            <div style={{
                                backgroundColor: 'var(--bg-primary)',
                                border: '1px solid var(--border-color)',
                                borderRadius: '16px',
                                padding: '20px',
                                textAlign: 'left',
                            }}>
                                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px', borderBottom: '1px solid var(--border-color)', paddingBottom: '6px' }}>
                                    Verified Staff Identity Card
                                </div>
                                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
                                    <strong style={{ color: 'var(--text-secondary)' }}>Nickname: </strong>{matchedStaff.nickname}
                                </div>
                                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
                                    <strong style={{ color: 'var(--text-secondary)' }}>User Tag: </strong>{matchedStaff.usertag}
                                </div>
                                <div style={{ marginTop: '10px', paddingTop: '6px' }}>
                                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '2px' }}>DISCORD ID</span>
                                    <div style={{
                                        fontFamily: 'monospace',
                                        backgroundColor: 'var(--bg-secondary)',
                                        color: 'var(--text-primary)',
                                        padding: '6px 12px',
                                        borderRadius: '8px',
                                        border: '1px solid var(--border-color)',
                                        fontSize: '0.88rem',
                                        fontWeight: 700,
                                        display: 'inline-block',
                                    }}>
                                        {matchedStaff.discordId}
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={handleReset}
                                style={{
                                    marginTop: '20px',
                                    background: 'transparent',
                                    border: '1px solid var(--border-color)',
                                    color: 'var(--text-primary)',
                                    padding: '10px 18px',
                                    borderRadius: '10px',
                                    fontWeight: 700,
                                    fontSize: '0.82rem',
                                    cursor: 'pointer',
                                }}
                            >
                                Perform Another Check
                            </button>
                        </div>
                    )}

                    {status === 'failed' && (
                        <div style={{ width: '100%', maxWidth: '360px' }}>
                            <div style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                backgroundColor: 'rgba(239, 68, 68, 0.15)',
                                color: '#ef4444',
                                padding: '8px 18px',
                                borderRadius: '30px',
                                fontWeight: 800,
                                fontSize: '0.88rem',
                                marginBottom: '20px',
                            }}>
                                <span>&#10007; User Not Found In Database</span>
                            </div>

                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5, marginBottom: '20px' }}>
                                This person is not registered as an active BrainlyHQ staff member. Be cautious if they claim official affiliations.
                            </p>

                            <button
                                onClick={handleReset}
                                style={{
                                    background: 'transparent',
                                    border: '1px solid var(--border-color)',
                                    color: 'var(--text-primary)',
                                    padding: '10px 18px',
                                    borderRadius: '10px',
                                    fontWeight: 700,
                                    fontSize: '0.82rem',
                                    cursor: 'pointer',
                                }}
                            >
                                Perform Another Check
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
