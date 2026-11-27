'use client';

import { useState } from 'react';

export default function PalettePage() {
    const [toastMessage, setToastMessage] = useState(null);

    const copyColor = (hex, name) => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(hex);
        }
        setToastMessage(`Copied ${name} (${hex}) to clipboard!`);
        setTimeout(() => {
            setToastMessage(null);
        }, 2200);
    };

    const paletteGroups = [
        {
            category: 'Brand & Highlights',
            colors: [
                { hex: '#99EE60', name: 'Brainly Neon Green' },
                { hex: '#3DA80A', name: 'Brainly Deep Green' },
                { hex: '#2A4870', name: 'Brainly Navy Blue' },
                { hex: '#00204A', name: 'Midnight Dark Blue' },
            ]
        },
        {
            category: 'Green Spectrum',
            colors: [
                { hex: '#E3F7E3', name: 'Green 10' },
                { hex: '#BCEBB9', name: 'Green 20' },
                { hex: '#60D158', name: 'Green 40' },
                { hex: '#13A10E', name: 'Green 60' },
                { hex: '#0B6B08', name: 'Green 80' },
            ]
        },
        {
            category: 'Yellow Spectrum',
            colors: [
                { hex: '#FFF5D1', name: 'Yellow 10' },
                { hex: '#FFE6A3', name: 'Yellow 20' },
                { hex: '#FFDC4D', name: 'Yellow 40' },
                { hex: '#FFD11A', name: 'Yellow 60' },
                { hex: '#A68500', name: 'Yellow 80' },
            ]
        },
        {
            category: 'Peach & Orange Spectrum',
            colors: [
                { hex: '#FFE0CC', name: 'Peach 10' },
                { hex: '#FFBC9E', name: 'Peach 20' },
                { hex: '#FF9454', name: 'Peach 40' },
                { hex: '#FF7B24', name: 'Peach 60' },
                { hex: '#BF4300', name: 'Peach 80' },
            ]
        },
        {
            category: 'Red Spectrum',
            colors: [
                { hex: '#FCEBEB', name: 'Red 10' },
                { hex: '#F7C8C8', name: 'Red 20' },
                { hex: '#EB5E5E', name: 'Red 40' },
                { hex: '#E02424', name: 'Red 60' },
                { hex: '#9B1C1C', name: 'Red 80' },
            ]
        },
        {
            category: 'Neutrals & Slate',
            colors: [
                { hex: '#FFFFFF', name: 'White' },
                { hex: '#F5F8FA', name: 'Slate Lightest' },
                { hex: '#D3D3D3', name: 'Slate Light' },
                { hex: '#5A6B7C', name: 'Slate Medium' },
                { hex: '#323C47', name: 'Slate Dark' },
                { hex: '#1A1A1A', name: 'Black Text' },
            ]
        }
    ];

    return (
        <main className="palette-container" style={{ marginTop: '50px' }}>
            <h1 className="content-title" style={{ textAlign: 'center' }}>Brainly Hex Palette</h1>
            <p className="content-lead" style={{ textAlign: 'center', maxWidth: '750px', margin: '12px auto 0 auto' }}>
                Welcome to the centralized asset interface. Explore the comprehensive core spectrum, typography standards, and brand gradients derived directly from the official Brainly Design System specifications. Instantly copy any hexadecimal color code to your system clipboard with a single click.
            </p>

            {paletteGroups.map((group) => (
                <div key={group.category} style={{ marginTop: '40px' }}>
                    <h2 style={{
                        fontSize: '1.05rem',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        color: 'var(--text-secondary)',
                        marginBottom: '16px',
                        borderBottom: '1px solid var(--border-color)',
                        paddingBottom: '8px',
                    }}>
                        {group.category}
                    </h2>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                        gap: '20px',
                    }}>
                        {group.colors.map((color) => (
                            <div
                                key={color.hex + color.name}
                                onClick={() => copyColor(color.hex, color.name)}
                                style={{
                                    backgroundColor: 'var(--bg-secondary)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                    cursor: 'pointer',
                                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                                }}
                            >
                                <div style={{
                                    height: '110px',
                                    width: '100%',
                                    backgroundColor: color.hex,
                                    borderBottom: '1px solid var(--border-color)',
                                }} />
                                <div style={{ padding: '12px 16px', textAlign: 'left' }}>
                                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '2px' }}>
                                        {color.name}
                                    </div>
                                    <div style={{
                                        fontFamily: 'monospace',
                                        fontSize: '0.8rem',
                                        color: 'var(--text-secondary)',
                                        fontWeight: 600,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                    }}>
                                        <span>{color.hex}</span>
                                        <svg style={{ width: '14px', height: '14px', opacity: 0.6 }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}

            {/* TOAST NOTIFICATION */}
            {toastMessage && (
                <div style={{
                    position: 'fixed',
                    bottom: '40px',
                    right: '30px',
                    backgroundColor: '#111214',
                    color: '#ffffff',
                    padding: '14px 24px',
                    borderRadius: '10px',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
                    border: '1px solid var(--color-brainly-green)',
                    zIndex: 99999,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                }}>
                    <span style={{ width: '8px', height: '8px', backgroundColor: 'var(--color-brainly-green)', borderRadius: '50%' }}></span>
                    <span>{toastMessage}</span>
                </div>
            )}
        </main>
    );
}
