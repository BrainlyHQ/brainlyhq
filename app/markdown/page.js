'use client';

import { useState } from 'react';

export default function MarkdownPage() {
    const [markdownText, setMarkdownText] = useState(
`# BrainlyHQ Announcement
Hey everyone! Welcome to our **official** markdown sandbox.

- Here is a bullet point
- Support for *italics*, __underlines__, and ~~strikethrough~~
- You can also hide text with ||spoilers||

> This is a quote block with important information.

\`\`\`js
// Code block preview
const status = "operational";
console.log("BrainlyHQ online:", status);
\`\`\`
`
    );

    const escapeHTML = (str) => {
        return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    };

    const parseMarkdown = (text) => {
        if (!text || text.trim() === "") return "<em>No message typed...</em>";

        let escaped = escapeHTML(text);

        // Code blocks
        const codeBlocks = [];
        escaped = escaped.replace(/```([\s\S]*?)```/g, (match, code) => {
            const id = `__CODE_BLOCK_${codeBlocks.length}__`;
            codeBlocks.push(`<pre style="background:#2b2d31; border:1px solid #1e1f22; border-radius:6px; padding:12px; font-family:monospace; font-size:0.85rem; color:#f2f3f5; margin:8px 0; overflow-x:auto;"><code>${code.trim()}</code></pre>`);
            return id;
        });

        // Inline code
        const inlineCodes = [];
        escaped = escaped.replace(/`([^`\n]+?)`/g, (match, code) => {
            const id = `__INLINE_CODE_${inlineCodes.length}__`;
            inlineCodes.push(`<code style="background:#2b2d31; border-radius:4px; padding:2px 6px; font-family:monospace; font-size:0.85rem; color:#f2f3f5;">${code}</code>`);
            return id;
        });

        let lines = escaped.split('\n');
        let resultLines = [];

        for (let i = 0; i < lines.length; i++) {
            let line = lines[i];
            let trimmed = line.trim();

            if (trimmed === '_ _') {
                resultLines.push('<div style="height:12px;"></div>');
                continue;
            }

            if (line.startsWith('# ')) {
                resultLines.push(`<h1 style="font-size:1.4rem; font-weight:800; color:#ffffff; margin:12px 0 6px 0;">${line.substring(2)}</h1>`);
                continue;
            } else if (line.startsWith('## ')) {
                resultLines.push(`<h2 style="font-size:1.2rem; font-weight:700; color:#ffffff; margin:10px 0 4px 0;">${line.substring(3)}</h2>`);
                continue;
            } else if (line.startsWith('### ')) {
                resultLines.push(`<h3 style="font-size:1.05rem; font-weight:700; color:#ffffff; margin:8px 0 4px 0;">${line.substring(4)}</h3>`);
                continue;
            }

            if (line.startsWith('&gt; ')) {
                resultLines.push(`
                    <div style="display:flex; gap:10px; margin:6px 0;">
                        <div style="width:4px; background:#4e5058; border-radius:4px;"></div>
                        <div style="color:#dbdee1;">${line.substring(5)}</div>
                    </div>
                `);
                continue;
            }

            if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                resultLines.push(`<li style="margin-left:20px; color:#dbdee1;">${trimmed.substring(2)}</li>`);
                continue;
            }

            // Inline formatting
            let formattedLine = line
                .replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/\*(.*?)\*/g, '<em>$1</em>')
                .replace(/__(.*?)__/g, '<u>$1</u>')
                .replace(/~~(.*?)~~/g, '<del>$1</del>')
                .replace(/\|\|(.*?)\|\|/g, '<span style="background:#2b2d31; color:transparent; padding:2px 6px; border-radius:4px; cursor:pointer;" onclick="this.style.color=\'#dbdee1\'; this.style.background=\'#383a40\';">$1</span>');

            resultLines.push(formattedLine ? `<div>${formattedLine}</div>` : '<div style="height:8px;"></div>');
        }

        let finalHtml = resultLines.join('');

        codeBlocks.forEach((block, idx) => {
            finalHtml = finalHtml.replace(`__CODE_BLOCK_${idx}__`, block);
        });

        inlineCodes.forEach((inline, idx) => {
            finalHtml = finalHtml.replace(`__INLINE_CODE_${idx}__`, inline);
        });

        return finalHtml;
    };

    const insertSyntax = (before, after = '') => {
        setMarkdownText((prev) => `${prev}${before}${after}`);
    };

    return (
        <main className="markdown-page-wrapper" style={{ marginTop: '50px' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 className="content-title">Discord Markdown Sandbox</h1>
                <p className="content-lead" style={{ maxWidth: '750px', margin: '12px auto 0 auto' }}>
                    Preview formatting exactly how it renders inside Discord channels with live syntax parsing.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                gap: '24px',
                marginBottom: '40px',
            }}>
                {/* Editor Panel */}
                <div style={{
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    minHeight: '520px',
                }}>
                    {/* Toolbar */}
                    <div style={{
                        backgroundColor: 'var(--bg-primary)',
                        borderBottom: '1px solid var(--border-color)',
                        padding: '10px 16px',
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '6px',
                    }}>
                        <button onClick={() => insertSyntax('**', '**')} style={{ background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '6px 10px', fontWeight: 800, cursor: 'pointer', fontSize: '0.8rem' }}>B</button>
                        <button onClick={() => insertSyntax('*', '*')} style={{ background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '6px 10px', fontStyle: 'italic', cursor: 'pointer', fontSize: '0.8rem' }}>I</button>
                        <button onClick={() => insertSyntax('__', '__')} style={{ background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '6px 10px', textDecoration: 'underline', cursor: 'pointer', fontSize: '0.8rem' }}>U</button>
                        <button onClick={() => insertSyntax('~~', '~~')} style={{ background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '6px 10px', textDecoration: 'line-through', cursor: 'pointer', fontSize: '0.8rem' }}>S</button>
                        <button onClick={() => insertSyntax('`', '`')} style={{ background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '6px 10px', fontFamily: 'monospace', cursor: 'pointer', fontSize: '0.8rem' }}>&lt;/&gt;</button>
                        <button onClick={() => insertSyntax('```\n', '\n```')} style={{ background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '6px 10px', cursor: 'pointer', fontSize: '0.8rem' }}>Block</button>
                        <button onClick={() => insertSyntax('> ')} style={{ background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '6px 10px', cursor: 'pointer', fontSize: '0.8rem' }}>Quote</button>
                        <button onClick={() => insertSyntax('||', '||')} style={{ background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '6px 10px', cursor: 'pointer', fontSize: '0.8rem' }}>Spoiler</button>
                        <button onClick={() => insertSyntax('# ')} style={{ background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '6px 10px', cursor: 'pointer', fontSize: '0.8rem' }}>H1</button>
                        <button onClick={() => insertSyntax('## ')} style={{ background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '6px 10px', cursor: 'pointer', fontSize: '0.8rem' }}>H2</button>
                    </div>

                    <textarea
                        value={markdownText}
                        onChange={(e) => setMarkdownText(e.target.value)}
                        placeholder="Write Discord markdown here..."
                        style={{
                            width: '100%',
                            flex: 1,
                            border: 'none',
                            background: 'transparent',
                            color: 'var(--text-primary)',
                            fontFamily: 'monospace',
                            fontSize: '0.95rem',
                            padding: '20px',
                            resize: 'none',
                            outline: 'none',
                            lineHeight: 1.6,
                            boxSizing: 'border-box',
                        }}
                    />
                </div>

                {/* Discord Preview Panel */}
                <div style={{
                    backgroundColor: '#313338',
                    border: '1px solid #1e1f22',
                    borderRadius: '16px',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    overflowY: 'auto',
                    minHeight: '520px',
                    color: '#dbdee1',
                    boxSizing: 'border-box',
                }}>
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            overflow: 'hidden',
                            backgroundColor: '#2b2d31',
                            flexShrink: 0,
                        }}>
                            <img src="/assets/BRAINLYHQ LOGO.png" alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                        </div>

                        <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                <span style={{ color: '#f2f3f5', fontWeight: 700, fontSize: '0.95rem' }}>BrainlyHQ Bot</span>
                                <span style={{ background: '#5865F2', color: '#ffffff', fontSize: '0.65rem', fontWeight: 800, padding: '1px 5px', borderRadius: '4px' }}>APP</span>
                                <span style={{ color: '#949ba4', fontSize: '0.72rem' }}>Today at 12:00 PM</span>
                            </div>

                            <div
                                style={{ fontSize: '0.95rem', lineHeight: 1.45, wordBreak: 'break-word' }}
                                dangerouslySetInnerHTML={{ __html: parseMarkdown(markdownText) }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
