import Link from 'next/link';

export const metadata = {
    title: "Why You'll Love Working Here - BrainlyHQ",
    description: "Discover what makes our independent development culture and internal ecosystem unique.",
};

export default function BenefitsPage() {
    return (
        <main className="content-section" style={{ marginTop: '50px' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 className="content-title">Why You&apos;ll Love Working Here</h1>
                <p className="content-lead" style={{ maxWidth: '750px', margin: '12px auto 0 auto' }}>
                    Discover what makes our independent development culture and internal ecosystem unique.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '24px',
                marginTop: '40px',
                marginBottom: '50px',
            }}>
                {/* Cultural Philosophy Banner */}
                <div style={{
                    gridColumn: 'span 2',
                    background: 'linear-gradient(135deg, rgba(61, 168, 10, 0.04) 0%, rgba(42, 72, 112, 0.08) 100%)',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    padding: '32px',
                    boxSizing: 'border-box',
                }}>
                    <h3 style={{
                        fontSize: '1.4rem',
                        fontWeight: 800,
                        marginBottom: '12px',
                        color: 'var(--text-primary)',
                    }}>
                        Impact Over Hierarchy ™
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1rem', margin: 0 }}>
                        Here, you won&apos;t waste energy chasing superficial corporate status or navigating complex ladders. Internally, our structural directory completely omits prefixes like Senior, Junior, Principal, or Director. Recognition within BrainlyHQ is anchored entirely to your initiative, execution speed, and ownership — your titles will never define the ultimate impact you can deliver around here.
                    </p>
                </div>

                {/* Small Teams & Collaboration */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    padding: '28px 24px',
                    boxSizing: 'border-box',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                        <svg style={{ width: '24px', height: '24px', color: 'var(--color-brainly-green)', flexShrink: 0 }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                            <circle cx="9" cy="7" r="4"></circle>
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                        </svg>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                            Small Independent Teams
                        </h3>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0, lineHeight: 1.6 }}>
                        We organize into compact, focused operational cells. By minimizing bureaucratic layers and unnecessary synchronization meetings, we grant every team member maximum speed to develop tools, ship system code, and secure environments without friction.
                    </p>
                </div>

                {/* Growth & Passion */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    padding: '28px 24px',
                    boxSizing: 'border-box',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                        <svg style={{ width: '24px', height: '24px', color: 'var(--color-brainly-green)', flexShrink: 0 }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                        </svg>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                            Cultivating Pure Passion
                        </h3>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0, lineHeight: 1.6 }}>
                        We are built by creators for creators. Whether you are tuning server automation rules, experimenting with regex definitions, or designing complex gamified token structures, you have the backing and freedom to turn your hobbies into main community features.
                    </p>
                </div>

                {/* Virtual Economy */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    padding: '28px 24px',
                    boxSizing: 'border-box',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                        <svg style={{ width: '24px', height: '24px', color: 'var(--color-brainly-green)', flexShrink: 0 }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10"></circle>
                            <circle cx="12" cy="12" r="7" strokeDasharray="2,2"></circle>
                            <path d="M10 8h2.5a2 2 0 0 1 0 4H10V8zm0 4h3a2 2 0 0 1 0 4H10v-4z" fill="currentColor" stroke="none"></path>
                        </svg>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                            BrainlyCoins Incentives
                        </h3>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0, lineHeight: 1.6 }}>
                        Get directly rewarded through our unique virtual community economy framework. Accumulate internal BrainlyCoins tokens by completing critical project milestones, tracking bugs, or assisting with onboarding to spend on ecosystem perks.
                    </p>
                </div>

                {/* Live Server Events */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    padding: '28px 24px',
                    boxSizing: 'border-box',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                        <svg style={{ width: '24px', height: '24px', color: 'var(--color-brainly-green)', flexShrink: 0 }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                            Ecosystem Events & Rallies
                        </h3>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0, lineHeight: 1.6 }}>
                        Gain full access to exclusive internal developer rallies, staff gaming tournaments, and collaborative group workshops. We focus heavily on celebrating project launches and connecting our decentralized network of contributors.
                    </p>
                </div>

                {/* Premium Tool Access */}
                <div style={{
                    gridColumn: 'span 2',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    padding: '28px 24px',
                    boxSizing: 'border-box',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                        <svg style={{ width: '24px', height: '24px', color: 'var(--color-brainly-green)', flexShrink: 0 }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                            <line x1="8" y1="21" x2="16" y2="21"></line>
                            <line x1="12" y1="17" x2="12" y2="21"></line>
                        </svg>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                            Full Premium Toolset Access
                        </h3>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0, lineHeight: 1.6 }}>
                        To maintain top-tier infrastructure efficiency, every engineer and moderator receives complete access to premium enterprise environments, advanced analytical tracking layout parameters, private repository setups, and tailored server utility configurations built directly into our custom internal extensions.
                    </p>
                </div>
            </div>
        </main>
    );
}
