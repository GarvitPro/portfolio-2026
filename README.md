# Garvit Arora’s portfolio

This Next.js App Router site uses TypeScript, locally bundled DM Sans and Caveat, and a portrait clipped with SVG. The home page and eight project pages are statically generated. The contact endpoint needs a Next.js server.

## Run locally

Use `npm ci` and `npm run dev`. Open http://localhost:3000. For the production preview run `npm run build` followed by `npm start`.

## Update the site

- Edit the profile, jobs, projects, skills and certifications under `src/data`. Check the introductory text in `src/app/page.tsx` when roles change.
- Update the public résumé in `scripts/generate-sanitized-resume.js` and regenerate it with `node scripts/generate-sanitized-resume.js`. Keep private contact details out of the public PDF.
- Punch is a browser-based résumé guide. It uses topic matching in `src/lib/guide.ts` and can follow up on the last project or internship. It reads the structured site data, so replacing the PDF alone won’t change its answers. Punch recognizes project titles, slugs and employer names automatically. Add optional keywords by slug or job ID and update the project icon mapping when adding work. Run `npm run test:guide` to check answers, follow-ups, links and email fallbacks.
- Conversation history stays in React state until the page is reloaded or changed. Visitors can choose to email a question. Only the question and reply address go into that flow.

## On-device AI

Punch loads the quantized MinishLab Potion-base-8M model (~8 MB) for semantic searches. It ranks portfolio evidence locally and returns curated text. No inference API or message quota is involved. Common questions and failed downloads use the built-in guide. Rebuild the model with node scripts/pack-punch.mjs followed by the path to the downloaded files from the revision in public/punch/NOTICE.txt.

## Email delivery

Verify garvit286@gmail.com at [Web3Forms](https://web3forms.com/). Set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY to its public form key in the hosting environment before building. This is the recipient alias, never use a secret or login token here. Redeploy and verify a uniquely marked submission in Gmail. With a key, the browser sends directly to Web3Forms. Without one, the existing /api/contact route forwards to FormSend and Punch warns about unreliable delivery. This route validates inputs, checks a honeypot and throttles requests per instance. FormSend stores submissions, which can be retrieved through its dashboard with the recipient email. Queued messages have failed to arrive in Gmail. Both flows preserve the question and provide a prefilled email link. Never auto-retry or submit to both services.
