# Website redesign — stage 1

Development branch only. Do not deploy before review.

- Preserves all original pages and URLs, personal photographs and email contact.
- Introduces the selected Jonathan Voyages brand-kit SVG, shared navigation/footer, navy/gold/ivory/ocean palette, Montserrat body font and Playfair Display headings.
- French remains the default and the existing English/French switcher remains in place.
- Stage 2 will revise homepage content and four-specialty positioning. Stage 3 will add specialty pages. Contact form, verified host agency disclosures, privacy policy, language-specific URLs, SEO and live testing remain pending. Existing Google Form placeholder is not operational; do not publish this branch as final.

## Stage 2 — Homepage

- Repositions the business for all travellers, with four specialties, other travel services, bilingual hero and benefit copy, personal introduction and inquiry CTA.
- Retains existing five landing-page URLs. River and ocean cruise cards use topic-specific email links until dedicated pages are built in Stage 3. The incomplete form placeholder is replaced by email links; structured form remains Stage 4.
- Uses the existing owned photos and externally hosted, attributed CC-licensed illustrative images for this development preview; replace with optimized local copies or supplier-approved photography before launch. Remote image availability, privacy and brand suitability must be checked before publication.
- Homepage title, description, image alt text and email subjects now switch with the selected language. Separate crawlable language URLs and full SEO remain Stage 4.
- No publishing or DNS changes. Browser/device and inquiry delivery testing remain pending. Verify Nexion/TICO disclosures and supplier image approvals before deployment.

### Homepage slideshow refinement

- Replaced the single Positano hero photograph with the four existing specialty photographs in order: Disney, river cruises, ocean cruises and all-inclusive vacations.
- Changes automatically every five seconds, with gentle crossfades, bilingual captions and previous/next/pause/play controls. Manual navigation pauses autoplay. Autoplay suspends during hover, keyboard focus and hidden tabs; reduced-motion preference disables initial autoplay and animation.
- The first local photograph remains visible without JavaScript. Failed or not-yet-loaded images are skipped until available. The three externally hosted specialty photos and their existing credits remain in use; final image localization and browser testing are still pending.

## Intake form — development preview

- Bilingual form with travel preferences, contact details, optional children’s ages, validation, explicit inquiry consent and no sensitive documents or payment information.
- Default email-draft mode requires the visitor to send their own email; it does not claim a successful delivery. No data is stored in GitHub or localStorage.
- For direct delivery, owner creates a Formspree form, verifies recipient email, reviews provider terms/privacy and host-agency policy, and supplies the public https://formspree.io/f/... endpoint. Set TRAVEL_INTAKE_ENDPOINT in intake.js. The site then uses HTTPS POST with inline success/error handling. No secrets are required in the repository.
- Test with dummy data before publication, verify notification receipt and spam filtering, and finalize privacy disclosure/retention policy. The live website is unchanged by this preview.
