import Link from 'next/link';

export const metadata = {
    title: 'BrainlyHQ - Documentation',
    description: 'Access official server parameters, read our system design details, and download historical consolidated server reports.',
};

export default function DocsPage() {
    const categories = [
        {
            categoryTitle: 'Rules & System Design',
            files: [
                {
                    name: 'BRAINLYHQ ECOSYSTEM REGULATIONS.pdf',
                    url: '/assets/BRAINLYHQ ECOSYSTEM REGULATIONS.pdf',
                    type: 'PDF',
                },
                {
                    name: 'LIST OF CHANCES & RULES.pdf',
                    url: '/assets/LIST OF CHANCES & RULES.pdf',
                    type: 'PDF',
                },
                {
                    name: 'BRAINLY SPEECH INSTRUCTIONS.pdf',
                    url: '/assets/BRAINLY SPEECH INSTRUCTIONS.pdf',
                    type: 'PDF',
                },
            ],
        },
        {
            categoryTitle: 'Consolidated Monthly Reports',
            files: [
                {
                    name: 'CONSOLIDATED REPORT FOR JUNE - DISCORD.pdf',
                    url: '/assets/CONSOLIDATED REPORT FOR JUNE - DISCORD.pdf',
                    type: 'PDF',
                },
                {
                    name: 'CONSOLIDATED REPORT FOR MAY - DISCORD.pdf',
                    url: '/assets/CONSOLIDATED REPORT FOR MAY - DISCORD.pdf',
                    type: 'PDF',
                },
                {
                    name: 'CONSOLIDATED REPORT FOR APRIL - DISCORD.pdf',
                    url: '/assets/CONSOLIDATED REPORT FOR APRIL - DISCORD.pdf',
                    type: 'PDF',
                },
                {
                    name: 'CONSOLIDATED REPORT FOR MARCH - DISCORD.pdf',
                    url: '/assets/CONSOLIDATED REPORT FOR MARCH - DISCORD.pdf',
                    type: 'PDF',
                },
                {
                    name: 'CONSOLIDATED REPORT FOR FEBRUARY - DISCORD.pdf',
                    url: '/assets/CONSOLIDATED REPORT FOR FEBRUARY - DISCORD.pdf',
                    type: 'PDF',
                },
                {
                    name: 'CONSOLIDATED REPORT FOR JANUARY - DISCORD.pdf',
                    url: '/assets/CONSOLIDATED REPORT FOR JANUARY - DISCORD.pdf',
                    type: 'PDF',
                },
                {
                    name: 'CONSOLIDATED REPORT FOR 2025 - DISCORD.pdf',
                    url: '/assets/CONSOLIDATED REPORT FOR 2025 - DISCORD.pdf',
                    type: 'PDF',
                },
            ],
        },
        {
            categoryTitle: 'Management Updates & Archive',
            files: [
                {
                    name: 'MANAGEMENT BLOG - JULY.pdf',
                    url: '/assets/MANAGEMENT BLOG - JULY.pdf',
                    type: 'PDF',
                },
                {
                    name: 'MANAGMENT BLOG 19.04.2026.pdf',
                    url: '/assets/MANAGMENT BLOG 19.04.2026.pdf',
                    type: 'PDF',
                },
            ],
        },
    ];

    return (
        <main className="support-page-wrapper" style={{ marginTop: '50px' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 className="content-title">Documentation & Archives</h1>
                <p className="content-lead" style={{ maxWidth: '750px', margin: '12px auto 0 auto' }}>
                    Access official server parameters, read our system design details, and download historical consolidated server reports.
                </p>
            </div>

            <div style={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: '20px',
                padding: '36px',
                boxShadow: 'var(--shadow-subtle)',
            }}>
                <h3 style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '24px',
                    fontSize: '1.4rem',
                    color: 'var(--text-primary)',
                    margin: '0 0 24px 0',
                }}>
                    <svg style={{ width: '24px', height: '24px', color: 'var(--color-brainly-green)' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="16" y1="13" x2="8" y2="13"></line>
                        <line x1="16" y1="17" x2="8" y2="17"></line>
                    </svg>
                    Official Files
                </h3>

                {categories.map((cat, idx) => (
                    <div key={cat.categoryTitle} style={{ marginTop: idx === 0 ? 0 : '32px' }}>
                        <h4 style={{
                            fontSize: '0.95rem',
                            fontWeight: 700,
                            color: 'var(--text-secondary)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            marginBottom: '14px',
                            borderBottom: '1px solid var(--border-color)',
                            paddingBottom: '6px',
                        }}>
                            {cat.categoryTitle}
                        </h4>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {cat.files.map((file) => (
                                <a
                                    key={file.name}
                                    href={file.url}
                                    download
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        padding: '14px 18px',
                                        backgroundColor: 'var(--bg-primary)',
                                        border: '1px solid var(--border-color)',
                                        borderRadius: '10px',
                                        textDecoration: 'none',
                                        color: 'inherit',
                                        transition: 'all 0.2s ease',
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <svg style={{ width: '20px', height: '20px', color: 'var(--color-brainly-green)', flexShrink: 0 }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                            <polyline points="14 2 14 8 20 8"></polyline>
                                        </svg>
                                        <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                                            {file.name}
                                        </span>
                                    </div>
                                    <span style={{
                                        fontSize: '0.75rem',
                                        fontWeight: 700,
                                        color: 'var(--text-secondary)',
                                        backgroundColor: 'var(--bg-secondary)',
                                        padding: '4px 10px',
                                        borderRadius: '6px',
                                        border: '1px solid var(--border-color)',
                                    }}>
                                        {file.type}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
