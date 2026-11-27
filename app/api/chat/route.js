import { NextResponse } from 'next/server';

export async function POST(request) {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
        return NextResponse.json(
            { error: 'GROQ_API_KEY is not configured in Vercel environment variables.' },
            { status: 500 }
        );
    }

    try {
        const body = await request.json();
        const { messages } = body;

        if (!messages || !Array.isArray(messages)) {
            return NextResponse.json(
                { error: 'Invalid messages array provided in request body.' },
                { status: 400 }
            );
        }

        const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey.trim()}`
            },
            body: JSON.stringify({
                model: 'llama-3.3-70b-versatile',
                messages: messages,
                temperature: 0.6,
                max_tokens: 800
            })
        });

        const data = await groqResponse.json();

        if (!groqResponse.ok) {
            return NextResponse.json(
                { error: data.error?.message || 'Groq API returned an error' },
                { status: groqResponse.status }
            );
        }

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json(
            { error: 'Internal Server Error: ' + error.message },
            { status: 500 }
        );
    }
}
