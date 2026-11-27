import Link from 'next/link';

export const metadata = {
    title: 'BrainlyHQ - Tools',
    description: 'A versatile suite of tools built for both our server members and staff.',
};

export default function ToolsPage() {
    const tools = [
        {
            title: 'Verify Moderator',
            desc: 'Instantly confirm the official identity, active role configurations, and server permissions of any BrainlyHQ staff member.',
            href: '/verify',
            isExternal: false,
            icon: (
                <svg style={{ width: '32px', height: '32px', color: 'var(--color-brainly-green)', marginBottom: '16px', display: 'block' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
            ),
        },
        {
            title: 'Discord Markdown',
            desc: 'Format announcements like a pro. Write your texts with live syntax highlighting and check how it looks on Discord chat.',
            href: '/markdown',
            isExternal: false,
            icon: (
                <svg style={{ width: '32px', height: '32px', color: 'var(--color-brainly-green)', marginBottom: '16px', display: 'block' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6"></polyline>
                    <polyline points="8 6 2 12 8 18"></polyline>
                </svg>
            ),
        },
        {
            title: 'Hex Palette',
            desc: 'Explore official core Design System colors of Brainly. View hexadecimal codes and copy colors with a single click.',
            href: '/palette',
            isExternal: false,
            icon: (
                <svg style={{ width: '32px', height: '32px', color: 'var(--color-brainly-green)', marginBottom: '16px', display: 'block' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="9" rx="1"></rect>
                    <rect x="14" y="3" width="7" height="5" rx="1"></rect>
                    <rect x="14" y="12" width="7" height="9" rx="1"></rect>
                    <rect x="3" y="16" width="7" height="5" rx="1"></rect>
                </svg>
            ),
        },
        {
            title: 'Brainly Creatives',
            desc: 'Official browser extension project designed to optimize workspace layout, styling features, and moderation workflow templates.',
            href: 'https://chromewebstore.google.com/detail/brainly-creatives/pgfbplkcnljoadikklfopgpdmehjhbic?hl=pl&utm_source=ext_sidebar',
            isExternal: true,
            icon: (
                <svg style={{ width: '32px', height: '32px', color: 'var(--color-brainly-green)', marginBottom: '16px', display: 'block' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                    <line x1="12" y1="22.08" x2="12" y2="12"></line>
                </svg>
            ),
        },
    ];

    return (
        <main className="tools-container" style={{ marginTop: '50px' }}>
            <h1 className="content-title" style={{ textAlign: 'center' }}>Community Utilities</h1>
            <p className="content-lead" style={{ textAlign: 'center', maxWidth: '750px', margin: '12px auto 0 auto' }}>
                A versatile suite of tools built for both our server members and staff. Designed to enhance your Discord experience, streamline formatting, and keep our community safe.
            </p>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '24px',
                marginTop: '40px',
                width: '100%',
                marginBottom: '50px',
            }}>
                {tools.map((tool) => {
                    const cardContent = (
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            height: '100%',
                            minHeight: '200px',
                            backgroundColor: 'var(--bg-secondary)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '16px',
                            padding: '28px 24px',
                            boxSizing: 'border-box',
                            transition: 'transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
                        }}>
                            <div>
                                {tool.icon}
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 8px 0' }}>
                                    {tool.title}
                                </h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.5, margin: 0 }}>
                                    {tool.desc}
                                </p>
                            </div>
                        </div>
                    );

                    if (tool.isExternal) {
                        return (
                            <a
                                key={tool.title}
                                href={tool.href}
                                target="_blank"
                                rel="noreferrer"
                                style={{ textDecoration: 'none', color: 'inherit' }}
                            >
                                {cardContent}
                            </a>
                        );
                    }

                    return (
                        <Link
                            key={tool.title}
                            href={tool.href}
                            style={{ textDecoration: 'none', color: 'inherit' }}
                        >
                            {cardContent}
                        </Link>
                    );
                })}
            </div>
        </main>
    );
}
