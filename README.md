# Garvit Arora’s portfolio

This Next.js App Router site uses TypeScript, locally bundled DM Sans and Caveat, and a portrait clipped with SVG. The home page and eight project pages are statically generated. The contact endpoint needs a Next.js server.

## Run locally

Use `npm ci` and `npm run dev`. Open http://localhost:3000. For the production preview run `npm run build` followed by `npm start`.

## Update the site

- Edit the profile, jobs, projects, skills and certifications under `src/data`. Check the introductory text in `src/app/page.tsx` when roles change.
- Update the public résumé in `scripts/generate-sanitized-resume.js` and regenerate it with `node scripts/generate-sanitized-resume.js`. Keep private contact details out of the public PDF.
- Punch is a browser-based résumé guide. It uses topic matching in `src/lib/guide.ts` and can follow up on the last project or internship. It reads the structured site data, so replacing the PDF alone won’t change its answers. Punch recognizes project titles, slugs and employer names automatically. Add optional keywords by slug or job ID and update the project icon mapping when adding work. Run `npm run test:guide` to check answers, follow-ups, links and email fallbacks.
- Conversation history stays in React state until the page is reloaded or changed. Visitors can choose to email a question. Only the question and reply address go into that flow.

## Email delivery

Punch sends a question and a reply address only after the visitor clicks Send to Garvit. The same-origin POST route at /api/contact validates both fields, checks a honeypot and applies a per-instance throttle. It sends only allowlisted fields to [FormSend](https://formsend.co/docs) in anonymous mode. The recipient comes from src/data/profile.ts. No sender keys are required. FormSend processes and stores submissions under its service terms and plan limits.

HTTP 202 means FormSend confirmed one email in its queue. The UI keeps the message available on errors. Confirm final delivery in the recipient mailbox. For higher traffic, add a hosting-level rate limit across instances.
