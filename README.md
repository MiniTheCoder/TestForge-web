# TestForge Web (SaaS Hub)

TestForge Web is the secure Next.js backend and marketing hub for the TestForge VS Code Extension. 
It serves as a middleman proxy to securely stream AI completions without exposing master API keys to the client.

## Architecture
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS (Glassmorphism UI)
- **Proxy Server:** Edge Runtime API Route (`/api/generate-test`)
- **Authentication:** GitHub OAuth token validation

## Running Locally

1. Create a `.env.local` file in the root directory:
   ```env
   MISTRAL_API_KEY=your_actual_key_here
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

The landing page will be available at `http://localhost:3000`, and the secure streaming API proxy will be listening at `/api/generate-test`.

## Security Model
The VS Code extension uses native `vscode.authentication` to grab a GitHub token. It sends this token to the Next.js API route. The server validates the token directly with GitHub's servers. If valid, the server forwards the code context to Mistral/OpenAI using the master environment key, and pipes the Server-Sent Events (SSE) stream back to the IDE.
