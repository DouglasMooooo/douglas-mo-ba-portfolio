# Product Design QA

## Comparison target

- Source visual truth: `C:\Users\Douglas\.codex\generated_images\019f9437-b389-75b1-a9ca-cbe486105e03\call_JykXtbLrsuqi6ggw7xeFFb1u.png`
- Implementation screenshot: `C:\Users\Douglas\Documents\Codex\2026-07-24\referenced-chatgpt-conversation-this-is-untrusted\product-design-option2-implementation-desktop.png`
- Full-view comparison: `C:\Users\Douglas\Documents\Codex\2026-07-24\referenced-chatgpt-conversation-this-is-untrusted\product-design-option2-qa-comparison.png`
- Focused hero comparison: `C:\Users\Douglas\Documents\Codex\2026-07-24\referenced-chatgpt-conversation-this-is-untrusted\product-design-option2-qa-hero.png`
- Focused flagship comparison: `C:\Users\Douglas\Documents\Codex\2026-07-24\referenced-chatgpt-conversation-this-is-untrusted\product-design-option2-qa-flagships.png`
- Mobile implementation: `C:\Users\Douglas\Documents\Codex\2026-07-24\referenced-chatgpt-conversation-this-is-untrusted\product-design-option2-implementation-mobile.png`
- Desktop CSS viewport: 1440 × 1024
- Source pixels: 1487 × 1058
- Implementation pixels: 1425 × 1013 (viewport excluding browser scrollbar)
- Mobile CSS viewport: 390 × 844
- Density normalization: source and implementation were fitted independently to 1440 × 1024 for side-by-side comparison; no device frame or browser chrome was compared.
- State: homepage, default navigation state.

## Full-view comparison evidence

The implementation preserves the selected direction’s white analytical surface, deep-navy typography, teal interaction accents, restrained yellow proof marker, two-column hero, problem-to-decision sequence, two flagship evidence rows and recruiter-oriented facts. The production version uses real portfolio copy and working routes instead of the mock’s illustrative claims.

## Focused comparison evidence

- Hero: hierarchy, split composition, delivery sequence, primary resume action and compact navigation match the reference direction. The implementation uses simpler Heroicons and avoids the reference’s decorative circular icon backgrounds.
- Flagship rows: the same left-side case framing and right-side evidence taxonomy are preserved. The implementation intentionally uses shorter evidence statements to keep the real content readable and responsive.
- Typography: Plus Jakarta Sans and DM Sans provide the same modern analytical tone with stronger legibility for long portfolio copy.
- Spacing: the initial build was taller than the reference. Desktop hero and flagship spacing were reduced before the final capture so both tracks appear earlier in the page.
- Colors: navy, teal, white, pale neutral and a small yellow proof marker map closely to the source.
- Image quality: the target does not require photography or custom raster artwork. Standard UI symbols use the existing Heroicons library; no fake dashboards, CSS drawings or placeholder imagery were introduced.
- Copy: the reference’s incorrect “Australian Citizen” text was deliberately replaced with the user-confirmed `Temporary Graduate visa (subclass 485)` wording.

## Comparison history

### Pass 1

- [P2] Above-the-fold density was looser than the reference.
  - Evidence: the first capture showed a 535px hero and only one flagship track in the first viewport.
  - Fix: reduced large-screen hero and flagship vertical padding while retaining readable real-world copy.
- [P2] Secondary pages and shared components still used a heavier rounded-card system.
  - Evidence: About, Toolkit, Contact, project cards, project snapshot, UAT and Power BI evidence components retained repeated rounded containers.
  - Fix: changed primary surfaces to ruled rows, fine dividers and border-led evidence sections; preserved containers only where they express a real object or code block.

### Pass 2

- Post-fix evidence: final desktop, hero and flagship comparisons listed above.
- No actionable P0, P1 or P2 differences remain.

## Responsive and interaction checks

- Homepage, Projects, WMS and Power BI routes have no global horizontal overflow at 390px.
- Wide Power BI tables and code retain local horizontal scrolling.
- Mobile navigation opens and closes, exposes the main routes and reports the correct `aria-expanded` state.
- Resume links resolve to `/Douglas-Mo-Resume.pdf`.
- About retains AUD 1.8 million and subclass 485 wording.
- Browser console: no errors or warnings during tested routes.
- TypeScript, ESLint and production build passed.

## Follow-up polish

- [P3] The generated reference compresses two full flagship rows into one 1024px image. The implementation lets the second row begin below the fold to maintain readable production copy and accessible type sizes.

## Final result

final result: passed
