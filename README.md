# Garvit Arora’s portfolio

This Next.js App Router site uses TypeScript, locally bundled DM Sans and Caveat, and a portrait clipped with SVG. The home page and seven project pages are statically generated. The optional contact endpoint needs a Next.js server.

## Run locally

Use `npm ci` and `npm run dev`. Open http://localhost:3000. For the production preview run `npm run build` followed by `npm start`.

## Update the site

- Edit the profile, jobs, projects, skills and certifications under `src/data`. Check the introductory text in `src/app/page.tsx` when roles change.
- Update the public résumé in `scripts/generate-sanitized-resume.js` and regenerate it with `node scripts/generate-sanitized-resume.js`. Keep private contact details out of the public PDF.
- Pip is a browser-based résumé guide. It uses topic matching in `src/lib/guide.ts` and can follow up on the last project or internship. It reads the structured site data, so replacing the PDF alone won’t change its answers. Pip recognizes project titles, slugs and employer names automatically. Add optional keywords by slug or job ID and update the project icon mapping when adding work. Run `npm run test:guide` to check answers, follow-ups, links and email fallbacks.
- Conversation history stays in React state until the page is reloaded or changed. Visitors can choose to email a question. Only the question and optional reply address go into that flow.

## Email delivery

By default, the visitor opens a draft addressed to garvit286@gmail.com and sends it in their email app.

For direct sending from the chat, set both server environment variables before building and redeploying.

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | A Resend key with sending permission |
| `PORTFOLIO_FROM` | An authorized sender on a verified domain |

Use the hosting environment or a local `.env.local`. Keep credentials out of source control. The recipient comes from `src/data/profile.ts`. The visitor enters their reply email and clicks Send. If the request fails, the draft option remains available.

The contact route has basic per-instance throttling. For a public deployment with multiple instances, configure a hosting-level rate limit on POST /api/contact. Verify delivery using a test question after configuring the sender.
