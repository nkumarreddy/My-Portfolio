# Naveen's portfolio

A local React + TypeScript + Vite portfolio inspired by the supplied Glyph Fan Motion template. The original template license is preserved in `TEMPLATE-LICENSE`. This implementation uses CSS directly rather than requiring Tailwind; there is no Tailwind setup step.

## Run in VS Code

1. Open this folder: `C:\Users\nkred\Desktop\portfolio`.
2. Open **Terminal → New Terminal**.
3. Run:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the localhost URL printed in the terminal (usually http://localhost:5173). Keep the terminal running. Press Ctrl+C to stop. `npm.cmd` avoids Windows PowerShell script-policy errors with `npm.ps1`.

Node.js 22 LTS is a suitable runtime. If `npm.cmd` is not found, install Node.js and reopen VS Code.

## Check and build

```powershell
npm.cmd run build
npm.cmd run preview
```

The build performs TypeScript checks and creates `dist/`. Preview serves the built site locally; it does not deploy it.

## File guide

```text
portfolio/
  public/
    favicon.svg
    Naveen_Kumar_Resume.pdf
  src/
    components/
      ChatPanel.tsx       # Conversational AI interface
      ProjectArt.tsx      # Original CSS concept illustrations
    data/
      profile.ts         # Edit links, projects, skills, timeline here
    styles/
      globals.css        # Design, animation, responsive styles
    App.tsx              # Page sections and scroll interaction
    main.tsx             # React entry point
  index.html             # Page title and search/share description
  package.json
  package-lock.json
  tsconfig.json
  vite.config.ts
  TEMPLATE-LICENSE
```

## Update content

- Add or edit projects in `src/data/profile.ts`. The hero currently has three designed fan positions: keep three featured entries until extending that layout.
- Edit publication information in `src/App.tsx`.
- Replace `public/Naveen_Kumar_Resume.pdf` to update both resume links.
- AI facts are curated in `server/knowledge.json`; update them when profile facts change.
- The project visuals are labelled concept previews, not screenshots or verified app outputs. No personal photo is required. To use real screenshots, put them in `public/images/projects/` and replace the appropriate `ProjectArt` rendering with an accessible image.
- Fonts load from Google Fonts, with local system fallbacks. The site and illustrations do not depend on template-hosted images.

## Connect the AI guide (Groq or OpenRouter)

The chat now uses a server endpoint and sends the latest 12 conversation turns plus the new question, so the model can interpret follow-ups. `server/knowledge.json` holds the curated evidence. A new chat clears the local history; refreshing the page also clears it. Messages are sent to your chosen provider when you submit; the portfolio does not persist them on its own server.

Open `.env.local` in VS Code. It is already created with blank key fields and ignored by Git. For Groq:

```dotenv
AI_PROVIDER=groq
AI_MODEL=openai/gpt-oss-120b
GROQ_API_KEY=PASTE_YOUR_KEY_HERE
OPENROUTER_API_KEY=
```

For OpenRouter, change `AI_PROVIDER` to `openrouter`, enter an available model ID in `AI_MODEL`, and fill `OPENROUTER_API_KEY` instead. Choose a model your account can access. Stop and restart `npm.cmd run dev` after changing environment variables.

Do not paste secrets into chat, source files, or a public webpage. Never prefix secrets with `VITE_`. There is intentionally no public API-key input. Vite loads these variables only into its server-side middleware; the same handler is exported as a Vercel function in `api/chat.js`.

No key means the panel shows an honest offline state with project/contact links. With a key it offers follow-ups, loading status, retry, Markdown source links, and New chat. The prompt distinguishes verified source code from owner-provided descriptions and instructs the model to acknowledge unknowns. This reduces unsupported claims but is not a guarantee against model mistakes.

The endpoint validates message roles and lengths, has a 30-second provider timeout, rejects browser requests from another origin, and applies a per-process limit of 12 requests per minute per socket address. The limit is only a local/instance safeguard: before public deployment, add platform-level or shared-store rate limits and provider spend limits. A reverse proxy may group visitors under one socket address; do not treat this as durable user identification.

Run `npm.cmd test` for mocked provider contract tests. They verify history forwarding, input rejection, missing-key handling, provider error redaction, rate limiting, and provider routing; they do not verify live model quality. Live verification requires your key.

Provider references: [Groq compatibility](https://console.groq.com/docs/openai), [Groq models](https://console.groq.com/docs/models), [OpenRouter API](https://openrouter.ai/docs/api/reference/overview).

## New visual components

- `src/components/WelcomeIntro.tsx`: paper-plane entrance followed by pixel icons resolving into WELCOME. Runs once per browser tab session, has Skip intro, and respects reduced motion.
- `src/components/SocialFolders.tsx`: LinkedIn, GitHub, Gmail and LeetCode folders. Papers lift on hover or keyboard focus; touch users can tap the full folder link. Gmail uses a standard `mailto:` link to open the visitor's configured email app.
- `src/styles/enhancements.css`: welcome sequence, folder movement, and chat polish.
- `.env.example`: safe configuration template. `.env.local`: your local, ignored key fields.
- `server/chat.mjs`: shared server-only provider integration.
- `server/chat.test.mjs`: automated provider contract tests.
- `server/knowledge.json`: project knowledge and evidence limits; update this when projects change.
- `api/chat.js`: Vercel serverless endpoint entry point.

## Repository review (December 5, 2026)

Skylark's README, query engine and data processor were inspected through GitHub's public API. It uses keyword rules with Pandas aggregation, not an LLM query planner. The pipeline sum includes both Open and On Hold deals. The README describes a technical assignment for Skylark Drones, not employment there. Missing values and unsupported questions remain limitations.

The owner confirmed Chat with PDF and LLM Interview Evaluator are private. Their supplied URLs return 404 without authentication. Their knowledge currently comes from the supplied resume/screenshots; no source inspection is claimed. Additional owner explanations can be added without making the repositories public.

## Deployment stage

For a Vercel Git import, use the Vite framework preset, build command `npm run build`, and output directory `dist`. Keep the `api/` and `server/` directories in the deployed repository and set the server environment variables in Vercel. A static-only host cannot run the AI endpoint. This site uses hash anchors, so it needs no client-route rewrite. Check every project/demo/publication URL and mobile behavior before sharing. No deployment has been performed as part of this local build.

## Content still worth confirming

- Project ownership: identify solo work versus team/internship contributions.
- Replace the publication's supplied LinkedIn short links with canonical publisher and DOI URLs when available.
- Supply optional actual screenshots for the three projects.
- Supply selected certificate titles, issuers, dates, and public verification links before adding a certificates section.
- The resume PDF was copied unchanged. Its LinkedIn URL differs from the link supplied for this website; update the resume source before publishing if needed.

All achievements and technical project descriptions are based on the supplied resume, screenshots, and user information, rather than an independent source-code audit.
