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

## Google Forms travel intake — development branch

- Replaces the temporary direct-email contact panel with the owner's two Google Forms responder links. One iframe follows the website language preference, with a direct-form link and email fallback.
- French is the static default. Switching languages replaces the embedded form; unfinished responses may be lost when switching. Google handles actual submissions and its own validation. No responses or spreadsheet/edit links are stored in GitHub.
- Content security policy permits framing docs.google.com only. The form links were corrected using the owner's exact copied responder URLs; anonymous access and email notification delivery have not been verified. Test both forms using dummy data and check private response sheets and notifications before publishing. Keep response-summary sharing disabled and spreadsheets private.

## Contact section refinement

- Replaces the embedded Google Forms iframe with a compact branded inquiry card, opening the appropriate public responder URL in a new tab using the website language preference. Direct email remains available. Removes the now-unneeded Google iframe permission from the page's content security policy. No Google Forms or response-sheet settings are changed. Verify both language links on desktop and mobile after deployment.

## Contact contrast and caching correction

- Replaced the two-column ivory panel with a single centered navy contact CTA, explicit high-contrast text, clear gold external inquiry button, direct email link and short privacy notice. Preserves both verified responder links and the language switcher. Added version parameters to the homepage CSS and script URLs so updated markup is not paired with stale cached assets. No embedded form or changes to Google Forms settings. Live visual verification remains pending.

## Stage 3 — Disney overview

- The homepage Disney specialty now links to a single bilingual overview, covering all six Disney park resorts, Disney Cruise Line, Aulani and Adventures by Disney. Existing parks and cruise landing pages remain accessible and link back to the overview. The overview uses the existing personal cruise photo and typography-led cards; additional supplier imagery, individual destination pages and booking-channel availability checks are deferred. Unbuilt destinations use the travel inquiry CTA. No change to Google Forms or other homepage category content. Browser visual testing and regulatory review remain pending.

## Disney category order refinement

- US Disney Parks (Walt Disney World and Disneyland), Disney Cruise Line, Aulani, Adventures by Disney, and International Parks (Paris, Tokyo, Hong Kong, Shanghai), in that order. Existing descriptions, inquiry links and destination pages are preserved. International Parks is the final destination category, followed by the combined-trip planning note.

## Logo refresh — December 17, 2026

- Replaced the header and footer logos on all seven HTML pages with the owner's supplied navy, gold, white and blue artwork, resized to 400 × 200 WebP for fast website display. Artwork is not redrawn; only resized and compressed. Header and footer backgrounds are matched to the image's navy tone. Previous SVG retained as an archive. Updated stylesheet version to avoid stale cached logo sizing. Live visual testing pending.

## Official Disney Site Builder pilot

- Owner-supplied https://www.disneytravelcenter.com/ec7bd1ed56/ embed used on a dedicated Walt Disney World page, with the existing site header/footer and bilingual external Google Forms inquiry CTA. The WDW overview card points to this page; Disneyland retains its existing parks page. Disney controls its embedded content and language. Only the exact Disney origin is allowed by the page CSP; no inline scripts or styles are required. External resize listener validates origin, source, payload and height. The direct Disney link remains available if framing fails. Actual Disney content, language, Canadian offers, resize behavior, mobile layout and Disney CTA destination still require live browser verification. No other Disney embeds are configured.

## Bilingual Disney Site Builder pilot

- Walt Disney World now uses the owner's French Site Builder embed by default and the English embed when English is selected. The shared language handler changes both the embedded URL and the external fallback link, resets height on language change and preserves the iframe title and existing origin/source-validated resize listener. Existing language preference and inquiry links are unchanged. French and English display and resize behavior require live browser testing.
