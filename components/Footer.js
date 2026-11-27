import Link from 'next/link';

export default function Footer() {
    return (
        <footer>
            <div className="footer-container" style={{
                maxWidth: '1380px',
                margin: '0 auto',
                padding: '24px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '20px'
            }}>
                {/* LEWA STRONA: Prawa autorskie i wersja systemowa */}
                <div style={{ textAlign: 'left' }}>
                    <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                        &copy; 2026 BrainlyHQ. All rights reserved.
                    </p>
                    <p style={{
                        fontFamily: 'monospace',
                        fontSize: '0.72rem',
                        color: 'var(--text-secondary)',
                        margin: '4px 0 0 0',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                    }}>
                        <span style={{ width: '7px', height: '7px', backgroundColor: 'var(--color-brainly-green)', borderRadius: '50%' }}></span>
                        <span>v2.0.0-next (Light Mode Active)</span>
                    </p>
                </div>

                {/* PRAWA STRONA: Linki oraz przycisk Discord */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ display: 'flex', gap: '16px', fontSize: '0.82rem', fontWeight: 700 }}>
                        <a href="https://forms.gle/6LecYzDdhzryRV9B7" target="_blank" rel="noreferrer" style={{ color: '#ff4a4a', textDecoration: 'none' }}>
                            Report Abuse
                        </a>
                        <span style={{ color: 'var(--border-color)' }}>/</span>
                        <Link href="/docs" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>
                            Terms of Project
                        </Link>
                    </div>

                    <a 
                        href="https://dsc.gg/brainlyhq" 
                        target="_blank" 
                        rel="noreferrer" 
                        style={{
                            width: '38px',
                            height: '38px',
                            borderRadius: '50%',
                            backgroundColor: '#ffffff',
                            border: '1px solid var(--border-color)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            textDecoration: 'none',
                            boxShadow: 'var(--shadow-subtle)',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <img src="/assets/discord_PNG3.png" alt="Discord" style={{ width: '20px', height: '20px', objectFit: 'contain', display: 'block' }} />
                    </a>
                </div>
            </div>
        </footer>
    );
}
