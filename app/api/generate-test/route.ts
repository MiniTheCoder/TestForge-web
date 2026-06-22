import { NextRequest, NextResponse } from 'next/server';

// Set the runtime to Edge for maximum streaming performance and ultra-low latency
export const runtime = 'edge';

export async function POST(req: NextRequest) {
    try {
        // 1. Extract the GitHub token from the authorization header
        const authHeader = req.headers.get('authorization');
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return new NextResponse(JSON.stringify({ error: 'Unauthorized: Missing token' }), { status: 401 });
        }
        const githubToken = authHeader.split(' ')[1];

        // 2. Validate the token with GitHub's API server-side
        const githubUserResponse = await fetch('https://api.github.com/user', {
            headers: { Authorization: `Bearer ${githubToken}` }
        });
        
        if (!githubUserResponse.ok) {
            return new NextResponse(JSON.stringify({ error: 'Invalid authentication session' }), { status: 401 });
        }
        const githubData = await githubUserResponse.json();
        const githubId = githubData.id;

        // TODO: Query Firestore/Firebase Admin here to cross-reference githubId with Stripe sub status
        // const isSubscribed = await checkStripeSubscription(githubId);
        const isSubscribed = true; // Temporary mock for local validation

        if (!isSubscribed) {
            return new NextResponse(JSON.stringify({ error: 'Subscription required. Upgrade at testforge.com' }), { status: 403 });
        }

        // 3. Parse the incoming body from the extension
        const { codeContext, languageId, systemPrompt } = await req.json();

        // 4. Hit Mistral API with streaming enabled using your master key
        const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.MISTRAL_API_KEY}`
            },
            body: JSON.stringify({
                model: 'mistral-large-latest',
                messages: [
                    { 
                        role: 'system', 
                        content: systemPrompt || `You are TestForge, an expert unit testing AI. Your ONLY job is to write comprehensive, edge-case-tested unit tests for the provided code. Output ONLY the raw code for the test file. DO NOT include markdown formatting like \`\`\`typescript. DO NOT include any explanations.` 
                    },
                    { role: 'user', content: `Language: ${languageId}\n\n${codeContext}` }
                ],
                stream: true,
                temperature: 0.2
            })
        });

        // 5. Stream the response directly back to the VS Code client
        return new Response(response.body, {
            headers: {
                'Content-Type': 'text/event-stream',
                'Cache-Control': 'no-cache',
                'Connection': 'keep-alive'
            }
        });

    } catch (error: any) {
        return new NextResponse(JSON.stringify({ error: error.message }), { status: 500 });
    }
}
