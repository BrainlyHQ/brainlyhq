import Link from 'next/link';

export const metadata = {
    title: '404 - Page Not Found | BrainlyHQ',
    description: 'The requested page could not be located in the ecosystem.',
};

export default function NotFound() {
    return (
        <div style={{
            minHeight: '75vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '60px 24px',
            position: 'relative',
            textAlign: 'center',
        }}>
            <div style={{
                position: 'relative',
                zIndex: 2,
                maxWidth: '600px',
                width: '100%',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: '24px',
                padding: '48px 32px',
                boxShadow: 'var(--shadow-liquid)',
            }}>
                <h1 style={{
                    fontSize: '6.5rem',
                    fontWeight: 900,
                    lineHeight: 1,
                    margin: 0,
                    color: 'var(--color-brainly-green)',
                    textShadow: '0 0 35px rgba(61, 168, 10, 0.25)',
                }}>
                    404
                </h1>

                <h2 style={{
                    fontSize: '1.6rem',
                    fontWeight: 800,
                    margin: '16px 0 8px 0',
                    color: 'var(--text-primary)',
                }}>
                    Coordinates Out of Range
                </h2>

                <p style={{
                    fontSize: '0.95rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                    maxWidth: '440px',
                    margin: '0 auto 32px auto',
                }}>
                    The document, resource, or destination point you attempted to access does not exist or has been relocated within the ecosystem.
                </p>

                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link
                        href="/"
                        className="get-started-btn"
                        style={{ padding: '12px 24px', fontSize: '0.88rem' }}
                    >
                        <span>Return to Home</span>
                    </Link>

                    <Link
                        href="/products"
                        style={{
                            padding: '12px 20px',
                            borderRadius: 'var(--liquid-radius-pill)',
                            border: '1px solid var(--border-color)',
                            backgroundColor: 'var(--bg-primary)',
                            color: 'var(--text-primary)',
                            fontWeight: 700,
                            fontSize: '0.88rem',
                            textDecoration: 'none',
                        }}
                    >
                        Browse Products
                    </Link>
                </div>
            </div>
        </div>
    );
}
