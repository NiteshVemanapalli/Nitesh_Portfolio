# Portfolio — Nitesh Kumar Vemanapalli

A single-page portfolio built with **React 19 + Vite + Tailwind CSS v4**, with an
LLM-backed "Ask me anything" widget that answers questions about your background.

---

## Run it locally

```bash
npm install
npm run dev          # http://localhost:5173
```

In local dev there is no `/api/chat` route, so the chat widget silently falls
back to the canned answers in `src/content.js`. Everything else works.

To exercise the real chat locally, use the Vercel CLI instead:

```bash
npm i -g vercel
vercel dev
```

---

## Editing the content

**`src/content.js` is the only file you need to touch.** Every section reads
from it — bio, projects, experience, skills, education, publications, the chat's
suggested questions, and the offline fallback answers. The serverless chat
endpoint builds its system prompt from the same file, so the assistant stays in
sync automatically.

Search the file for `TODO` — there are three:

| What | Where |
| --- | --- |
| GitHub URL | `profile.links.github` |
| LinkedIn URL | `profile.links.linkedin` |
| Project repo/demo links | `projects[].links` |

Other things worth knowing:

- **Resume** — replace `public/resume.pdf`. The nav and footer link to it.
- **Publications** — the Research section renders only when `publications` is
  non-empty, so it's hidden right now.
- **Theme** — dark/light both ship. It follows the OS preference on first visit
  and remembers the toggle after that. Colors live at the top of `src/index.css`
  as CSS variables; change `--accent` to re-skin the whole site.
- **Fonts** — Instrument Serif (display), Inter (body), JetBrains Mono (labels),
  loaded from Google Fonts in `index.html`.

---

## Deploying

### Option A — Vercel (recommended; the chat works)

1. Push this folder to a GitHub repo.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
   The Vite preset is detected automatically; no build settings to change.
3. **Settings → Environment Variables**, add:

   | Name | Value |
   | --- | --- |
   | `ANTHROPIC_API_KEY` | your key from [console.anthropic.com](https://console.anthropic.com) |
   | `CHAT_MODEL` *(optional)* | defaults to `claude-sonnet-5` |

4. Redeploy. `api/chat.js` runs as an Edge Function and streams replies.

> The API key lives only on the server. Never move it into a `VITE_`-prefixed
> variable — those are compiled into the browser bundle.

**If the chat returns fallback answers on a live deploy**, check the function
logs in Vercel. The most common cause is a model ID your account can't reach;
`curl https://api.anthropic.com/v1/models -H "x-api-key: $KEY" -H "anthropic-version: 2023-06-01"`
lists what's available, then set `CHAT_MODEL` accordingly.

### Option B — GitHub Pages (static; chat runs offline)

GitHub Pages can't run the serverless function, so the chat uses the keyword
answers in `src/content.js`. Everything else is identical.

A workflow is included at `.github/workflows/deploy-pages.yml`. To use it:

1. Edit `VITE_BASE_PATH` in that file to match your repo name
   (e.g. `/My-Portfolio/`). Skip this if you're deploying to
   `<username>.github.io`.
2. Push to `main`.
3. Repo **Settings → Pages → Source: GitHub Actions**.

---

## Cost note on the chat

Each question sends the system prompt (~1.5k tokens) plus up to 10 turns of
history and caps the reply at 400 tokens. That's fractions of a cent per
question, but the endpoint is public — if the site ever gets real traffic,
add rate limiting (Vercel KV or Upstash) before you leave it running unattended.

---

## Project layout

```
api/chat.js              Edge function → Anthropic API (streams plain text)
public/resume.pdf        Linked from the nav and footer
src/content.js           ← all copy and data lives here
src/index.css            Design tokens, base styles, animations
src/App.jsx              Section order
src/components/
  Nav.jsx                Sticky header, active-section underline, theme toggle, mobile sheet
  Hero.jsx               Rotating greeting, intro, highlight stats
  Chat.jsx               Ask-me-anything widget with streaming + offline fallback
  Work.jsx               Project list
  Experience.jsx         Timeline
  About.jsx              Strengths, toolkit, education
  Research.jsx           Publications (hidden when empty)
  Contact.jsx            Footer
src/hooks/useReveal.js   Scroll-reveal + active-section observers
```
