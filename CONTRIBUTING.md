# Contributing to credential-stack-review

Thank you for considering a contribution. The most valuable contributions are: new product data, corrections to existing data, French translations, and improvements to the build pipeline.

## How to contribute

### Option 1 — File an issue (easiest)

Use one of the four issue templates:

- **Tool suggestion** — propose a product to add
- **Tool correction** — flag pricing changes, breach disclosures, renaming, factual errors
- **Translation fix** — improve French translations
- **Bug report** — site issue or rendering problem

No coding required. The editor will work the issue and credit you in the release notes.

### Option 2 — Pull request

For larger contributions (new products, build improvements, content translations), open a PR.

#### Adding a new product

A complete product addition touches two files:

**1. `src/data.js` — append a `PRODUCTS.push({ ... })` block** with these required fields:

```javascript
PRODUCTS.push({
  id: "vendor_product_tier",          // snake_case unique ID
  name: "Vendor Product Name (Tier)",
  layer: "L1",                        // L1 through L6
  type: "Cloud SaaS",                 // or "SH on-prem", "SH OSS Free", "Cloud Free", etc.
  vendor: "Vendor Name",
  vendor_loc: "City, Country",        // e.g., "San Francisco, CA, USA"
  cost_year_cad: 360,                 // CAD/year baseline (use representative tier)
  cost_per_user_mo_usd: 3.00,
  free: "yes" | "no" | "limited (description)",
  free_note: "details about the free tier",
  free_limitations: [],               // array of limitation strings
  free_unlock: "details about paid tier upgrade",
  self_host: "yes" | "no" | "limited",
  oss: "yes (license)" | "no",
  // ... mobile, browsers, mfa_methods, entra_sso, scim, ...
  // see existing entries for the complete field set
  use_case: "Concise recommendation for who should pick this"
});
```

**2. `src/enrich.js` — append a `V9_ENRICHMENT` entry** with editor evaluation:

```javascript
V9_ENRICHMENT.vendor_product_tier = {
  editor_score: 4,                                          // 1-5 stars
  editor_reasoning: {
    en: "Why this gets a 4. What it does well, what's weak.",
    fr: "TODO_FR"                                           // translation placeholder
  },
  // ... year_founded, g2_rating, mobile_ios, mobile_android, ...
  // CISSP-aligned fields (required as of v9):
  zero_knowledge_arch: "yes" | "no" | "partial" | "—",
  kdf_algorithm: "PBKDF2-SHA256 600k" | "Argon2id" | "—",
  post_quantum_ready: "yes" | "announced" | "roadmap" | "no" | "n/a",
  hsm_key_custody: "software" | "FIPS 140-2 L3" | "...",
  source_availability: "Open (Apache 2.0)" | "Proprietary" | "...",
  pentest_cadence: "Annual public (Cure53)" | "Annual" | "—",
  bug_bounty: "HackerOne" | "Bugcrowd" | "Private" | "—",
  dynamic_secrets: "yes" | "n/a",
  session_recording: "yes" | "no",
  pam_capable: "Yes (full PAM)" | "Partial (...)" | "no",
};
```

#### Submitting a French translation

The simplest path is improving an existing translation:

1. Open `src/i18n/fr.json`
2. Find the key you want to improve
3. Submit a PR with the improvement and rationale (Quebec French vs International French, register, etc.)

For markdown content translation, create the matching file in `src/content/fr/`. Translations should be Quebec French (not International / European French). Notable conventions:

- Currency: `5 $` or `5 $ CAD` (space before $, not "$5")
- Anglicisms allowed where standard in Quebec tech vocabulary ("courriel" preferred over "email", but "infonuagique" is fine for cloud)
- "vous" (formal) is the default register, not "tu"

#### Build pipeline improvements

The build pipeline is `src/build.py` (Python 3, `markdown` library). PRs welcome for:

- Better markdown extension support (footnotes, definition lists, etc.)
- Performance optimization for large rebuilds
- Watch mode for dev preview
- HTML minification or asset optimization

## Code style

- **JavaScript** — vanilla ES2015+, no transpilation, no framework. Browser-native APIs only.
- **CSS** — single `<style>` block in `index.html`, CSS variables for theming, mobile-first responsive.
- **Python** — PEP 8, type hints encouraged for new functions.
- **Markdown** — H1 for the file title, H2 for sections. Avoid em-dashes in copy (use commas or hyphens).

## Editorial standards

The report's voice is **opinionated but evenhanded**. When evaluating products:

- Use specific numbers (pricing, dates, breach details) when available
- Acknowledge limitations of your own analysis ("this evaluation doesn't capture X")
- Don't be afraid to give a 2-star score with clear reasoning
- Don't give 5-star scores reflexively to popular products — make the case
- For products with public breaches, document the breach factually, not dramatically

## What gets rejected

PRs that will not be merged:

- Sponsored content or vendor-affiliated edits without disclosure
- Editorial scores changed without supporting reasoning
- Marketing language ("best-in-class", "industry-leading", "revolutionary")
- Removal of unfavorable factual content (breaches, license changes, vendor controversies)
- Personal information about the editor or contributors
