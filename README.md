# Garvit Arora’s portfolio

This Next.js App Router site uses TypeScript, locally bundled DM Sans and Caveat, and a portrait clipped with SVG. The home page and eight project pages are statically generated.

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

Punch submits the question and reply address directly to Web3Forms only after a visitor explicitly opens Contact, reviews a message and clicks Send to Garvit. Regular questions and missing information never open a form automatically. The review can show a résumé answer before the visitor sends. A client-side check rejects empty or greeting-only messages and a one-minute cooldown limits repeat clicks after acceptance. These checks help with accidental submissions, and can be bypassed by a direct API client. The public form ID in src/lib/contact.ts routes submissions to garvit286@gmail.com. To change the recipient, override NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY with a verified public form ID and rebuild. Never put a secret API credential here.

Web3Forms acceptance is distinct from inbox delivery. Verify changes by sending a unique message through Punch and checking Gmail for the same text. On errors, Punch keeps the draft and offers a prefilled email link. Avoid automatic retries because a timeout may occur after acceptance.
