// PWM Research v6: App logic

// ============ COLUMN DEFINITIONS (57 cols) ============
const COLUMNS = [
  { id: "product",           label: "Product",         category: "identity",  default: true,  always: true, sticky: true },
  { id: "editor_score",      label: "Editor ★",        category: "identity",  default: true,
    tooltip: "Editor's score (1-5 stars), opinionated composite rating reflecting cost efficiency, security posture, operational fit, vendor stability, breach history. NOT a fixed algorithm, it's editorial judgment. A 5★ score means 'best fit for at least one common scenario with clear differentiation'. Not an endorsement." },
  { id: "layer",             label: "Layer",           category: "identity",  default: true },
  { id: "type",              label: "Type",            category: "identity",  default: true },
  { id: "vendor_loc",        label: "Vendor HQ",       category: "identity",  default: false,
    tooltip: "Vendor headquarters location. Relevant for data sovereignty (Quebec Law 25, GDPR, etc.) and procurement signals." },
  { id: "year_founded",      label: "Founded",         category: "identity",  default: false,
    tooltip: "Year the vendor / product was founded. Older = more market track record." },
  { id: "gartner",           label: "Gartner",         category: "identity",  default: true,
    tooltip: "Gartner Magic Quadrant position (Leader / Visionary / Challenger / Niche) or Peer Insights rating. Gartner is the #1 enterprise tech analyst firm. Click product Details for direct link to Gartner Peer Insights page." },
  { id: "g2_rating",         label: "G2",              category: "identity",  default: false,
    tooltip: "G2.com rating out of 5. G2 is a software peer-review platform, over 150,000 software products, ~2M+ reviews from real users. Like 'Yelp for enterprise software'." },
  { id: "use_case",          label: "Use case",        category: "identity",  default: true },

  { id: "cost_year_cad",     label: "Annual cost (CAD)", category: "financial", default: true,
    tooltip: "Estimated CAD/yr by org size: P=Personal, 5u/30u/300u/1000u = team sizes. ~ prefix indicates computed from per-user pricing. Estimates from public sources; obtain real quote before procurement." },
  { id: "free",              label: "Free tier",       category: "financial", default: true },

  { id: "self_host",         label: "Self-host",       category: "deployment", default: true },
  { id: "deploy",            label: "Deploy",          category: "deployment", default: false },
  { id: "apps_compat",       label: "Apps compat.",    category: "deployment", default: true },

  { id: "mobile",            label: "📱 Mobile",        category: "clients",   default: true,
    tooltip: "Mobile apps (iOS/Android) + biometric unlock support. Biometrics uses native OS APIs (LocalAuthentication on iOS, BiometricPrompt on Android), the OS picks the actual method (Touch ID, Face ID, fingerprint) based on what the user has enrolled. The product doesn't choose." },
  { id: "browsers",          label: "🌐 Browsers",     category: "clients",   default: true,
    tooltip: "Browser extension support. Icons show recognized browsers; number = total browser count claimed by vendor." },
  { id: "mv3",               label: "MV3",             category: "clients",   default: false,
    tooltip: "Manifest V3: Chrome's browser extension API standard (mandatory since 2024)" },
  { id: "french_ui",         label: "FR UI",           category: "clients",   default: true,
    tooltip: "French UI quality (relevant for Quebec / France procurement)" },
  { id: "languages",         label: "Langs",           category: "clients",   default: false },

  { id: "entra_sso",         label: "Entra SSO",       category: "identity_int", default: true,
    tooltip: "Microsoft Entra ID (Azure AD) SSO integration" },
  { id: "scim",              label: "SCIM",            category: "identity_int", default: true,
    tooltip: "SCIM, automated user provisioning protocol" },
  { id: "ad_direct",         label: "AD direct",       category: "identity_int", default: false },
  { id: "oidc",              label: "OIDC",            category: "identity_int", default: false,
    tooltip: "OpenID Connect, modern federation protocol" },
  { id: "passkey",           label: "Passkey",         category: "identity_int", default: true },

  { id: "vault_item_types",  label: "Item types",      category: "vault",     default: false },
  { id: "totp_builtin",      label: "TOTP",            category: "vault",     default: false },
  { id: "emergency_access",  label: "Emergency",       category: "vault",     default: false },
  { id: "travel_mode",       label: "Travel mode",     category: "vault",     default: false },
  { id: "offline_access",    label: "Offline",         category: "vault",     default: false },
  { id: "watchtower",        label: "Vault health",    category: "vault",     default: false },

  { id: "one_time_share",    label: "1-time share",    category: "sharing",   default: true },
  { id: "org_collections",   label: "Collections",     category: "sharing",   default: false },
  { id: "guest_accounts",    label: "Guests",          category: "sharing",   default: false },

  { id: "leak_detect",       label: "Leak detect",     category: "security",  default: true,
    tooltip: "Built-in breach / leaked password detection (HIBP integration)" },
  { id: "hibp_integration",  label: "HIBP",            category: "security",  default: false },
  { id: "dark_web_monitoring", label: "Dark web",      category: "security",  default: false },
  { id: "ad_policy_enforcement", label: "AD policy",   category: "security",  default: false },
  { id: "mfa_methods",       label: "MFA methods",     category: "security",  default: false },
  { id: "compliance",        label: "Compliance",      category: "security",  default: true },
  { id: "compliance_count",  label: "Compl. #",        category: "security",  default: false,
    tooltip: "Number of formal compliance frameworks (SOC 2, ISO 27001, FedRAMP, etc.)" },
  { id: "breaches",          label: "Breaches",        category: "security",  default: true },
  { id: "cm_encryption",     label: "Cust. keys",      category: "security",  default: false,
    tooltip: "Customer-managed encryption, customer holds encryption keys" },

  { id: "audit_log_retention", label: "Audit log",     category: "admin",     default: false,
    tooltip: "How long audit logs are retained" },
  { id: "siem_integration",  label: "SIEM",            category: "admin",     default: false,
    tooltip: "SIEM integration: Splunk, Sentinel, QRadar, etc." },
  { id: "itsm_integration",  label: "ITSM",            category: "admin",     default: false },
  { id: "public_api",        label: "Public API",      category: "admin",     default: false },
  { id: "cli_tool",          label: "CLI",             category: "admin",     default: false },
  { id: "webhooks",          label: "Webhooks",        category: "admin",     default: false },
  { id: "data_export",       label: "Export",          category: "admin",     default: false },

  { id: "ha_arch",           label: "HA arch",         category: "drha",      default: false,
    tooltip: "High Availability architecture" },
  { id: "sla",               label: "SLA",             category: "drha",      default: true,
    tooltip: "Service Level Agreement, vendor uptime commitment" },
  { id: "rto",               label: "RTO",             category: "drha",      default: true,
    tooltip: "Recovery Time Objective, how quickly the service can be restored after an outage" },
  { id: "rpo",               label: "RPO",             category: "drha",      default: true,
    tooltip: "Recovery Point Objective, maximum data loss tolerated (last backup ago)" },
  { id: "backup",            label: "Backup",          category: "drha",      default: false },
  { id: "canada_region",     label: "CA DC",            category: "drha",      default: true,
    tooltip: "Canadian datacenter availability (Law 25 / sovereignty)" },

  { id: "free_families_perk", label: "Free Fam.",      category: "perks",     default: false,
    tooltip: "Free Families plan benefit (typically only available on Enterprise tier)" },

  // ============ v9 CISSP-aligned dimensions ============
  { id: "zero_knowledge_arch", label: "Zero-knowledge",  category: "secarch",   default: false,
    tooltip: "Zero-knowledge architecture, vendor cannot decrypt user data" },
  { id: "kdf_algorithm",       label: "KDF",             category: "secarch",   default: false,
    tooltip: "Key Derivation Function, algorithm used to stretch master password into encryption key" },
  { id: "post_quantum_ready",  label: "PQ ready",        category: "secarch",   default: false,
    tooltip: "Post-quantum cryptography readiness: NIST PQC algorithms (ML-KEM, ML-DSA)" },
  { id: "hsm_key_custody",     label: "HSM custody",     category: "secarch",   default: false,
    tooltip: "Hardware Security Module: FIPS 140 hardware-backed key custody" },
  { id: "source_availability", label: "Source",          category: "secarch",   default: false,
    tooltip: "Source code availability, open source / source-available / proprietary" },

  { id: "pentest_cadence",     label: "Pentest",         category: "secops",    default: false,
    tooltip: "Penetration test cadence, frequency and public availability of third-party audits" },
  { id: "bug_bounty",          label: "Bug bounty",      category: "secops",    default: false,
    tooltip: "Bug bounty program, public vulnerability disclosure program" },
  { id: "dynamic_secrets",     label: "Dynamic secrets", category: "secops",    default: false,
    tooltip: "Dynamic secrets, short-lived, on-demand credentials" },
  { id: "session_recording",   label: "Session rec",     category: "secops",    default: false,
    tooltip: "Session recording, for privileged access auditing" },
  { id: "pam_capable",         label: "PAM capable",     category: "secops",    default: false,
    tooltip: "PAM capability, meets Gartner Privileged Access Management criteria" },
  
  // v10: AI integration column (only ~11 products have real AI features as of May 2026)
  { id: "ai_features",         label: "AI features",     category: "secops",    default: false,
    tooltip: "AI-driven features (risk scoring, credential brokering, breach detection)" },
  // v10: IdP type / deployment mode (Cloud SaaS / Self-hosted OSS / Hybrid)
  { id: "idp_type",            label: "IdP type",        category: "deployment", default: false,
    tooltip: "Identity provider deployment type (Cloud SaaS / Self-hosted OSS / Hybrid)" },
];

// ============ LOCAL STORAGE KEYS ============
const LS = {
  hidden:    "pwm-research-v6:hidden",
  pinned:    "pwm-research-v6:pinned",
  columns:   "pwm-research-v6:columns",
  expanded:  "pwm-research-v6:expanded",
  density:   "pwm-research-v6:density",
  filters:   "pwm-research-v6:filters",
  sections:  "pwm-research-v6:sections",
  deepdives: "pwm-research-v6:deepdives",
  viewmode:  "pwm-research-v6:viewmode",
  scenario:  "pwm-research-v6:scenario",
  compareOrientation: "pwm-research-v6:compareOrientation",
  colWidths: "pwm-research-v10:colWidths",  // v10
  sort:      "pwm-research-v10:sort",        // v10
  colOrder:  "pwm-research-v10:colOrder",    // v10 column drag-reorder
  colFilters:"pwm-research-v10:colFilters",  // v10 inline per-column filters
};

// v19.1: one-time reset of persisted row-hiding state (stale filters made rows look missing)
try {
  if (localStorage.getItem("pwm-research-v19:reset") !== "1") {
    [LS.hidden, LS.filters, LS.colFilters, LS.viewmode].forEach(k => localStorage.removeItem(k));
    localStorage.setItem("pwm-research-v19:reset", "1");
  }
} catch (e) {}

const state = {
  hidden:    new Set(JSON.parse(localStorage.getItem(LS.hidden)    || "[]")),
  pinned:    new Set(JSON.parse(localStorage.getItem(LS.pinned)    || "[]")),
  columns:   JSON.parse(localStorage.getItem(LS.columns)  || "null"),
  expanded:  new Set(JSON.parse(localStorage.getItem(LS.expanded)  || "[]")),
  density:   localStorage.getItem(LS.density) || "compact",
  filters:   JSON.parse(localStorage.getItem(LS.filters)  || '{"layer":"all","free":"all","selfhost":"all","canada":"all","search":""}'),
  sections:  JSON.parse(localStorage.getItem(LS.sections) || '{}'),
  deepdives: JSON.parse(localStorage.getItem(LS.deepdives) || '{}'),
  viewmode:  localStorage.getItem(LS.viewmode) || "full",
  scenario:  localStorage.getItem(LS.scenario) || "both",
  compareOrientation: localStorage.getItem(LS.compareOrientation) || "products-as-columns",
  colWidths: JSON.parse(localStorage.getItem(LS.colWidths) || '{}'),  // v10: persisted column widths
  sort:      JSON.parse(localStorage.getItem(LS.sort) || '{"col":null,"dir":"asc"}'),  // v10: sort state
  colOrder:  JSON.parse(localStorage.getItem(LS.colOrder) || 'null'),  // v10: persisted column order
  colFilters: JSON.parse(localStorage.getItem(LS.colFilters) || '{}'),  // v10: per-column filters
};

// v10: Apply persisted column order to COLUMNS array on boot
if (state.colOrder && Array.isArray(state.colOrder) && state.colOrder.length > 0) {
  const colMap = {};
  COLUMNS.forEach(c => colMap[c.id] = c);
  const reordered = [];
  state.colOrder.forEach(id => { if (colMap[id]) { reordered.push(colMap[id]); delete colMap[id]; } });
  // Append any new columns not in saved order (e.g., after a release adds new fields)
  Object.values(colMap).forEach(c => reordered.push(c));
  COLUMNS.splice(0, COLUMNS.length, ...reordered);
}

if (!state.columns) {
  state.columns = {};
  COLUMNS.forEach(c => state.columns[c.id] = !!c.default);
}

function persist(key, value) {
  if (value instanceof Set) value = Array.from(value);
  localStorage.setItem(key, JSON.stringify(value));
}

// ============ HELPERS ============
// v10: Glossary for jargon hover tooltips. Used by `gloss()` to wrap known terms.
// Add new terms here as encountered in product data / verdicts.
const GLOSSARY = {
  'Raft': 'Raft, distributed consensus algorithm used by HashiCorp Vault, Etcd, CockroachDB to elect a leader and replicate state across nodes. Alternative to Paxos.',
  'PBKDF2': 'PBKDF2: Password-Based Key Derivation Function 2. Standardized algorithm for stretching master passwords into encryption keys. Slow by design to resist brute force.',
  'Argon2id': 'Argon2id, winner of 2015 Password Hashing Competition. Hybrid memory-hard variant of Argon2. Modern best-practice replacement for PBKDF2.',
  'FIDO2': 'FIDO2: W3C standard for phishing-resistant passwordless auth via WebAuthn + CTAP. Underlies passkeys, security keys (YubiKey, etc.).',
  'WebAuthn': 'WebAuthn: W3C Web Authentication API. Browser standard for FIDO2-based passwordless login.',
  'OIDC': 'OIDC: OpenID Connect. Modern identity layer on top of OAuth 2.0. Used for SSO between web apps.',
  'SAML': 'SAML: Security Assertion Markup Language. XML-based federation protocol. Older than OIDC but still standard in enterprise SaaS.',
  'SCIM': 'SCIM: System for Cross-domain Identity Management. REST API standard for automatic user provisioning between IdP and SaaS apps.',
  'OAuth 2.0': 'OAuth 2.0, authorization framework (not authentication). Allows apps to access resources on a user\'s behalf without sharing credentials.',
  'HSM': 'HSM: Hardware Security Module. FIPS 140-validated hardware device for cryptographic key custody (e.g., AWS CloudHSM, Thales Luna, YubiHSM).',
  'FIPS 140-2': 'FIPS 140-2: US Federal Information Processing Standard for cryptographic modules. Required for US federal use.',
  'FIPS 140-3': 'FIPS 140-3, successor to FIPS 140-2 (effective Sept 2026). Aligned with ISO/IEC 19790.',
  'KMS': 'KMS: Key Management Service. Cloud-managed cryptographic key storage (AWS KMS, Azure Key Vault, GCP KMS).',
  'KMIP': 'KMIP: Key Management Interoperability Protocol. OASIS standard for HSM-to-app key access.',
  'PKI': 'PKI: Public Key Infrastructure. Hierarchical system of certificate authorities, intermediates, leaf certs, revocation lists (CRLs/OCSP).',
  'CRL': 'CRL: Certificate Revocation List. Periodically-published list of revoked certificates from a CA.',
  'OCSP': 'OCSP: Online Certificate Status Protocol. Real-time alternative to CRLs for cert validation.',
  'ACME': 'ACME: Automated Certificate Management Environment. RFC 8555 standard for cert issuance (Let\'s Encrypt uses this).',
  'mTLS': 'mTLS: Mutual TLS. Both client and server present certificates for authentication.',
  'CIAM': 'CIAM: Customer Identity & Access Management. IdP for external users (customers), vs workforce IdP for employees.',
  'IGA': 'IGA: Identity Governance & Administration. Policy + provisioning + access reviews + segregation of duties (SoD).',
  'PAM': 'PAM: Privileged Access Management. Just-in-time access to admin accounts with session recording.',
  'SSPR': 'SSPR: Self-Service Password Reset. User-driven password reset without IT helpdesk.',
  'BSL': 'BSL: Business Source License. Source-available (not OSS) license with delayed conversion to OSS. HashiCorp switched to this in 2023.',
  'MPL': 'MPL: Mozilla Public License. Permissive copyleft OSS license used by Firefox, HashiCorp Vault (pre-2023).',
  'AGPL': 'AGPL: Affero General Public License. Strong copyleft, extends GPL to network use (closes "SaaS loophole").',
  'eIDAS': 'eIDAS: EU regulation for electronic identification and trust services. Mandatory for many EU public sector contexts.',
  'CCPA': 'CCPA: California Consumer Privacy Act (2018). State-level US privacy law with extraterritorial scope.',
  'CPRA': 'CPRA: California Privacy Rights Act (2020). Successor to CCPA with stricter requirements.',
  'GDPR': 'GDPR: EU General Data Protection Regulation. EU privacy law since 2018, mandatory for EU data processing.',
  'Law 25': 'Law 25 (formerly Bill 64): Quebec privacy law in effect 2022-2024. Cross-border data transfer requires impact assessment.',
  'SecNumCloud': 'SecNumCloud: French ANSSI cloud security qualification. Required for French sovereign cloud workloads.',
  'KuppingerCole': 'KuppingerCole: European analyst firm specializing in identity & access management. Publishes Leadership Compass reports.',
  'IaC': 'IaC: Infrastructure as Code. Terraform, Pulumi, OpenTofu, Crossplane.',
  'SPIFFE': 'SPIFFE: Secure Production Identity Framework for Everyone. CNCF standard for workload identity.',
  'SPIRE': 'SPIRE: SPIFFE Runtime Environment. Reference implementation of SPIFFE.',
  'JIT': 'JIT: Just-in-time. Provision access only when needed, expires automatically (PAM pattern).',
  'JEA': 'JEA: Just Enough Administration. PowerShell feature for constrained admin sessions.',
  'PAW': 'PAW: Privileged Access Workstation. Hardened admin endpoint isolated from corporate network.',
  'SOAR': 'SOAR: Security Orchestration, Automation & Response. Splunk Phantom, Cortex XSOAR, Tines.',
  'SIEM': 'SIEM: Security Information & Event Management. Splunk, Sentinel, QRadar, Chronicle.',
  'UEBA': 'UEBA: User & Entity Behavior Analytics. ML detection of anomalous account behavior.',
  'CISA': 'CISA: US Cybersecurity & Infrastructure Security Agency. Federal cyber defense agency.',
  'ANSSI': 'ANSSI: Agence nationale de la sécurité des systèmes d\'information. French national cybersecurity authority.',
  'NIS2': 'NIS2: EU Network & Information Security Directive 2 (2024). Stricter cyber-resilience requirements for EU entities.',
  'DORA': 'DORA: EU Digital Operational Resilience Act. Effective 2025 for financial sector.',
};

// Wrap known glossary terms with hover tooltips. Use sparingly, only in long-form text.
function gloss(text) {
  if (!text) return '';
  // v19.1: single pass over text nodes only, so a tooltip's own text is never re-scanned
  const terms = Object.keys(GLOSSARY).sort((x, y) => y.length - x.length);
  const re = new RegExp('\\b(' + terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b', 'g');
  const parts = String(text).split(/(<[^>]+>)/);
  let skip = 0;
  return parts.map(part => {
    if (part.startsWith('<')) {
      if (/^<(abbr|code|pre|a)\b/i.test(part)) skip++;
      else if (/^<\/(abbr|code|pre|a)>/i.test(part)) skip = Math.max(0, skip - 1);
      return part;
    }
    if (skip) return part;
    return part.replace(re, (m) => `<abbr class="gloss" title="${GLOSSARY[m].replace(/"/g, '&quot;')}">${m}</abbr>`);
  }).join('');
}

function esc(s) {
  if (s === null || s === undefined) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function stars(n, p) {
  const fr = (typeof currentLang === 'function') && currentLang() === 'fr';
  if (n === null || n === undefined) {
    const nr = fr ? 'Pas encore évalué' : 'Not yet rated';
    return `<span class="stars stars-empty stars-unrated" title="${nr}" aria-label="${nr}">${nr}</span>`;
  }
  const full = "★".repeat(n);
  const empty = "☆".repeat(5 - n);
  let tip = n + '/5';
  if (p && p.score_tooltip) {
    const v = (fr && p.score_tooltip.fr) ? p.score_tooltip.fr : p.score_tooltip.en;
    if (v) tip = v;
  }
  const lbl = (fr ? n + ' étoiles sur 5. ' : n + ' out of 5 stars. ') + (tip === n + '/5' ? '' : tip);
  return `<span class="stars" title="${esc(tip)}" aria-label="${esc(lbl.trim())}" role="img">${full}<span class="stars-empty">${empty}</span></span>`;
}

function scoreLists(p) {
  if (!p || !p.score_earned) return '';
  const fr = currentLang() === 'fr';
  const pick = o => (o && ((fr && o.fr && o.fr.length) ? o.fr : o.en)) || [];
  const li = a => a.map(x => '<li>' + esc(x) + '</li>').join('');
  const earned = pick(p.score_earned);
  const missing = pick(p.score_missing);
  const watch = pick(p.score_watch);
  let h = '<div class="score-lists">';
  if (earned.length) h += '<div class="score-list"><strong>' + (fr ? 'Ce qui a mérité les étoiles' : 'What earned the stars') + '</strong><ul>' + li(earned) + '</ul></div>';
  if (missing.length) h += '<div class="score-list"><strong>' + (fr ? 'Ce qui manque pour 5/5' : "What's missing for 5/5") + '</strong><ul>' + li(missing) + '</ul></div>';
  if (watch.length) h += '<div class="score-list"><strong>' + (fr ? 'À surveiller' : 'What to watch') + '</strong><ul>' + li(watch) + '</ul></div>';
  return h + '</div>';
}

// ============ i18n helpers ============
function currentLang() {
  return localStorage.getItem('lang') || (navigator.language && navigator.language.startsWith('fr') ? 'fr' : 'en');
}
function setLang(lang) {
  localStorage.setItem('lang', lang);
  location.reload();
}
function currentTheme() {
  var t = localStorage.getItem('theme');
  if (t) return t;
  return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
}
function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}
function toggleTheme() {
  setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
}
function reasoning(p) {
  if (!p || !p.editor_reasoning) return '';
  if (typeof p.editor_reasoning === 'string') return p.editor_reasoning;
  const lang = currentLang();
  const v = p.editor_reasoning[lang];
  if (v && v !== 'TODO_FR') return v;
  return p.editor_reasoning.en || '';
}
function t(path, vars) {
  vars = vars || {};
  const lang = currentLang();
  const dict = (lang === 'fr' && typeof STRINGS_FR !== 'undefined') ? STRINGS_FR : (typeof STRINGS_EN !== 'undefined' ? STRINGS_EN : {});
  let s = path.split('.').reduce((o, k) => (o && o[k] !== undefined) ? o[k] : null, dict);
  if (s === null || s === undefined) return path;
  Object.keys(vars).forEach(k => { s = s.replace('{' + k + '}', vars[k]); });
  return s;
}

// v11 May 25: SVG flag rendering, hybrid approach.
// Chrome/Edge on Windows don't render flag emoji natively. Solution:
// detect emoji support at load, use native emoji if supported, fall back to inline SVG.
// SVG flags render identically on every browser/OS combination.
const SUPPORTS_FLAG_EMOJI = (function() {
  // v11 May 25 update: Width-based canvas detection was unreliable on Firefox
  // because Canvas2D measureText returns the un-ligatured width (sum of regional
  // indicator codepoints) even when the browser renders them as a single flag glyph.
  //
  // Reality check on flag emoji support in 2026:
  //   ✅ Firefox: bundles Twemoji Mozilla, flags always render
  //   ✅ Safari (macOS / iOS / iPadOS): Apple Color Emoji, flags always render
  //   ✅ Chrome / Edge on macOS / Linux / Android / ChromeOS: render via system font
  //   ❌ Chrome / Edge on Windows: Segoe UI Emoji on Windows deliberately does NOT
  //      include flag glyphs (Microsoft policy decision since Windows 7)
  //
  // So the only browsers we need to deny are Chrome/Edge on Windows. Everything else
  // gets native emoji. This is more reliable than the canvas test.
  try {
    const ua = navigator.userAgent;
    const isFirefox = /Firefox/.test(ua);
    if (isFirefox) return true; // Firefox always supports flags via Twemoji Mozilla
    const isChromiumFamily = /Chrome|Chromium|Edg\//.test(ua);
    const isWindows = /Windows/.test(ua);
    if (isChromiumFamily && isWindows) return false; // The one known bad combination
    return true; // macOS / Linux / Android / iOS, all render flags fine
  } catch (e) {
    return true; // If UA detection fails, assume emoji works (most browsers do)
  }
})();

// v11 May 25: Inline SVG flag library. Each flag is a small viewBox 0 0 60 40 SVG.
// Hand-coded for the ~20 countries that appear in vendor_loc fields.
// These render identically on every browser/OS, no emoji dependency, no CDN.
const FLAG_SVG = {
  CA: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="15" height="40" fill="#d52b1e"/><rect x="45" width="15" height="40" fill="#d52b1e"/><rect x="15" width="30" height="40" fill="#fff"/><path d="M30 12l1.5 4 4-1-1.5 3.5 3 2.5h-3.5l1 4.5-4-2.5-4 2.5 1-4.5h-3.5l3-2.5-1.5-3.5 4 1z" fill="#d52b1e"/></svg>',
  QC: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="40" fill="#095797"/><rect x="29" y="0" width="2" height="40" fill="#fff"/><rect x="0" y="19" width="60" height="2" fill="#fff"/><path d="M15 8l1 3h3l-2.4 2 1 3-2.6-1.8-2.6 1.8 1-3-2.4-2h3z" fill="#fff"/><path d="M45 8l1 3h3l-2.4 2 1 3-2.6-1.8-2.6 1.8 1-3-2.4-2h3z" fill="#fff"/><path d="M15 28l1 3h3l-2.4 2 1 3-2.6-1.8-2.6 1.8 1-3-2.4-2h3z" fill="#fff"/><path d="M45 28l1 3h3l-2.4 2 1 3-2.6-1.8-2.6 1.8 1-3-2.4-2h3z" fill="#fff"/></svg>',
  US: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="40" fill="#b22234"/><rect y="3" width="60" height="3" fill="#fff"/><rect y="9" width="60" height="3" fill="#fff"/><rect y="15" width="60" height="3" fill="#fff"/><rect y="21" width="60" height="3" fill="#fff"/><rect y="27" width="60" height="3" fill="#fff"/><rect y="33" width="60" height="3" fill="#fff"/><rect width="24" height="21" fill="#3c3b6e"/></svg>',
  EU: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="40" fill="#003399"/><g fill="#ffcc00"><circle cx="30" cy="10" r="1.5"/><circle cx="40" cy="13" r="1.5"/><circle cx="46" cy="20" r="1.5"/><circle cx="40" cy="27" r="1.5"/><circle cx="30" cy="30" r="1.5"/><circle cx="20" cy="27" r="1.5"/><circle cx="14" cy="20" r="1.5"/><circle cx="20" cy="13" r="1.5"/></g></svg>',
  FR: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="20" height="40" fill="#002395"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ed2939"/></svg>',
  DE: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="13.3" fill="#000"/><rect y="13.3" width="60" height="13.3" fill="#dd0000"/><rect y="26.6" width="60" height="13.3" fill="#ffce00"/></svg>',
  SE: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="40" fill="#006aa7"/><rect x="18" y="0" width="6" height="40" fill="#fecc00"/><rect x="0" y="17" width="60" height="6" fill="#fecc00"/></svg>',
  CH: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="40" fill="#ff0000"/><rect x="26" y="10" width="8" height="20" fill="#fff"/><rect x="20" y="16" width="20" height="8" fill="#fff"/></svg>',
  UK: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="40" fill="#012169"/><path d="M0 0l60 40M60 0L0 40" stroke="#fff" stroke-width="6"/><path d="M0 0l60 40M60 0L0 40" stroke="#c8102e" stroke-width="3"/><rect x="26" width="8" height="40" fill="#fff"/><rect y="16" width="60" height="8" fill="#fff"/><rect x="28" width="4" height="40" fill="#c8102e"/><rect y="18" width="60" height="4" fill="#c8102e"/></svg>',
  IL: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="40" fill="#fff"/><rect y="4" width="60" height="5" fill="#0038b8"/><rect y="31" width="60" height="5" fill="#0038b8"/><path d="M30 14l4 7h-8z M30 26l-4-7h8z" fill="none" stroke="#0038b8" stroke-width="1.2"/></svg>',
  DK: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="40" fill="#c8102e"/><rect x="17" y="0" width="5" height="40" fill="#fff"/><rect x="0" y="17" width="60" height="5" fill="#fff"/></svg>',
  LT: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="13.3" fill="#fdb913"/><rect y="13.3" width="60" height="13.3" fill="#006a44"/><rect y="26.6" width="60" height="13.3" fill="#c1272d"/></svg>',
  ES: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="10" fill="#aa151b"/><rect y="10" width="60" height="20" fill="#f1bf00"/><rect y="30" width="60" height="10" fill="#aa151b"/></svg>',
  NL: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="13.3" fill="#ae1c28"/><rect y="13.3" width="60" height="13.3" fill="#fff"/><rect y="26.6" width="60" height="13.3" fill="#21468b"/></svg>',
  AU: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="40" fill="#012169"/><path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="3"/><rect x="13" width="4" height="20" fill="#fff"/><rect y="8" width="30" height="4" fill="#fff"/><circle cx="45" cy="20" r="2" fill="#fff"/><circle cx="50" cy="10" r="1.5" fill="#fff"/><circle cx="50" cy="30" r="1.5" fill="#fff"/></svg>',
  SG: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="20" fill="#ef3340"/><rect y="20" width="60" height="20" fill="#fff"/><path d="M15 10a6 6 0 100 4 5 5 0 110-4z" fill="#fff"/></svg>',
  IN: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="13.3" fill="#ff9933"/><rect y="13.3" width="60" height="13.3" fill="#fff"/><rect y="26.6" width="60" height="13.3" fill="#138808"/><circle cx="30" cy="20" r="3" fill="none" stroke="#000080" stroke-width="0.8"/></svg>',
  JP: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="40" fill="#fff"/><circle cx="30" cy="20" r="10" fill="#bc002d"/></svg>',
  CN: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="40" fill="#de2910"/><path d="M12 8l1.5 4.5h4.5l-3.6 3 1.4 4.5-3.8-2.7-3.8 2.7 1.4-4.5-3.6-3h4.5z" fill="#ffde00"/></svg>',
  LU: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="13.3" fill="#ed2939"/><rect y="13.3" width="60" height="13.3" fill="#fff"/><rect y="26.6" width="60" height="13.3" fill="#00a1de"/></svg>',
  NO: '<svg viewBox="0 0 60 40" width="20" height="14" style="vertical-align:-2px;border-radius:2px"><rect width="60" height="40" fill="#ef2b2d"/><rect x="17" width="6" height="40" fill="#fff"/><rect y="17" width="60" height="6" fill="#fff"/><rect x="19" width="2" height="40" fill="#002868"/><rect y="19" width="60" height="2" fill="#002868"/></svg>',
};

function flagFor(loc) {
  if (!loc) return '';
  const s = String(loc).toLowerCase();
  function badge(code, emoji, title) {
    // v11 May 25: Native emoji FIRST, most browsers render flag emoji correctly (Firefox, Safari, all macOS/iOS/Android).
    // SVG is fallback ONLY for browsers that don't (Chrome/Edge on Windows where emoji renders as "CA" text).
    if (SUPPORTS_FLAG_EMOJI && emoji) {
      return '<span class="flag-emoji" title="' + title + '">' + emoji + '</span>';
    }
    // SVG fallback for broken-emoji browsers
    if (FLAG_SVG[code]) {
      return '<span class="flag-svg" title="' + title + '">' + FLAG_SVG[code] + '</span>';
    }
    // Final fallback: text badge
    return '<span class="flag-badge flag-' + code + '" title="' + title + '">' + code + '</span>';
  }
  if (s.includes('quebec') || s.includes('québec') || s.includes('montreal') || s.includes('montréal') || s.includes('lavaltrie')) return badge('QC', '🇨🇦', 'Quebec, Canada');
  if (s.includes('canada') || s.includes('canadian') || s.includes('toronto') || s.includes('vancouver') || s.includes('ottawa') || s.includes('calgary') || s.includes('edmonton') || s.includes('alberta')) return badge('CA', '🇨🇦', 'Canada');
  if (s.includes('france') || s.includes('french government') || s.includes('paris')) return badge('FR', '🇫🇷', 'France');
  if (s.includes('germany') || s.includes('berlin')) return badge('DE', '🇩🇪', 'Germany');
  if (s.includes('sweden') || s.includes('stockholm')) return badge('SE', '🇸🇪', 'Sweden');
  if (s.includes('switzerland') || s.includes('swiss')) return badge('CH', '🇨🇭', 'Switzerland');
  if (s.includes('united kingdom') || s.includes('london') || s.includes('salford')) return badge('UK', '🇬🇧', 'United Kingdom');
  if (s.includes('israel') || s.includes('tel aviv') || s.includes('petach-tikva')) return badge('IL', '🇮🇱', 'Israel');
  if (s.includes('denmark') || s.includes('copenhagen')) return badge('DK', '🇩🇰', 'Denmark');
  if (s.includes('lithuania')) return badge('LT', '🇱🇹', 'Lithuania');
  if (s.includes('spain') || s.includes('madrid')) return badge('ES', '🇪🇸', 'Spain');
  if (s.includes('netherlands')) return badge('NL', '🇳🇱', 'Netherlands');
  if (s.includes('australia') || s.includes('melbourne') || s.includes('sydney')) return badge('AU', '🇦🇺', 'Australia');
  if (s.includes('singapore')) return badge('SG', '🇸🇬', 'Singapore');
  if (s.includes('india') || s.includes('noida') || s.includes('bangalore') || s.includes('mumbai')) return badge('IN', '🇮🇳', 'India');
  if (s.includes('japan') || s.includes('tokyo')) return badge('JP', '🇯🇵', 'Japan');
  if (s.includes('china')) return badge('CN', '🇨🇳', 'China');
  if (s.includes('luxembourg')) return badge('LU', '🇱🇺', 'Luxembourg');
  if (s.includes('norway') || s.includes('oslo')) return badge('NO', '🇳🇴', 'Norway');
  if (s.includes('europe')) return badge('EU', '🇪🇺', 'European Union');
  if (s.includes('usa') || s.includes('us,') || s.includes(', united states') || s.includes('new york') || s.includes('san francisco') || s.includes('chicago') || s.includes('austin') || s.includes('boston') || s.includes('denver') || s.includes('redmond') || s.includes('seattle') || s.includes(', ca') || s.includes('utah') || s.includes('lehi') || s.includes('roseland') || s.includes('cleveland') || s.includes('portland') || s.includes('independence, oh') || s.includes('mountain view') || s.includes('atlanta') || s.includes('santa barbara') || s.includes('newton, ma') || s.includes('aliso viejo') || s.includes('el segundo') || s.includes('louisville') || s.includes('armonk')) return badge('US', '🇺🇸', 'United States');
  return '';
}

// v10: Browser icons with REAL brand colors (multi-path SVGs).
// Each icon uses inline fills with brand color values, not currentColor.
// Sources adapted from public-domain brand assets.
const BROWSER_ICONS = {
  chrome: {
    name: 'Chrome',
    svg: '<svg viewBox="0 0 48 48" width="16" height="16" style="vertical-align:-3px" aria-label="Chrome"><title>Chrome</title><circle cx="24" cy="24" r="20" fill="#fff"/><path fill="#EA4335" d="M24 4C15.55 4 8.32 9.07 5.13 16.41l8.66 5c1.32-4.27 5.32-7.41 10.21-7.41h13.66C33.7 7.69 29.21 4 24 4z"/><path fill="#34A853" d="M30.5 32.87L24 44c11.05 0 20-8.95 20-20 0-2.84-.59-5.54-1.65-8H29.34c2.21 1.83 3.66 4.5 3.66 7.5 0 3.4-1.71 6.38-4.31 8.16l1.81 1.21z"/><path fill="#4285F4" d="M24 14h15.66c-1.66-3.34-4.05-6.18-7-8.32C29.51 4.45 26.55 4 24 4v10z"/><path fill="#FBBC04" d="M13.79 21.41l-8.66-5C3.43 19.79 2.5 23.74 2.5 28c0 5.43 1.94 10.4 5.16 14.27l9.05-7.92C14.92 32.27 14 28.61 14 25c0-1.27.05-2.49.16-3.66l-.37.07z"/><circle cx="24" cy="24" r="6" fill="#4285F4"/></svg>'
  },
  firefox: {
    name: 'Firefox',
    svg: '<svg viewBox="0 0 48 48" width="16" height="16" style="vertical-align:-3px" aria-label="Firefox"><title>Firefox</title><defs><radialGradient id="ffG" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFE055"/><stop offset="40%" stop-color="#FF7139"/><stop offset="100%" stop-color="#C8252A"/></radialGradient></defs><circle cx="24" cy="24" r="20" fill="url(#ffG)"/><path fill="#0060DF" d="M14 18c2-3 5-5 9-5l-1 3c-3 0-6 2-7 5l-1-3z"/><path fill="#fff" d="M24 32c-3 0-6-2-7-5h2c1 2 3 3 5 3s4-1 5-3h2c-1 3-4 5-7 5z"/></svg>'
  },
  edge: {
    name: 'Microsoft Edge',
    svg: '<svg viewBox="0 0 48 48" width="16" height="16" style="vertical-align:-3px" aria-label="Edge"><title>Microsoft Edge</title><defs><linearGradient id="edG1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#0078D7"/><stop offset="100%" stop-color="#00BCF2"/></linearGradient><linearGradient id="edG2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#50E6FF"/><stop offset="100%" stop-color="#0090D7"/></linearGradient></defs><path fill="url(#edG1)" d="M40 28c0 9-7 16-16 16-3 0-6-1-9-2 5 1 10-1 13-5 4-5 4-12-1-16-4-3-9-2-12 2 1-4 4-7 8-8 9-2 17 4 17 13z"/><path fill="url(#edG2)" d="M11 32c-3-4-3-10 1-14 3-3 7-4 11-3-6 0-11 5-11 11 0 3 2 6 5 8l-6-2z"/><path fill="#0078D7" d="M30 8c-9 0-16 6-18 14 3-4 8-6 13-5 7 2 11 9 9 16 4-3 6-7 6-12 0-7-4-13-10-13z"/></svg>'
  },
  safari: {
    name: 'Safari',
    svg: '<svg viewBox="0 0 48 48" width="16" height="16" style="vertical-align:-3px" aria-label="Safari"><title>Safari</title><defs><linearGradient id="sfG" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#1E90FF"/><stop offset="100%" stop-color="#0066CC"/></linearGradient></defs><circle cx="24" cy="24" r="20" fill="url(#sfG)"/><circle cx="24" cy="24" r="16" fill="#fff"/><path fill="#FF3B30" d="M24 14l4 10-10-4z"/><path fill="#999" d="M24 34l-4-10 10 4z"/></svg>'
  },
  brave: {
    name: 'Brave',
    svg: '<svg viewBox="0 0 48 48" width="16" height="16" style="vertical-align:-3px" aria-label="Brave"><title>Brave</title><defs><linearGradient id="brG" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#FB542B"/><stop offset="50%" stop-color="#F47B2B"/><stop offset="100%" stop-color="#FA4500"/></linearGradient></defs><path fill="url(#brG)" d="M24 4c-3 0-5 1-7 2l-4-1-3 3 2 4-2 4 4 13c1 4 3 6 6 8l4 3 4-3c3-2 5-4 6-8l4-13-2-4 2-4-3-3-4 1c-2-1-4-2-7-2z"/><path fill="#fff" d="M24 14l-6 4 3 3-2 5 5 3 5-3-2-5 3-3-6-4z"/></svg>'
  },
  opera: {
    name: 'Opera',
    svg: '<svg viewBox="0 0 48 48" width="16" height="16" style="vertical-align:-3px" aria-label="Opera"><title>Opera</title><defs><linearGradient id="opG" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#FF1B2D"/><stop offset="100%" stop-color="#A70014"/></linearGradient></defs><ellipse cx="24" cy="24" rx="20" ry="20" fill="url(#opG)"/><ellipse cx="24" cy="24" rx="8" ry="18" fill="#fff"/></svg>'
  },
  vivaldi: {
    name: 'Vivaldi',
    svg: '<svg viewBox="0 0 48 48" width="16" height="16" style="vertical-align:-3px" aria-label="Vivaldi"><title>Vivaldi</title><circle cx="24" cy="24" r="20" fill="#EF3939"/><path fill="#fff" d="M14 16h20l-10 18z"/><path fill="#EF3939" d="M19 19h10l-5 9z"/></svg>'
  },
  arc: {
    name: 'Arc Browser',
    svg: '<svg viewBox="0 0 48 48" width="16" height="16" style="vertical-align:-3px" aria-label="Arc"><title>Arc</title><defs><linearGradient id="arcG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FF6B6B"/><stop offset="50%" stop-color="#FFA500"/><stop offset="100%" stop-color="#4ECDC4"/></linearGradient></defs><circle cx="24" cy="24" r="20" fill="url(#arcG)"/><path fill="#fff" d="M24 12c-7 0-12 5-12 12s5 12 12 12c4 0 8-2 10-5l-3-3c-2 2-4 3-7 3-5 0-9-3-9-7s4-7 9-7c3 0 5 1 7 3l3-3c-2-3-6-5-10-5z"/></svg>'
  },
  tor: {
    name: 'Tor Browser',
    svg: '<svg viewBox="0 0 48 48" width="16" height="16" style="vertical-align:-3px" aria-label="Tor Browser"><title>Tor Browser</title><circle cx="24" cy="24" r="20" fill="#7E4798"/><circle cx="24" cy="24" r="15" fill="none" stroke="#fff" stroke-width="2"/><circle cx="24" cy="24" r="10" fill="none" stroke="#fff" stroke-width="2"/><circle cx="24" cy="24" r="5" fill="#fff"/></svg>'
  },
};

function renderBrowserIcons(p) {
  const count = p.browser_count || 0;
  if (!count) return '<span style="color:var(--text-faint)">-</span>';
  const browsers = ['chrome','firefox','edge','safari','brave','opera','vivaldi','arc','tor'];
  // Show up to count icons (or 9 max, wrap to 2 rows if needed)
  const display = browsers.slice(0, Math.min(count, browsers.length));
  const icons = display.map(b => `<span class="browser-icon-wrap" title="${BROWSER_ICONS[b].name}">${BROWSER_ICONS[b].svg}</span>`).join('');
  return `<span class="browser-icons" title="${count} browser(s) supported">${icons} <span class="browser-count">(${count})</span></span>`;
}

function boolIcon(v, label) {
  if (v === true || v === "yes" || v === "✅" || v === "Yes")    return `<span class="b-yes" title="Yes">✅</span>`;
  if (v === false || v === "no" || v === "❌")  return `<span class="b-no" title="No">⛔</span>`;
  if (v === "limited" || v === "yes_limited" || v === "⚠️") return `<span class="b-limited" title="Limited">⚠️</span>`;
  if (v === null || v === undefined || v === "n/a") return `<span class="b-na" title="N/A">➖</span>`;
  // Has a string explanation
  return `<span class="b-text" title="${esc(v)}">${esc(String(v))}</span>`;
}

function rtoBadge(v) {
  if (!v || v === "n/a") return '<span class="b-na">-</span>';
  const s = String(v).toLowerCase();
  let cls = "rto-amber";
  if (s.includes("< 1") || s.includes("<1") || s.includes("15min") || s.includes("< 15") || s.includes("minutes")) cls = "rto-green";
  else if (s.includes("hour") && (s.includes("< 4") || s.includes("<4") || s.includes("1hr"))) cls = "rto-amber";
  else if (s.includes("day") || s.includes("24hr") || s.includes("hours")) cls = "rto-red";
  if (s.includes("n/a") || s.includes("self")) cls = "rto-grey";
  return `<span class="rto-badge ${cls}">${esc(v)}</span>`;
}

function complianceChips(s) {
  if (!s) return '<span class="b-na">-</span>';
  // v10: detailed CISSP/audit-frame tooltips on each compliance icon
  const TIPS = {
    soc2: 'SOC 2 Type II: Independent third-party audit covering security, availability, processing integrity, confidentiality, and privacy. Type II = sustained controls over time (usually 6-12 months).',
    iso27001: 'ISO/IEC 27001: International standard for Information Security Management Systems (ISMS). Risk-based, certification audited.',
    fedramp: 'FedRAMP: US federal government cloud security authorization. Levels: Low, Moderate, High, Tailored. Required for US federal customers.',
    hipaa: 'HIPAA: US Health Insurance Portability and Accountability Act compliance. Required for PHI (Protected Health Information).',
    gdpr: 'GDPR: EU General Data Protection Regulation compliance. Mandatory for processing EU residents\' data.',
    ccpa: 'CCPA: California Consumer Privacy Act. State-level US privacy law with extraterritorial reach.',
    dpf: 'EU-US Data Privacy Framework, successor to Privacy Shield, enables transatlantic personal-data transfers.',
    pci: 'PCI DSS: Payment Card Industry Data Security Standard. Required for processing/storing/transmitting cardholder data.',
    iso27017: 'ISO/IEC 27017: Cloud-specific extension of ISO 27001, additional controls for cloud service providers.',
    iso27018: 'ISO/IEC 27018: PII protection in public clouds. Cloud-specific privacy extension.',
    iso27701: 'ISO/IEC 27701: Privacy Information Management System (PIMS), GDPR-aligned.',
    sox: 'SOX: Sarbanes-Oxley Act. US public company financial reporting controls.',
    fips: 'FIPS 140-2 / 140-3: US Federal Information Processing Standard for cryptographic modules.',
    cmmc: 'CMMC: Cybersecurity Maturity Model Certification, US Department of Defense supply chain.',
    irap: 'IRAP: Australian Information Security Registered Assessors Program.',
    bsi: 'BSI C5: German Federal Office for Information Security cloud security catalog.',
    cyberessentials: 'Cyber Essentials Plus: UK government-backed certification scheme.',
    anssi: 'ANSSI SecNumCloud: French sovereign cloud qualification by Agence nationale de la sécurité des systèmes d\'information.',
  };
  const out = [];
  if (/SOC 2/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.soc2)}">🛡️</span>`);
  if (/ISO 27001/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.iso27001)}">🌐</span>`);
  if (/ISO 27017/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.iso27017)}">☁️</span>`);
  if (/ISO 27018/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.iso27018)}">🔒</span>`);
  if (/ISO 27701/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.iso27701)}">📋</span>`);
  if (/FedRAMP/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.fedramp)}">⭐</span>`);
  if (/HIPAA/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.hipaa)}">🏥</span>`);
  if (/GDPR/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.gdpr)}">🇪🇺</span>`);
  if (/CCPA/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.ccpa)}">🌴</span>`);
  if (/DPF/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.dpf)}">🤝</span>`);
  if (/PCI/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.pci)}">💳</span>`);
  if (/SOX/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.sox)}">📊</span>`);
  if (/FIPS/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.fips)}">🏛️</span>`);
  if (/CMMC/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.cmmc)}">🎖️</span>`);
  if (/IRAP/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.irap)}">🇦🇺</span>`);
  if (/BSI/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.bsi)}">🇩🇪</span>`);
  if (/Cyber Essentials/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.cyberessentials)}">🇬🇧</span>`);
  if (/ANSSI|SecNumCloud/i.test(s)) out.push(`<span class="compl-chip" title="${esc(TIPS.anssi)}">🇫🇷</span>`);
  if (out.length === 0) return `<span class="b-text" title="${esc(s)}">${esc(s)}</span>`;
  return `<span class="compl-chips" title="${esc(s)}">${out.join('')}</span>`;
}

// v10: Compute estimated annual cost in CAD for N users.
// Priority order: explicit cost_Xu field → computed from cost_per_user_mo_usd → fallback labels.
// USD→CAD rate: 1.4247 (Bank of Canada, 2026-11-27). Single rate used everywhere in this site.
const USD_CAD_RATE = 1.4247;
function estimateCost(p, users) {
  const explicit = { 1: 'cost_personal', 5: 'cost_5u', 30: 'cost_30u', 300: 'cost_300u', 1000: 'cost_1000u' };
  const field = explicit[users];
  if (field && p[field] !== undefined && p[field] !== null) {
    return { value: p[field], computed: false };
  }
  // v19: quote-only products (no public price) must show "quote", never $0
  if (p.cost_per_user_mo_usd === 0 && p.cost_5u === null && p.cost_30u === null &&
      /quote/i.test((p.cost_note || '') + ' ' + (p.free_note || '')) &&
      !(String(p.free || '').startsWith('yes')) && !(p.oss && !/^(no|n\/a)/i.test(String(p.oss)))) {
    return { value: null, computed: false };
  }
  // v10 fix: $0/u/mo explicit OR truly-free OSS self-host = free at all tiers
  if (p.cost_per_user_mo_usd === 0) {
    return { value: 0, computed: true };
  }
  // Compute from cost_per_user_mo_usd × users × 12 × USD_CAD_RATE
  if (typeof p.cost_per_user_mo_usd === 'number' && p.cost_per_user_mo_usd > 0) {
    return { value: Math.round(p.cost_per_user_mo_usd * users * 12 * USD_CAD_RATE), computed: true };
  }
  // v10 fix: self-hosted OSS with no per-user cost = free at all tiers (e.g., Vaultwarden, Passbolt CE, FreeIPA)
  if (p.self_host === 'yes' && (p.oss === 'AGPL' || p.oss === 'GPL' || p.oss === 'Apache 2.0' || p.oss === 'MIT' || String(p.oss).includes('GPL'))) {
    return { value: 0, computed: true };
  }
  // Special cases: free tier explicit
  if (p.free === 'yes' || (p.free && String(p.free).startsWith('yes'))) {
    if (users <= 10) return { value: 0, computed: true };
  }
  // No data, return null
  return { value: null, computed: false };
}

function formatCost(estimate) {
  if (estimate.value === null) return '<span class="cost-na">quote</span>';
  if (estimate.value === 0) return '<span class="cost-free">$0</span>';
  const prefix = estimate.computed ? '~' : '';
  return prefix + '$' + estimate.value.toLocaleString();
}

function costCell(p) {
  // v10: show all 5 tiers compactly. Personal (1u) / 5u / 30u / 300u / 1000u
  const tiers = [
    { users: 1, label: 'P', title: 'Personal (1 user)' },
    { users: 5, label: '5u', title: '5 users / SMB' },
    { users: 30, label: '30u', title: '30 users / Mid-S' },
    { users: 300, label: '300u', title: '300 users / Mid-L' },
    { users: 1000, label: '1000u', title: '1000+ users / Enterprise' },
  ];
  const lines = tiers.map(t => {
    const est = estimateCost(p, t.users);
    return `<div class="cost-line" title="${t.title}: ${formatCost(est).replace(/<[^>]+>/g,'')}"><span class="cost-tag">${t.label}</span> <span class="cost-val">${formatCost(est)}</span></div>`;
  }).join('');
  const infra = (p.cost_infra_5u || p.cost_infra_30u) ?
    `<div class="cost-infra">+ $${(p.cost_infra_5u || p.cost_infra_30u)} infra</div>` : "";
  const ossLicense = (p.oss && p.oss !== "no") ? p.oss : (p.oss === "no" ? "Proprietary" : "n/a");
  return `
    <div class="cost-cell cost-cell-multi">
      ${lines}
      ${infra}
      <div class="cost-license">${esc(ossLicense)}</div>
    </div>`;
}

function mobileCell(p) {
  const ios = p.mobile_ios;
  const and = p.mobile_android;
  const bio = p.mobile_bio || "";
  
  if (ios === false && and === false) return '<span class="b-na">n/a</span>';
  
  // v10: Biometric label normalized, column answers "does this product support biometric unlock?"
  // The OS picks which biometric (Touch ID, Face ID, fingerprint), the product just calls OS APIs.
  const bioTooltip = "Biometric unlock uses native OS APIs (iOS LocalAuthentication, Android BiometricPrompt). The OS picks the actual biometric method (Touch ID, Face ID, fingerprint) based on what the user has enrolled.";
  
  let bioLine = "";
  let bioStatus = "n/a";
  if (bio === "both" || bio === "both (biometrics)" || bio === "yes") {
    bioStatus = "📱 iOS + Android";
  } else if (bio === "iOS only" || bio === "ios") {
    bioStatus = "📱 iOS";
  } else if (bio === "Android only" || bio === "android") {
    bioStatus = "📱 Android";
  } else if (bio === false || bio === "no" || bio === "none") {
    bioStatus = "⛔";
  } else if (bio && bio !== "n/a" && bio !== "") {
    bioStatus = "📱 " + esc(bio);
  }
  
  if (bioStatus !== "n/a") {
    bioLine = `<div class="mobile-bio" title="${esc(bioTooltip)}">${bioStatus}</div>`;
  }
  
  const iosIcon = ios === true ? '✅' : (ios === false ? '⛔' : '⚠️');
  const andIcon = and === true ? '✅' : (and === false ? '⛔' : '⚠️');
  return `
    <div class="mobile-cell">
      <div class="mobile-icons"><span title="iOS app available">🍎 ${iosIcon}</span><span title="Android app available">🤖 ${andIcon}</span></div>
      ${bioLine}
    </div>`;
}

function browserCell(p) {
  const count = p.browser_count;
  const desc = p.browsers || "";
  if (!count || count === 0) {
    if (desc && desc !== "n/a") return `<span class="browser-cell"><span class="browser-count">${esc(desc)}</span></span>`;
    return '<span class="b-na">n/a</span>';
  }
  // v10: real browser SVG icons, wrap to 2 rows if count > 5
  const browsers = ['chrome','firefox','edge','safari','brave','opera','vivaldi','arc','tor'];
  const display = browsers.slice(0, Math.min(count, browsers.length));
  const icons = display.map(b => `<span class="browser-icon-wrap" title="${BROWSER_ICONS[b].name}">${BROWSER_ICONS[b].svg}</span>`).join('');
  return `<span class="browser-cell" title="${esc(desc)}"><span class="browser-icons">${icons}</span> <span class="browser-count">(${count})</span></span>`;
}

function deployDots(v) {
  if (!v) return '-';
  const num = parseInt(v);
  if (!num) return esc(v);
  // v10: split filled (colored) and empty (light neutral) into separate spans for clear visual distinction
  const filled = "●".repeat(num);
  const empty = "○".repeat(5 - num);
  const cls = num <= 2 ? "deploy-easy" : num <= 3 ? "deploy-mid" : "deploy-hard";
  return `<span class="deploy-dots" title="${num}/5 deploy complexity (1=easy, 5=hard)"><span class="deploy-filled ${cls}">${filled}</span><span class="deploy-empty">${empty}</span></span>`;
}

function freeCell(p) {
  if (p.free === "yes") return '<span class="cell-free-yes">✅ FREE</span>';
  if (p.free === "yes_limited") return '<span class="cell-free-limited">⚠️ FREE*</span>';
  return '<span class="cell-free-no">paid</span>';
}

function vendorHQCell(p) {
  const loc = p.vendor_loc || "";
  // v10 May 25: use flagFor() text-badge approach instead of emoji (Chrome/Edge Windows compat)
  let flagHtml = flagFor(loc);
  if (!flagHtml) {
    // Fallback for codes not in flagFor()
    if (/Luxembourg/i.test(loc)) flagHtml = '<span class="flag-badge flag-LU" title="Luxembourg">LU</span>';
    else if (/Norway/i.test(loc)) flagHtml = '<span class="flag-badge flag-NO" title="Norway">NO</span>';
    else if (/Europe/i.test(loc)) flagHtml = '<span class="flag-badge flag-EU" title="European Union">EU</span>';
    else if (/Community|GitHub/i.test(loc)) flagHtml = '<span class="flag-badge flag-OSS" title="Community / OSS">OSS</span>';
  }
  return `<span class="vendor-hq">${flagHtml} ${esc(loc.split(',')[0] || '-')}</span>`;
}

// ============ CELL RENDERER ============
function renderCell(col, p) {
  const v = p[col.id];
  if (col.id === "product") {
    const expanded = state.expanded.has(p.id);
    const pinned = state.pinned.has(p.id);
    const top = isTopPick(p.id);
    let badge = "";
    if (top === "🥇") badge = '<span class="medal medal-gold" title="Top pick">🥇</span>';
    else if (top === "🥈") badge = '<span class="medal medal-silver" title="Runner-up">🥈</span>';
    else if (top === "🥉") badge = '<span class="medal medal-bronze" title="Wildcard">🥉</span>';
    return `
      <div class="product-cell">
        <div class="product-info">
          <div class="product-name">${badge}${esc(p.name)}${NEW_V19.has(p.id) ? ' <span class="new-mark" title="Added in the Nov 2026 sweep">NEW</span>' : ''}${p.warning ? ` <span class="warn-mark" role="img" aria-label="Warning" title="${esc(p.warning)}">⚠️</span>` : ''}${p.product_url ? ` <a href="${esc(p.product_url)}" target="_blank" rel="noopener" class="product-link" title="Visit product page" onclick="event.stopPropagation()">↗</a>` : ''}</div>
          <div class="product-vendor">${p.vendor_url ? `<a href="${esc(p.vendor_url)}" target="_blank" rel="noopener" class="vendor-link" onclick="event.stopPropagation()">${esc(p.vendor || '')}</a>` : esc(p.vendor || '')}</div>
          <div class="row-controls">
            <button class="row-btn row-btn-details" onclick="event.stopPropagation(); toggleRow('${p.id}')" title="Open full detail card">Details</button>
            <button class="row-btn row-btn-pin ${pinned ? 'pinned' : ''}" onclick="event.stopPropagation(); togglePin('${p.id}')" title="${pinned ? 'Unpin from compare' : 'Pin to compare'}">📌${pinned ? ' Pinned' : ''}</button>
            <button class="row-btn row-btn-hide" onclick="event.stopPropagation(); hideProduct('${p.id}')" title="Hide this row">✕</button>
          </div>
        </div>
      </div>`;
  }
  if (col.id === "editor_score") return stars(p.editor_score, p);
  if (col.id === "layer") {
    let html = `<span class="layer-badge layer-${p.layer}">${p.layer}</span>`;
    if (p.secondary_layers && p.secondary_layers.length > 0) {
      html += ' ' + p.secondary_layers.map(l =>
        `<span class="layer-badge layer-secondary layer-${l}" title="Secondary layer: ${layerLabel(l)}">+${l}</span>`
      ).join(' ');
    }
    return html;
  }
  if (col.id === "cost_year_cad") return costCell(p);
  if (col.id === "free") return freeCell(p);
  if (col.id === "self_host") {
    if (v === "yes") return '<span class="b-yes">✅</span>';
    if (v === "no")  return '<span class="b-no">⛔</span>';
    if (v === "n/a (local)") return '<span class="b-na">📁 local</span>';
    return `<span class="b-text" title="${esc(v)}">${esc(String(v))}</span>`;
  }
  if (col.id === "deploy") return deployDots(v);
  if (col.id === "mobile") return mobileCell(p);
  if (col.id === "browsers") return browserCell(p);
  if (col.id === "vendor_loc") return vendorHQCell(p);
  if (col.id === "compliance") return complianceChips(v);
  if (col.id === "rto" || col.id === "rpo") return rtoBadge(v);
  if (col.id === "breaches") {
    if (v === "None") return '<span class="b-yes">✅ None</span>';
    if (v === "n/a" || v === "N/A") return '<span class="b-limited" title="No vendor accountability">⚠️ n/a</span>';
    if (!v) return '<span class="b-na">-</span>';
    return `<span class="b-breach" title="${esc(v)}">⚠️ ${esc(v)}</span>`;
  }
  if (col.id === "canada_region") {
    // v10 May 25: use flagFor('Canada') for hybrid emoji/badge rendering
    const caFlag = flagFor('Canada');
    if (v === "yes") return `<span class="b-yes" title="Yes, Canadian datacenter available">${caFlag} ✅</span>`;
    if (v === "no")  return '<span class="b-no" title="No Canadian datacenter">⛔</span>';
    const s = String(v);
    if (s.startsWith('yes')) {
      return `<span class="b-yes" title="${esc(s)}">${caFlag} ${esc(s.replace(/^yes\s*\(?/, '').replace(/\)$/, ''))}</span>`;
    }
    return `<span class="b-text" title="${esc(v)}">${esc(s)}</span>`;
  }
  if (col.id === "passkey" || col.id === "french_ui" || col.id === "mv3" || col.id === "entra_sso" ||
      col.id === "scim" || col.id === "ad_direct" || col.id === "oidc" || col.id === "travel_mode" ||
      col.id === "emergency_access" || col.id === "offline_access" || col.id === "watchtower" ||
      col.id === "webhooks" || col.id === "cm_encryption" || col.id === "siem_integration" ||
      col.id === "totp_builtin" || col.id === "free_families_perk" || col.id === "leak_detect" ||
      col.id === "one_time_share" || col.id === "cli_tool" || col.id === "public_api") {
    return boolIcon(v, col.label);
  }
  if (col.id === "gartner") {
    if (!v || v === "n/a") return '<span class="b-na">-</span>';
    const m = String(v).match(/([\d.]+)\/5/);
    if (m) return `<span class="rating-pill" title="${esc(v)}">${m[1]}<span class="rating-of">/5</span></span>`;
    return `<span class="rating-pill">${esc(v)}</span>`;
  }
  if (col.id === "g2_rating") {
    if (!v || v === "n/a") return '<span class="b-na">-</span>';
    const m = String(v).match(/([\d.]+)\/5/);
    if (m) return `<span class="rating-pill g2-pill" title="G2">${m[1]}<span class="rating-of">/5</span></span>`;
    return `<span class="rating-pill g2-pill">${esc(v)}</span>`;
  }
  if (col.id === "year_founded") return v ? `<span class="year-pill">${v}</span>` : '-';
  if (col.id === "languages") return v ? `<span class="num-pill">${v}</span>` : '-';
  if (col.id === "compliance_count") return v ? `<span class="num-pill">${v}</span>` : '-';
  if (col.id === "guest_accounts") return (v === 0 || !v) ? '-' : `<span class="num-pill">${v}</span>`;
  if (col.id === "type" || col.id === "use_case" || col.id === "vault_item_types" ||
      col.id === "ha_arch" || col.id === "backup" || col.id === "apps_compat" ||
      col.id === "mfa_methods" || col.id === "audit_log_retention" || col.id === "sla" ||
      col.id === "data_export" || col.id === "org_collections" ||
      col.id === "hibp_integration" || col.id === "dark_web_monitoring" ||
      col.id === "ad_policy_enforcement" || col.id === "itsm_integration") {
    // String-valued, render with optional simplification
    if (!v || v === "no" || v === "false" || v === false) return '<span class="b-no">⛔ No</span>';
    if (v === "yes" || v === true) return '<span class="b-yes">✅ Yes</span>';
    if (v === "n/a" || v === "N/A") return '<span class="b-na">n/a</span>';
    // For long strings, truncate with title for tooltip
    const str = String(v);
    if (col.id === "hibp_integration" || col.id === "dark_web_monitoring" || col.id === "ad_policy_enforcement" || col.id === "itsm_integration") {
      // These often start with "Yes (...)" or are "no", render compact
      if (str.toLowerCase().startsWith("yes") || str.toLowerCase().startsWith("built-in")) {
        return `<span class="b-yes" title="${esc(str)}">✅ <span class="cell-detail-text">${esc(str.replace(/^Yes \(|^Built-in \(/i, '').replace(/\)$/, ''))}</span></span>`;
      }
      if (str.toLowerCase().startsWith("via") || str.toLowerCase().startsWith("limited")) {
        return `<span class="b-limited" title="${esc(str)}">⚠️ <span class="cell-detail-text">${esc(str)}</span></span>`;
      }
      return `<span class="b-text" title="${esc(str)}">${esc(str)}</span>`;
    }
    return esc(v || '-');
  }
  return esc(v || '-');
}

function isTopPick(pid) {
  for (const layer of Object.keys(SHORTLIST)) {
    const items = SHORTLIST[layer];
    for (let i = 0; i < items.length; i++) {
      if (items[i].id === pid) {
        return ["🥇","🥈","🥉"][i];
      }
    }
  }
  return null;
}

// ============ FILTER LOGIC ============
// v19.1: normalise free-text values so toolbar filters match "yes (Docker)", "no (SaaS)", etc.
function normFree(v) {
  const s = String(v == null ? "" : v).trim().toLowerCase();
  if (s === "yes_limited" || s.startsWith("limited")) return "yes_limited";
  if (s.startsWith("yes")) return "yes";
  return "no";
}
function normSelfHost(v) {
  const s = String(v == null ? "" : v).trim().toLowerCase();
  if (s.startsWith("yes") || s.startsWith("n/a") || s.startsWith("partial")) return "yes"; // n/a = local file you hold yourself
  return "no";
}
function normCanada(v) {
  const s = String(v == null ? "" : v).trim().toLowerCase();
  if (s.startsWith("no")) return "no";
  if (/^(yes|via|self-host|local|your choice|globally|cloud: yes|ibm|oracle|limited)/.test(s)) return "yes";
  return "no";
}
// v19.1: segments + "new in Nov 2026" classification
const NEW_V19 = new Set(["ad_passreset_portal", "aliasvault", "apache_syncope", "better_auth", "bramble", "builtin_apple", "builtin_edge", "builtin_firefox", "builtin_google", "builtin_samsung", "bw_families", "certctl", "certimate", "certkit", "crypt_fyi", "dashlane_friends_family", "dashlane_premium", "descope_ciam", "enpass_personal", "evolveum_midpoint", "external_secrets_operator", "gitlab_secrets_manager", "hakanai", "hanko", "hoop_dev", "infisical_pam", "jumpserver", "kanidm", "keeforge", "keepass2", "keepassdx", "keepassium", "kloak", "lastpass_personal", "lithnet_pp", "logto", "ltb_ssp", "nordpass_enterprise", "nordpass_family", "nordpass_premium", "omnitrust_ilm", "onetime_io", "opena2a_aim", "openbao", "ots_fyi", "passwork", "phase", "pocket_id", "pomerium", "proton_pass_family", "proton_pass_free", "proton_pass_plus", "pwm_project", "rauthy", "roboform_family", "roboform_premium", "secretspec", "segura_pam", "sesame", "soffid_iam", "spiffe_spire", "strongbox", "supertokens", "teampass", "varlock", "vaultls", "voidauth", "warpgate", "zitadel"]);
const BUILTIN_IDS = new Set(["builtin_google","builtin_apple","builtin_edge","builtin_firefox","builtin_samsung"]);
const PERSONAL_IDS = new Set(["bw_free","bw_families","proton_pass_free","proton_pass_plus","proton_pass_family","nordpass_premium","nordpass_family","dashlane_premium","dashlane_friends_family","roboform_premium","roboform_family","enpass_personal","lastpass_personal","strongbox","keepassium","keepassdx","aliasvault","bramble","keepass2","keepassxc","vaultwarden"]);
function inSegment(p, seg) {
  if (seg === "new") return NEW_V19.has(p.id);
  if (seg === "builtin") return BUILTIN_IDS.has(p.id);
  if (seg === "personal") return PERSONAL_IDS.has(p.id) || BUILTIN_IDS.has(p.id);
  return true;
}
function passesFilters(p) {
  const f = state.filters;
  if (f.layer !== "all" && p.layer !== f.layer) return false;
  if (f.free  !== "all" && normFree(p.free) !== f.free)  return false;
  if (f.selfhost !== "all" && normSelfHost(p.self_host) !== f.selfhost) return false;
  if (f.canada !== "all" && normCanada(p.canada_region) !== f.canada) return false;
  if (f.segment && f.segment !== "all" && !inSegment(p, f.segment)) return false;
  if (f.search) {
    const q = f.search.toLowerCase();
    const hay = `${p.name} ${p.vendor || ''} ${p.type || ''} ${p.use_case || ''}`.toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
}

function inCurrentView(p) {
  if (state.viewmode === "shortlist") {
    return !!isTopPick(p.id);
  }
  if (state.viewmode === "compare") {
    return state.pinned.has(p.id);
  }
  return true;
}

// ============ COLUMN PICKER ============
function renderColumnPicker() {
  const container = document.getElementById("col-toggles");
  container.innerHTML = "";
  const groups = {};
  COLUMNS.forEach(col => {
    if (col.always) return;
    if (!groups[col.category]) groups[col.category] = [];
    groups[col.category].push(col);
  });
  const groupLabels = {
    identity: "Identity",
    financial: "Financial",
    deployment: "Deployment",
    clients: "Clients",
    identity_int: "Identity Integration",
    vault: "Vault Capabilities",
    sharing: "Sharing",
    security: "Security",
    admin: "Admin & Integration",
    drha: "DR / HA",
    perks: "Perks",
    secarch: "Security Architecture",
    secops: "Security Operations",
  };
  for (const cat of Object.keys(groupLabels)) {
    if (!groups[cat]) continue;
    const grp = document.createElement("div");
    grp.className = "col-group";
    grp.innerHTML = `<div class="col-group-title">${groupLabels[cat]}</div>`;
    const inner = document.createElement("div");
    inner.className = "col-group-items";
    groups[cat].forEach(col => {
      const lbl = document.createElement("label");
      lbl.className = "col-toggle";
      lbl.innerHTML = `<input type="checkbox" ${state.columns[col.id] ? "checked" : ""} data-col="${col.id}"><span>${col.label}</span>`;
      inner.appendChild(lbl);
    });
    grp.appendChild(inner);
    container.appendChild(grp);
  }
  container.querySelectorAll('input').forEach(cb => {
    cb.addEventListener('change', e => {
      state.columns[e.target.dataset.col] = e.target.checked;
      persist(LS.columns, state.columns);
      renderTable();
    });
  });
}

function applyColumnPreset(preset) {
  // v10 May 25: Clear vendor_loc filter unless this is the Quebec preset itself.
  // Fixes "sticky Quebec filter" bug where switching to Recommended kept the Quebec restriction.
  if (preset !== 'quebec' && state.colFilters && state.colFilters.vendor_loc) {
    delete state.colFilters.vendor_loc;
    persist(LS.colFilters, state.colFilters);
  }
  if (preset === 'all') {
    COLUMNS.forEach(c => state.columns[c.id] = true);
  } else if (preset === 'minimal') {
    const minimal = ['product','editor_score','layer','cost_year_cad','free','self_host','entra_sso','use_case'];
    COLUMNS.forEach(c => state.columns[c.id] = minimal.includes(c.id) || c.always);
  } else if (preset === 'recommended') {
    COLUMNS.forEach(c => state.columns[c.id] = !!c.default);
  } else if (preset === 'security') {
    // v10: expanded security preset includes new CISSP columns
    const sec = ['product','editor_score','layer','cost_year_cad','compliance','breaches',
                 'cm_encryption','leak_detect','passkey','audit_log_retention','siem_integration',
                 'canada_region',
                 'zero_knowledge_arch','kdf_algorithm','post_quantum_ready','hsm_key_custody',
                 'source_availability','pentest_cadence','bug_bounty','pam_capable'];
    COLUMNS.forEach(c => state.columns[c.id] = sec.includes(c.id) || c.always);
  } else if (preset === 'dr') {
    const dr = ['product','editor_score','layer','cost_year_cad','self_host','ha_arch','sla','rto','rpo','backup','canada_region','compliance'];
    COLUMNS.forEach(c => state.columns[c.id] = dr.includes(c.id) || c.always);
  } else if (preset === 'csuite') {
    // v10: C-suite / Executive preset, board-level decision factors
    // Compliance posture, breach history, vendor stability, market position, cost summary
    const csuite = ['product','editor_score','layer','cost_year_cad','vendor_loc','year_founded',
                    'compliance','breaches','canada_region','gartner','g2_rating','reviews_count',
                    'use_case','free','self_host'];
    COLUMNS.forEach(c => state.columns[c.id] = csuite.includes(c.id) || c.always);
  } else if (preset === 'personal') {
    // v10: Personal / influencer preset, for non-technical individuals
    // Just the essentials: price, mobile support, breach history, simple-to-understand fields
    const personal = ['product','editor_score','layer','cost_year_cad','free','mobile','browsers',
                      'breaches','passkey','leak_detect','use_case'];
    COLUMNS.forEach(c => state.columns[c.id] = personal.includes(c.id) || c.always);
  } else if (preset === 'quebec') {
    // v10: Quebec preset, filter to Quebec-built vendors only (currently Devolutions; see methodology for context on La Suite Numérique as an M365 alternative)
    // Minimal cols + apply vendor_loc filter to Quebec
    const quebec_cols = ['product','editor_score','layer','vendor_loc','cost_year_cad',
                         'compliance','canada_region','french_ui','use_case'];
    COLUMNS.forEach(c => state.columns[c.id] = quebec_cols.includes(c.id) || c.always);
    // Apply Quebec vendor filter via colFilters
    state.colFilters = state.colFilters || {};
    state.colFilters.vendor_loc = ['qc-only'];
    persist(LS.colFilters, state.colFilters);
  } else if (preset === 'smb') {
    // v10 May 25: SMB preset, restaurants, 2-4 owner partnerships, small offices
    // Practical fields: cost, free tier, mobile, browsers, simplicity (deploy), breach history
    const smb = ['product','editor_score','layer','cost_year_cad','free','mobile','browsers',
                 'self_host','breaches','passkey','canada_region','french_ui','use_case'];
    COLUMNS.forEach(c => state.columns[c.id] = smb.includes(c.id) || c.always);
  } else if (preset === 'procurement') {
    // v10 May 25: Procurement preset, pricing tiers + vendor info + breach history
    const proc = ['product','editor_score','layer','vendor_loc','year_founded','cost_year_cad',
                  'cost_5u','cost_30u','cost_300u','cost_1000u','free','self_host','oss',
                  'breaches','gartner','g2_rating'];
    COLUMNS.forEach(c => state.columns[c.id] = proc.includes(c.id) || c.always);
  } else if (preset === 'compliance') {
    // v10 May 25: Compliance audit preset, frameworks, certifications, data residency
    const comp = ['product','editor_score','layer','compliance','canada_region','vendor_loc',
                  'breaches','audit_log_retention','siem_integration','hsm_key_custody',
                  'pentest_cadence','bug_bounty','source_availability'];
    COLUMNS.forEach(c => state.columns[c.id] = comp.includes(c.id) || c.always);
  } else if (preset === 'mobile') {
    // v10 May 25: Mobile-first preset, iOS, Android, browser support
    const mob = ['product','editor_score','layer','cost_year_cad','free','ios','android',
                 'browsers','mv3','passkey','use_case'];
    COLUMNS.forEach(c => state.columns[c.id] = mob.includes(c.id) || c.always);
  } else if (preset === 'oss') {
    // v10 May 25: Open Source / Sovereignty preset, license, self-host, transparency
    const oss = ['product','editor_score','layer','self_host','oss','source_availability',
                 'cost_year_cad','free','zero_knowledge_arch','kdf_algorithm','vendor_loc','use_case'];
    COLUMNS.forEach(c => state.columns[c.id] = oss.includes(c.id) || c.always);
  } else if (preset === 'clear') {
    // Show only always-on columns
    COLUMNS.forEach(c => state.columns[c.id] = !!c.always);
  }
  persist(LS.columns, state.columns);
  renderColumnPicker();
  renderTable();
}

// v10: Reset to recommended defaults (used by "Reset view" button)
function clearAllRowFilters() {
  state.filters = { layer: 'all', free: 'all', selfhost: 'all', canada: 'all', segment: 'all', search: '' };
  state.colFilters = {};
  state.hidden = new Set();
  state.viewmode = "full";
  try { [LS.hidden, LS.filters, LS.colFilters, LS.viewmode].forEach(k => localStorage.removeItem(k)); } catch (e) {}
  location.reload();
}

function resetView() {
  applyColumnPreset('recommended');
  state.filters = { layer: 'all', free: 'all', selfhost: 'all', canada: 'all', segment: 'all', search: '' };
  // Re-sync filter dropdowns to reset state
  ['filter-layer','filter-free','filter-selfhost','filter-canada','filter-segment'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = 'all';
  });
  const searchEl = document.getElementById('filter-search');
  if (searchEl) searchEl.value = '';
  state.compact = false;
  document.body.classList.remove('compact');
  persist(LS.filters, state.filters);
  renderTable();
}

// ============ RENDER TABLE ============
function renderTable() {
  const thead = document.getElementById("thead-row");
  const tbody = document.getElementById("tbody");
  const visibleCols = COLUMNS.filter(c => state.columns[c.id] || c.always);
  
  // v10: render headers with sort indicators, resize handles, and per-column controls
  thead.innerHTML = visibleCols.map(c => {
    const cls = c.sticky ? 'sticky-left' : '';
    const tip = c.tooltip ? ` title="${esc(c.tooltip)}"` : '';
    const sortInd = state.sort.col === c.id 
      ? (state.sort.dir === 'asc' ? ' <span class="sort-ind active">▲</span>' : ' <span class="sort-ind active">▼</span>')
      : ' <span class="sort-ind">↕</span>';
    const w = state.colWidths[c.id];
    const widthAttr = w ? ` style="width:${w}px;min-width:${w}px;max-width:${w}px"` : '';
    // Per-column controls, only show on non-sticky columns (Product col is always visible)
    const hasFilter = !!getColFilterOptions(c.id);
    const activeFilter = state.colFilters[c.id] && state.colFilters[c.id].length > 0;
    const controls = !c.sticky ? `
      <span class="th-controls">
        ${hasFilter ? `<button class="th-ctrl-btn th-filter ${activeFilter ? 'active' : ''}" onclick="openColFilterPopup('${c.id}', event)" title="Filter this column">${activeFilter ? '🔽•' : '🔽'}</button>` : ''}
        ${state.sort.col === c.id ? `<button class="th-ctrl-btn th-clear-sort" onclick="event.stopPropagation(); clearSort()" title="Clear sort">✕↕</button>` : ''}
        <button class="th-ctrl-btn th-remove" onclick="event.stopPropagation(); removeColumn('${c.id}')" title="Hide this column">✕</button>
      </span>` : '';
    return `<th class="${cls}"${tip}${widthAttr} data-col="${c.id}">
      <span class="th-drag" title="Drag to reorder column">⋮⋮</span>
      <span class="th-content" onclick="toggleSort('${c.id}')">${esc(c.label)}${sortInd}</span>${controls}<span class="th-resize" data-col="${c.id}"></span>
    </th>`;
  }).join("");
  
  // Get sorted products
  const sortedProducts = getSortedProducts();
  
  tbody.innerHTML = "";
  let visibleCount = 0;
  for (const p of sortedProducts) {
    if (state.hidden.has(p.id)) continue;
    if (!passesFilters(p)) continue;
    if (!inCurrentView(p)) continue;
    if (!passesColFilters(p)) continue;  // v10: per-column inline filters
    visibleCount++;
    const tr = document.createElement("tr");
    tr.className = "product-row";
    if (state.pinned.has(p.id)) tr.classList.add("pinned-row");
    tr.dataset.pid = p.id;
    // v10 May 25: Row click opens modal, but NOT if click is on a button/link/checkbox/etc.
    // Restored from v9 behavior per user request.
    tr.style.cursor = "pointer";
    tr.addEventListener("click", (e) => {
      // Skip if click was on an interactive element
      const tag = e.target.tagName;
      if (tag === 'BUTTON' || tag === 'A' || tag === 'INPUT' || tag === 'SELECT' || tag === 'LABEL') return;
      // Skip if click was inside an interactive container (pin button wrap, filter dropdown, etc.)
      if (e.target.closest('button, a, input, select, label, .product-pin-btn, .col-filter-icon, .col-sort-btn, .col-hide-btn')) return;
      toggleRow(p.id);
    });
    tr.innerHTML = visibleCols.map(c => {
      let cls = "";
      if (c.sticky) cls = "sticky-left";
      else if (["compliance","ha_arch","use_case","mfa_methods","vault_item_types","backup"].includes(c.id)) cls = "cell-wide";
      else if (c.id === "type") cls = "cell-narrow-mid"; // v11: Type column 25% narrower than cell-mid
      else if (["vendor_loc","free","leak_detect","one_time_share","entra_sso","scim","apps_compat"].includes(c.id)) cls = "cell-mid";
      else cls = "cell-narrow";
      return `<td class="${cls}">${renderCell(c, p)}</td>`;
    }).join("");
    tbody.appendChild(tr);
    // v10: detail is rendered in modal, not inline (see renderModal / toggleRow)
  }
  const rl = document.getElementById("rubric-legend");
  if (rl && typeof RUBRIC_SUMMARY !== 'undefined') rl.textContent = RUBRIC_SUMMARY[currentLang()] || RUBRIC_SUMMARY.en;
  const vc = document.getElementById("visible-count");
  vc.textContent = `${visibleCount} of ${PRODUCTS.length} visible · ${state.hidden.size} hidden · ${state.pinned.size} pinned`;
  if (visibleCount < PRODUCTS.length) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "show-all-btn"; b.textContent = "Show all " + PRODUCTS.length;
    b.style.cssText = "margin-left:10px;padding:2px 10px;border-radius:12px;border:1px solid currentColor;background:none;color:inherit;cursor:pointer;font-size:12px";
    b.onclick = clearAllRowFilters;
    vc.appendChild(b);
  }
  document.getElementById("hero-products").textContent = PRODUCTS.length;
  renderHiddenTray();
  renderProductVisibility();
  renderCompareBar();
  renderCompareView();
  renderModal();
  // v10: re-attach resize handlers after every table render
  attachColumnResizeHandlers();
  // v10: re-parse twemoji to render flag emoji as SVG (Chrome on Windows fix)
  if (typeof parseTwemoji === 'function') parseTwemoji();
}

// v10: get a stably-sorted product array based on user's sort state (or default layer+name)
function getSortedProducts() {
  if (!state.sort.col) {
    return PRODUCTS;  // already sorted by layer+name at boot (see enrich.js)
  }
  const col = state.sort.col;
  const dir = state.sort.dir === 'desc' ? -1 : 1;
  return [...PRODUCTS].sort((a, b) => {
    let av = a[col];
    let bv = b[col];
    // Handle null/undefined, sort to end
    const an = (av === null || av === undefined), bn = (bv === null || bv === undefined);
    if (an && bn) return 0;
    if (an) return 1;
    if (bn) return -1;
    // Numeric vs string detection
    if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
    // String comparison (case-insensitive)
    av = String(av).toLowerCase();
    bv = String(bv).toLowerCase();
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

// v10: cycle sort: none → asc → desc → none (back to default layer+name)
function toggleSort(colId) {
  if (state.sort.col === colId) {
    if (state.sort.dir === 'asc') {
      state.sort.dir = 'desc';
    } else {
      // back to default
      state.sort.col = null;
      state.sort.dir = 'asc';
    }
  } else {
    state.sort.col = colId;
    state.sort.dir = 'asc';
  }
  persist(LS.sort, state.sort);
  renderTable();
}

// v10: column resize via drag of right edge of TH
let resizingCol = null;
let resizeStartX = 0;
let resizeStartWidth = 0;

function attachColumnResizeHandlers() {
  document.querySelectorAll('.th-resize').forEach(handle => {
    handle.addEventListener('mousedown', startColResize);
  });
  // v10: also attach drag-reorder handlers
  attachColumnDragHandlers();
}

// v10: Column drag-reorder. User drags a TH's drag handle to reorder columns.
// New order persists in localStorage as state.colOrder (array of col IDs).
function attachColumnDragHandlers() {
  document.querySelectorAll('th[data-col]').forEach(th => {
    th.draggable = true;
    th.addEventListener('dragstart', onColDragStart);
    th.addEventListener('dragover', onColDragOver);
    th.addEventListener('dragleave', onColDragLeave);
    th.addEventListener('drop', onColDrop);
    th.addEventListener('dragend', onColDragEnd);
  });
}

let draggedColId = null;
function onColDragStart(e) {
  // Don't initiate drag from resize handle or control buttons
  if (e.target.classList.contains('th-resize') || e.target.closest('.th-controls')) {
    e.preventDefault();
    return;
  }
  const th = e.currentTarget;
  draggedColId = th.dataset.col;
  th.classList.add('th-dragging');
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', draggedColId);
}
function onColDragOver(e) {
  e.preventDefault();
  if (!draggedColId || e.currentTarget.dataset.col === draggedColId) return;
  e.dataTransfer.dropEffect = 'move';
  e.currentTarget.classList.add('th-drop-target');
}
function onColDragLeave(e) {
  e.currentTarget.classList.remove('th-drop-target');
}
function onColDrop(e) {
  e.preventDefault();
  e.currentTarget.classList.remove('th-drop-target');
  const targetId = e.currentTarget.dataset.col;
  if (!draggedColId || draggedColId === targetId) return;
  // Reorder COLUMNS array
  const fromIdx = COLUMNS.findIndex(c => c.id === draggedColId);
  const toIdx = COLUMNS.findIndex(c => c.id === targetId);
  if (fromIdx < 0 || toIdx < 0) return;
  const [moved] = COLUMNS.splice(fromIdx, 1);
  COLUMNS.splice(toIdx, 0, moved);
  // Persist new order
  state.colOrder = COLUMNS.map(c => c.id);
  persist(LS.colOrder, state.colOrder);
  renderTable();
}
function onColDragEnd(e) {
  e.currentTarget.classList.remove('th-dragging');
  document.querySelectorAll('.th-drop-target').forEach(el => el.classList.remove('th-drop-target'));
  draggedColId = null;
}

function startColResize(e) {
  e.preventDefault();
  e.stopPropagation();
  const colId = e.target.dataset.col;
  const th = e.target.closest('th');
  if (!th) return;
  resizingCol = colId;
  resizeStartX = e.clientX;
  resizeStartWidth = th.offsetWidth;
  document.body.style.cursor = 'col-resize';
  document.body.classList.add('resizing-col');
  document.addEventListener('mousemove', doColResize);
  document.addEventListener('mouseup', endColResize);
}

function doColResize(e) {
  if (!resizingCol) return;
  const delta = e.clientX - resizeStartX;
  const newWidth = Math.max(40, resizeStartWidth + delta);
  state.colWidths[resizingCol] = newWidth;
  // Update live
  const th = document.querySelector(`th[data-col="${resizingCol}"]`);
  if (th) {
    th.style.width = newWidth + 'px';
    th.style.minWidth = newWidth + 'px';
    th.style.maxWidth = newWidth + 'px';
  }
}

function endColResize() {
  if (!resizingCol) return;
  document.body.style.cursor = '';
  document.body.classList.remove('resizing-col');
  document.removeEventListener('mousemove', doColResize);
  document.removeEventListener('mouseup', endColResize);
  persist(LS.colWidths, state.colWidths);
  resizingCol = null;
}

// v10: reset all column widths to default
function resetColumnWidths() {
  state.colWidths = {};
  persist(LS.colWidths, state.colWidths);
  renderTable();
}

// v10: remove a column from the table view
function removeColumn(colId) {
  state.columns[colId] = false;
  persist(LS.columns, state.columns);
  renderTable();
  // Re-render column picker if visible
  if (typeof renderColumnPicker === 'function') renderColumnPicker();
}

// v10: Personal Stack share, copy link to clipboard
function copyPersonalStackLink() {
  const url = window.location.origin + window.location.pathname + '#personal-stack';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(
      () => alert('Link copied to clipboard!\n\n' + url),
      () => prompt('Copy this link:', url)
    );
  } else {
    prompt('Copy this link:', url);
  }
}

// v10: clear sort and return to default (layer + name) ordering
function clearSort() {
  state.sort = { col: null, dir: 'asc' };
  persist(LS.sort, state.sort);
  renderTable();
}

// v10: Per-column filter, vendor_loc grouping, layer filter, etc.
// state.colFilters[colId] = array of allowed values (or null = no filter on this column)
function getColFilterOptions(colId) {
  // Predefined region filters for vendor_loc
  if (colId === 'vendor_loc') {
    return [
      { key: 'qc-only', label: '🇨🇦 Quebec only', match: s => /Lavaltrie|Montreal|Montréal|Quebec|Québec|QC,/i.test(s) },
      { key: 'canada',  label: '🇨🇦 Canada', match: s => /Canada|Toronto|Montreal|Quebec|Vancouver|Calgary|Lavaltrie/i.test(s) },
      { key: 'usa',     label: '🇺🇸 United States', match: s => /USA|United States|California|San Francisco|Seattle|Redmond|Boston|Chicago|Atlanta|Newton|Cleveland|Lehi|Roseland|Independence|Portland|Austin|Denver|Santa Barbara|, [A-Z]{2}/i.test(s) && !/Canada/i.test(s) },
      { key: 'eu',      label: '🇪🇺 European Union', match: s => /France|Paris|Germany|Berlin|Spain|Madrid|Lithuania|Luxembourg|Sweden|Stockholm|Italy|Netherlands|Norway|Switzerland|Geneva|Denmark|Copenhagen/i.test(s) },
      { key: 'asia',    label: '🌏 Asia / Other', match: s => /India|Noida|Japan|China|Singapore|Israel|Tel Aviv/i.test(s) },
    ];
  }
  if (colId === 'layer') {
    return [
      { key: 'L1', label: '🛡️ L1 Workforce PWM', match: l => l === 'L1' },
      { key: 'L2', label: '🔑 L2 Secrets Mgmt', match: l => l === 'L2' },
      { key: 'L3', label: '🪪 L3 Identity Provider', match: l => l === 'L3' },
      { key: 'L4', label: '🔄 L4 SSPR', match: l => l === 'L4' },
      { key: 'L5', label: '📤 L5 One-Time Share', match: l => l === 'L5' },
      { key: 'L6', label: '📜 L6 Cert Lifecycle', match: l => l === 'L6' },
      { key: 'L7', label: '🔐 L7 PAM', match: l => l === 'L7' },
      { key: 'L8', label: '📋 L8 IGA', match: l => l === 'L8' },
      { key: 'L9', label: '👥 L9 CIAM', match: l => l === 'L9' },
    ];
  }
  if (colId === 'oss') {
    return [
      { label: 'Open Source', match: v => v && v !== 'no' && v !== 'Proprietary' },
      { label: 'Proprietary', match: v => v === 'no' || v === 'Proprietary' },
    ];
  }
  if (colId === 'self_host') {
    return [
      { label: '✅ Self-host yes', match: v => v === 'yes' || (v && String(v).startsWith('yes')) },
      { label: '⛔ Cloud only', match: v => v === 'no' },
    ];
  }
  if (colId === 'free') {
    return [
      { label: '✅ Free tier available', match: v => v === 'yes' || (v && String(v).startsWith('yes')) },
      { label: '💰 Paid only', match: v => v === 'no' || v === 'paid' },
    ];
  }
  return null; // No predefined filter for this column
}

// Initialize colFilters in state if missing
if (!state.colFilters) state.colFilters = {};

function toggleColFilter(colId, optionKey) {
  if (!state.colFilters[colId]) state.colFilters[colId] = [];
  const arr = state.colFilters[colId];
  const idx = arr.indexOf(optionKey);
  if (idx >= 0) arr.splice(idx, 1);
  else arr.push(optionKey);
  if (arr.length === 0) delete state.colFilters[colId];
  persist(LS.colFilters, state.colFilters);
  renderTable();
  closeColFilterPopup();
}

function clearColFilter(colId) {
  delete state.colFilters[colId];
  persist(LS.colFilters, state.colFilters);
  renderTable();
  closeColFilterPopup();
}

function openColFilterPopup(colId, event) {
  event.stopPropagation();
  const options = getColFilterOptions(colId);
  if (!options) return;
  closeColFilterPopup();
  const popup = document.createElement('div');
  popup.className = 'col-filter-popup';
  popup.id = 'col-filter-popup';
  const active = state.colFilters[colId] || [];
  // Use key (stable) for matching, label (renderable) for display
  popup.innerHTML = `
    <div class="col-filter-head">Filter by ${esc(colId)}</div>
    ${options.map(opt => {
      const optKey = opt.key || opt.label;
      return `
      <label class="col-filter-option ${active.includes(optKey) ? 'active' : ''}">
        <input type="checkbox" ${active.includes(optKey) ? 'checked' : ''} onclick="toggleColFilter('${colId}', '${optKey.replace(/'/g, "\\'")}')">
        <span class="col-filter-label">${opt.label}</span>
      </label>`;
    }).join('')}
    ${active.length > 0 ? `<button class="col-filter-clear" onclick="clearColFilter('${colId}')">Clear filter</button>` : ''}
  `;
  const rect = event.target.getBoundingClientRect();
  popup.style.position = 'fixed';
  popup.style.top = (rect.bottom + 4) + 'px';
  popup.style.left = Math.max(8, rect.left) + 'px';
  document.body.appendChild(popup);
  setTimeout(() => {
    document.addEventListener('click', closeColFilterPopup, { once: true });
  }, 50);
}

function closeColFilterPopup() {
  const popup = document.getElementById('col-filter-popup');
  if (popup) popup.remove();
}

function passesColFilters(p) {
  for (const [colId, allowed] of Object.entries(state.colFilters)) {
    if (!allowed || allowed.length === 0) continue;
    const options = getColFilterOptions(colId);
    if (!options) continue;
    const val = p[colId];
    if (val === undefined || val === null) return false;
    // v10 May 25: match by key (stable), falls back to label for backward compatibility
    const matchingOptions = options.filter(opt => allowed.includes(opt.key || opt.label));
    const anyMatch = matchingOptions.some(opt => opt.match(val));
    if (!anyMatch) return false;
  }
  return true;
}

// v10: Reset ALL persisted state, wipes localStorage entirely. Confirmation required.
function resetAllState() {
  const msg = t('reset.confirm') !== 'reset.confirm' 
    ? t('reset.confirm')
    : "This will reset everything to defaults:\n\n" +
      "  • Language and theme\n" +
      "  • Column visibility and widths\n" +
      "  • Sort and filters\n" +
      "  • Pinned and hidden products\n" +
      "  • Expanded sections and deep dives\n\n" +
      "Continue?";
  if (!confirm(msg)) return;
  // Clear every LS.* key
  Object.values(LS).forEach(key => {
    try { localStorage.removeItem(key); } catch (e) {}
  });
  // Reload to re-bootstrap with defaults
  location.reload();
}

// ============ MODAL DETAIL VIEW ============
function renderModal() {
  let modal = document.getElementById('detail-modal');
  if (!modal) return; // template missing modal, gracefully skip
  
  const openPid = state.expanded.size > 0 ? Array.from(state.expanded)[0] : null;
  if (!openPid) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    return;
  }
  const p = PRODUCTS.find(x => x.id === openPid);
  if (!p) {
    state.expanded.clear();
    persist(LS.expanded, state.expanded);
    modal.classList.remove('open');
    return;
  }
  const body = document.getElementById('detail-modal-body');
  if (body) body.innerHTML = `
    <div class="modal-product-head">
      <div class="modal-product-name">${esc(p.name)}</div>
      <div class="modal-product-meta">
        <span class="layer-badge layer-${p.layer}">${p.layer}</span>
        ${stars(p.editor_score, p)}
        <span class="modal-product-vendor">${esc(p.vendor || '')}</span>
      </div>
    </div>
    ${renderDetail(p)}
  `;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  // Focus close button for keyboard users
  const closeBtn = document.getElementById('detail-modal-close');
  if (closeBtn) setTimeout(() => closeBtn.focus(), 50);
  // v10: re-parse twemoji in modal content (Chrome on Windows fix)
  if (typeof parseTwemoji === 'function' && body) parseTwemoji(body);
}

function closeModal() {
  state.expanded.clear();
  persist(LS.expanded, state.expanded);
  renderModal();
  renderTable(); // v10 fix: ensure row buttons reset to non-expanded visual
}

// Esc to close modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modal = document.getElementById('detail-modal');
    if (modal && modal.classList.contains('open')) {
      closeModal();
    }
  }
});

// ============ RENDER DETAIL CARD CONTENT ============
function renderDetail(p) {
  const v = p.verdict || {};
  const tierLimitations = p.tier_limitations && p.tier_limitations.length ?
    `<div class="detail-block">
      <h4>Tier limitations · What's missing & how to unlock</h4>
      <ul class="bullet-list">
        ${p.tier_limitations.map(l => `<li>${esc(l)}</li>`).join("")}
      </ul>
      ${p.tier_unlock ? `<div class="unlock-banner"><strong>To unlock:</strong> ${esc(p.tier_unlock)}</div>` : ''}
    </div>` : '';
  const freeLimitations = p.free_limitations && p.free_limitations.length ?
    `<div class="detail-block">
      <h4>Free-tier limitations · Exactly what's gated</h4>
      <ul class="bullet-list">
        ${p.free_limitations.map(l => `<li>${esc(l)}</li>`).join("")}
      </ul>
      ${p.free_unlock ? `<div class="unlock-banner"><strong>To unlock:</strong> ${esc(p.free_unlock)}</div>` : ''}
    </div>` : '';
  return `
    <div class="detail-content">
      ${p.warning ? `<div class="detail-warning" role="note"><strong>⚠️ Warning:</strong> ${esc(p.warning)}</div>` : ''}
      <div class="detail-block">
        <h4>At a glance</h4>
        <dl class="kv-grid">
          <dt title="Editor's opinionated 1-5 stars composite rating (cost, security, fit, stability). Not algorithmic, editorial judgment.">Editor's score ⓘ</dt><dd>${stars(p.editor_score, p)} ${p.editor_reasoning ? '<div class="editor-reasoning">' + esc(reasoning(p)) + '</div>' : ''}${scoreLists(p)}</dd>
          <dt>Layer</dt><dd><span class="layer-badge layer-${p.layer}">${p.layer}</span> ${layerLabel(p.layer)}${p.secondary_layers && p.secondary_layers.length > 0 ? '<br><small style="color:var(--text-muted);font-size:11px">Also serves: ' + p.secondary_layers.map(l => `<span class="layer-badge layer-secondary layer-${l}">+${l}</span> ${layerLabel(l)}`).join(', ') + '</small>' : ''}</dd>
          <dt>Type</dt><dd>${esc(p.type || '-')}</dd>
          <dt>Vendor</dt><dd>${p.vendor_url ? `<a href="${esc(p.vendor_url)}" target="_blank" rel="noopener">${esc(p.vendor || '-')}</a>` : esc(p.vendor || '-')}${p.vendor_loc ? ` · <span style="color:var(--text-muted)">${esc(p.vendor_loc)}</span>` : ''} · founded ${esc(p.year_founded || '?')}</dd>
          ${(typeof REFERENCES !== 'undefined' && REFERENCES[p.id] && REFERENCES[p.id].length) ? `<dt>References ⓘ</dt><dd><ol class="refs-list" style="margin:0;padding-left:18px;font-size:12px">${REFERENCES[p.id].map(r => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">${esc(r.label)} ↗</a>${r.date ? ` <span style="color:var(--muted,#888)">(${esc(r.date)})</span>` : ''}</li>`).join('')}</ol></dd>` : ''}
          ${p.product_url ? `<dt>Product page</dt><dd><a href="${esc(p.product_url)}" target="_blank" rel="noopener">${esc(p.product_url)} ↗</a></dd>` : ''}
          <dt>Cost · 5u</dt><dd><strong>${p.cost_5u === 0 ? '$0' : (p.cost_5u ? '$' + p.cost_5u.toLocaleString() : 'n/a')} CAD/yr</strong></dd>
          <dt>Cost · 30u</dt><dd><strong>${p.cost_30u === 0 ? '$0' : (p.cost_30u ? '$' + p.cost_30u.toLocaleString() : 'n/a')} CAD/yr</strong></dd>
          ${p.cost_note ? `<dt>Cost note</dt><dd>${esc(p.cost_note)}</dd>` : ''}
          <dt>OSS license</dt><dd>${esc(p.oss || 'Proprietary')}</dd>
          <dt title="Gartner Magic Quadrant position or Peer Insights rating">Gartner ⓘ</dt><dd>${p.gartner_url ? `<a href="${esc(p.gartner_url)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" style="color:var(--accent);text-decoration:underline;font-weight:500">${esc(p.gartner || '-')}</a> · <a href="${esc(p.gartner_url)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" style="font-size:11px;color:var(--accent)">↗ Open Gartner Peer Insights</a>` : `${esc(p.gartner || '-')} · <a href="https://www.gartner.com/reviews/home?searchString=${encodeURIComponent(p.name || '')}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" style="font-size:11px;color:var(--accent)">🔍 Search Gartner ↗</a>`}</dd>
          ${p.g2_rating ? `<dt title="G2.com peer-review rating out of 5. G2 is a software peer-review platform with 2M+ reviews from real users.">G2 rating ⓘ</dt><dd>${esc(p.g2_rating)}</dd>` : ''}
          <dt>Breaches</dt><dd>${p.breaches === 'None' ? '<span style="color:var(--success);font-weight:600">✅ None</span>' : (p.breaches === 'n/a' || p.breaches === 'N/A' ? '<span style="color:var(--warning);font-weight:600">⚠️ n/a (no vendor accountability)</span>' : esc(p.breaches || '-'))}</dd>
          <dt>Use case</dt><dd>${esc(p.use_case || '-')}${p.use_case_ref_url ? ` <a href="${esc(p.use_case_ref_url)}" target="_blank" rel="noopener" class="ref-link" title="Public reference">[ref ↗]</a>` : ''}</dd>
        </dl>
      </div>
      <div class="detail-block">
        <h4>DR / HA / Backup</h4>
        <dl class="kv-grid">
          <dt>HA architecture</dt><dd>${esc(p.ha_arch || '-')}</dd>
          <dt>Vendor SLA</dt><dd>${esc(p.sla || '-')}</dd>
          <dt>RTO</dt><dd><strong>${esc(p.rto || '-')}</strong></dd>
          <dt>RPO</dt><dd><strong>${esc(p.rpo || '-')}</strong></dd>
          <dt>Backup</dt><dd>${esc(p.backup || '-')}</dd>
          <dt>Canada DC</dt><dd>${p.canada_region === 'yes' ? '<span class="b-yes">✅ Yes</span>' : (p.canada_region === 'no' ? '<span style="color:var(--danger)">⛔ No</span>' : esc(p.canada_region))}</dd>
          <dt>Compliance</dt><dd>${esc(p.compliance || '-')}</dd>
        </dl>
      </div>
      ${freeLimitations}
      ${tierLimitations}
      <div class="detail-block full">
        <h4>Six-hat architect verdict</h4>
        <div class="hats-grid">
          <div class="hat"><div class="hat-label">🛡️ CISO</div><div class="hat-verdict">${gloss(esc(v.ciso || '-'))}</div></div>
          <div class="hat"><div class="hat-label">🏗️ Cloud</div><div class="hat-verdict">${gloss(esc(v.cloud || '-'))}</div></div>
          <div class="hat"><div class="hat-label">💻 IT</div><div class="hat-verdict">${gloss(esc(v.it || '-'))}</div></div>
          <div class="hat"><div class="hat-label">⚙️ Infra</div><div class="hat-verdict">${gloss(esc(v.infra || '-'))}</div></div>
          <div class="hat"><div class="hat-label">🚨 SRE</div><div class="hat-verdict">${gloss(esc(v.sre || '-'))}</div></div>
          <div class="hat"><div class="hat-label">👔 Owner</div><div class="hat-verdict">${gloss(esc(v.owner || '-'))}</div></div>
        </div>
        <div class="use-case"><strong>Recommended for:</strong> ${esc(p.use_case || '-')}${p.use_case_ref_url ? ` <a href="${esc(p.use_case_ref_url)}" target="_blank" rel="noopener" class="ref-link">[ref ↗]</a>` : ''}</div>
      </div>
      ${renderLayerCoverage(p)}
      <div class="detail-block full">
        <h4>🔍 Breach detection & policy enforcement</h4>
        <dl class="kv-grid kv-2col">
          <dt>Leak detection</dt><dd>${esc(p.leak_detect || '-')}</dd>
          <dt>HIBP integration</dt><dd>${esc(p.hibp_integration || '-')}</dd>
          <dt>Dark web monitoring</dt><dd>${esc(p.dark_web_monitoring || '-')}</dd>
          <dt>AD password policy enforcement</dt><dd>${esc(p.ad_policy_enforcement || '-')}</dd>
          <dt>Watchtower / vault health reports</dt><dd>${esc(p.watchtower || '-')}</dd>
          <dt>Past breaches</dt><dd>${p.breaches === 'None' ? '<span style="color:var(--success);font-weight:600">✅ None</span>' : (p.breaches === 'n/a' || p.breaches === 'N/A' ? '<span style="color:var(--warning);font-weight:600">⚠️ n/a (no vendor accountability)</span>' : esc(p.breaches || '-'))}</dd>
        </dl>
      </div>
      <div class="detail-block full">
        <h4>🔗 3rd-party integrations & automation</h4>
        <dl class="kv-grid kv-2col">
          <dt>ITSM (ticketing)</dt><dd>${esc(p.itsm_integration || '-')}</dd>
          <dt>SIEM integration</dt><dd>${esc(p.siem_integration || '-')}</dd>
          <dt>Audit log retention</dt><dd>${esc(p.audit_log_retention || '-')}</dd>
          <dt>Webhooks</dt><dd>${esc(p.webhooks || '-')}</dd>
          <dt>Public API</dt><dd>${esc(p.public_api || '-')}</dd>
          <dt>CLI tool</dt><dd>${esc(p.cli_tool || '-')}</dd>
          <dt>Entra SAML SSO</dt><dd>${esc(p.entra_sso || '-')}</dd>
          <dt>SCIM provisioning</dt><dd>${esc(p.scim || '-')}</dd>
          <dt>AD direct integration</dt><dd>${esc(p.ad_direct || '-')}</dd>
          <dt>OIDC</dt><dd>${esc(p.oidc || '-')}</dd>
        </dl>
      </div>
      <div class="detail-block full">
        <h4>Full capability detail</h4>
        <dl class="kv-grid kv-2col">
          <dt>iOS app</dt><dd>${esc(p.ios || '-')}</dd>
          <dt>Android app</dt><dd>${esc(p.android || '-')}</dd>
          <dt>Apps compatible</dt><dd>${esc(p.apps_compat || '-')}</dd>
          <dt>Browser extensions</dt><dd>${esc(p.browsers || '-')}</dd>
          <dt>MV3 compliant</dt><dd>${esc(p.mv3 || '-')}</dd>
          <dt>Passkey / FIDO2</dt><dd>${esc(p.passkey || '-')}</dd>
          <dt>MFA methods</dt><dd>${esc(p.mfa_methods || '-')}</dd>
          <dt>Vault item types</dt><dd>${esc(p.vault_item_types || '-')}</dd>
          <dt>Emergency access</dt><dd>${esc(p.emergency_access || '-')}</dd>
          <dt>Travel mode</dt><dd>${esc(p.travel_mode || '-')}</dd>
          <dt>Offline access</dt><dd>${esc(p.offline_access || '-')}</dd>
          <dt>Free Families perk</dt><dd>${esc(p.free_families_perk || '-')}</dd>
          <dt>One-time share</dt><dd>${esc(p.one_time_share || '-')}</dd>
          <dt>Org collections</dt><dd>${esc(p.org_collections || '-')}</dd>
          <dt>Guest accounts</dt><dd>${esc(p.guest_accounts || '-')}</dd>
          <dt>Customer-managed keys</dt><dd>${esc(p.cm_encryption || '-')}</dd>
          <dt>Data export</dt><dd>${esc(p.data_export || '-')}</dd>
          <dt>French UI</dt><dd>${esc(p.french_ui || '-')} (${p.languages || '?'} languages)</dd>
          <dt>Deploy complexity</dt><dd>${esc(p.deploy || '-')} (1=easy, 5=hard)</dd>
        </dl>
      </div>
    </div>
  `;
}

// v10 May 25: 9-Layer Coverage Map for product modal
// Shows ✅/⚠️/❌ for each of the 9 layers + brief description of what THIS product does (or doesn't do) at that layer.
function renderLayerCoverage(p) {
  const primary = p.layer;
  const secondary = p.secondary_layers || [];
  // Per-product layer coverage notes, keyed by product id, falls back to generic description for primary layer
  const COVERAGE_NOTES = {
    // Bitwarden family
    bw_enterprise: { L1: 'Full PWM vault + admin policies + SSO + SCIM', L2: 'Bitwarden Secrets Manager (separate add-on)', L5: 'Bitwarden Send built-in (text + file, 1GB)' },
    bw_teams_cloud: { L1: 'Team vault + Directory Connector + basic policies', L5: 'Bitwarden Send built-in' },
    bw_premium: { L1: 'Personal PWM with attachments + emergency access + premium 2FA' },
    bw_free: { L1: 'Unlimited passwords on unlimited devices, 1 user' },
    keeper_enterprise: { L1: 'Enterprise PWM + SSO + role-based vaults', L2: 'Keeper Secrets Manager included in higher tiers', L5: 'One-Time Share built-in', L7: 'KeeperPAM available as add-on' },
    keeper_business: { L1: 'Business PWM with team folders', L2: 'Add-on Keeper Secrets Manager', L5: 'One-Time Share' },
    keeper_personal: { L1: 'Personal vault with passkey support' },
    // 1Password
    "1pwd_business": { L1: 'Business PWM with Secret Key + Watchtower', L2: '1Password Developer (CLI + Secrets Automation)', L5: 'Item Sharing (1-time public links)' },
    "1pwd_family": { L1: 'Family vault for 6 people with shared collections' },
    // Teleport
    teleport: { L7: 'Primary: SSH + K8s + DB + app access with session recording, JIT', L2: 'Machine ID issues short-lived certs to apps (secrets-adjacent)' },
    // Microsoft
    entra_p2: { L3: 'Workforce IdP with conditional access, identity protection', L7: 'Privileged Identity Management (PIM) bundled' },
    ad_cs: { L6: 'Windows-native PKI + auto-enrollment', L3: 'Tightly integrated with AD domain identity' },
    // HashiCorp
    vault_pki: { L6: 'PKI secrets engine, internal CA + cert issuance', L2: 'Part of HashiCorp Vault secrets platform' },
    // JumpCloud
    jumpcloud: { L3: 'Cloud directory + SSO + MFA', L7: 'Just-In-Time Access add-on' },
    // SailPoint
    sailpoint_password_mgmt: { L4: 'SSPR via SailPoint password sync', L8: 'Integrated with SailPoint Identity Security Cloud' },
    // BeyondTrust
    beyondtrust_password_safe: { L1: 'Enterprise PWM with rotation', L7: 'Adjacent to BeyondTrust PRA for privileged sessions' },
  };
  const notes = COVERAGE_NOTES[p.id] || {};
  // Default coverage: primary layer = ✅, secondary = ✅, others = blank/missing
  const layers = ['L1','L2','L3','L4','L5','L6','L7','L8','L9'];
  const rows = layers.map(l => {
    let status, note;
    if (l === primary) {
      status = '<span style="color:#16a34a;font-weight:700">✅</span>';
      note = notes[l] || `Primary: ${layerLabel(l)}`;
    } else if (secondary.includes(l)) {
      status = '<span style="color:#0ea5e9;font-weight:700">✅</span>';
      note = notes[l] || `Secondary: ${layerLabel(l)} (additional capability)`;
    } else if (notes[l]) {
      // Has a specific note even though not flagged primary/secondary (rare, partial coverage)
      status = '<span style="color:#f59e0b;font-weight:700">⚠️</span>';
      note = notes[l];
    } else {
      status = '<span style="color:var(--text-muted)">-</span>';
      note = '<span style="color:var(--text-muted);font-style:italic">Not covered by this product</span>';
    }
    return `
      <tr>
        <td style="white-space:nowrap"><span class="layer-badge layer-${l}">${l}</span></td>
        <td style="font-weight:600">${layerLabel(l)}</td>
        <td style="text-align:center">${status}</td>
        <td>${note}</td>
      </tr>`;
  }).join('');
  return `
    <div class="detail-block full">
      <h4>🗂️ 9-Layer Coverage Map</h4>
      <p style="font-size:12.5px;color:var(--text-muted);margin:0 0 10px">
        Where ${esc(p.name)} fits in the 9-layer credential security framework. ✅ green = primary, ✅ blue = secondary, = not covered.
      </p>
      <table style="width:100%;border-collapse:collapse;font-size:13px">
        <thead style="background:var(--bg-soft)">
          <tr>
            <th style="text-align:left;padding:6px 8px;border-bottom:1px solid var(--border)">Layer</th>
            <th style="text-align:left;padding:6px 8px;border-bottom:1px solid var(--border)">Category</th>
            <th style="text-align:center;padding:6px 8px;border-bottom:1px solid var(--border);width:60px">Covers?</th>
            <th style="text-align:left;padding:6px 8px;border-bottom:1px solid var(--border)">What ${esc(p.name)} does at this layer</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}

function layerLabel(l) {
  return {
    L1: 'Workforce Password Manager',
    L2: 'Secrets Management (API/Machine)',
    L3: 'Identity Provider',
    L4: 'Self-Service Password Reset',
    L5: 'One-Time Secret Sharing',
    L6: 'Certificate Lifecycle Management',
    L7: 'Privileged Access Management (PAM)',
    L8: 'Identity Governance & Administration (IGA)',
    L9: 'Customer Identity & Access Management (CIAM)'
  }[l] || l;
}

// ============ ROW INTERACTIONS ============
function toggleRow(pid) {
  // v10: modal semantics, only one product detail open at a time
  if (state.expanded.has(pid)) {
    state.expanded.delete(pid);
  } else {
    state.expanded.clear();
    state.expanded.add(pid);
  }
  persist(LS.expanded, state.expanded);
  renderTable();
}
function hideProduct(pid) {
  state.hidden.add(pid);
  state.expanded.delete(pid);
  state.pinned.delete(pid);
  persist(LS.hidden, state.hidden);
  persist(LS.expanded, state.expanded);
  persist(LS.pinned, state.pinned);
  renderTable();
}
function restoreProduct(pid) {
  state.hidden.delete(pid);
  persist(LS.hidden, state.hidden);
  renderTable();
}
function togglePin(pid) {
  if (state.pinned.has(pid)) state.pinned.delete(pid);
  else state.pinned.add(pid);
  persist(LS.pinned, state.pinned);
  renderTable();
}
function unpinProduct(pid) {
  state.pinned.delete(pid);
  persist(LS.pinned, state.pinned);
  renderTable();
}
function clearPinned() {
  state.pinned.clear();
  persist(LS.pinned, state.pinned);
  renderTable();
}
function pinStack(stackId) {
  const stack = STACKS.find(s => s.id === stackId);
  if (!stack) return;
  state.pinned.clear();
  stack.picks.forEach(id => state.pinned.add(id));
  persist(LS.pinned, state.pinned);
  state.viewmode = "compare";
  persist(LS.viewmode, state.viewmode);
  document.querySelectorAll('.view-tab').forEach(t => t.classList.toggle('active', t.dataset.mode === state.viewmode));
  renderTable();
  document.getElementById("compare-view").scrollIntoView({ behavior: 'smooth' });
}

// ============ HIDDEN TRAY ============
function renderHiddenTray() {
  const tray = document.getElementById("hidden-tray");
  const list = document.getElementById("hidden-list");
  const count = document.getElementById("hidden-count");
  if (state.hidden.size === 0) {
    tray.style.display = "none";
    return;
  }
  tray.style.display = "block";
  count.textContent = state.hidden.size;
  list.innerHTML = "";
  for (const pid of state.hidden) {
    const p = PRODUCTS.find(x => x.id === pid);
    if (!p) continue;
    const chip = document.createElement("div");
    chip.className = "hidden-chip";
    chip.innerHTML = `<span><span class="layer-badge layer-${p.layer}">${p.layer}</span> ${esc(p.name)}</span><button class="hidden-chip-restore" onclick="restoreProduct('${p.id}')">Restore</button>`;
    list.appendChild(chip);
  }
}

// ============ PRODUCT VISIBILITY PANEL ============
function renderProductVisibility() {
  const grid = document.getElementById("product-visibility-grid");
  const stats = document.getElementById("pv-stats");
  if (!grid || !stats) return;
  const total = PRODUCTS.length;
  const visible = total - state.hidden.size;
  stats.textContent = `${visible} visible / ${total} total`;

  grid.innerHTML = "";
  const layerOrder = ["L1", "L2", "L3", "L4", "L5"];
  const layerNames = {
    L1: "L1 · Workforce PWM",
    L2: "L2 · Secrets Mgmt",
    L3: "L3 · Identity Provider",
    L4: "L4 · SSPR",
    L5: "L5 · One-Time Share",
  };
  for (const layer of layerOrder) {
    const layerProducts = PRODUCTS.filter(p => p.layer === layer);
    if (layerProducts.length === 0) continue;
    const header = document.createElement("div");
    header.className = "pv-layer-header";
    const layerVisible = layerProducts.filter(p => !state.hidden.has(p.id)).length;
    header.innerHTML = `<span class="layer-badge layer-${layer}">${layer}</span> ${layerNames[layer]} <span style="color:var(--text-faint);font-weight:400;text-transform:none;letter-spacing:0">(${layerVisible}/${layerProducts.length})</span> <button class="btn-mini" style="float:right" onclick="toggleLayerVisibility('${layer}')">Toggle layer</button>`;
    grid.appendChild(header);
    for (const p of layerProducts) {
      const isVisible = !state.hidden.has(p.id);
      const medal = isTopPick(p.id) || '';
      const label = document.createElement("label");
      label.className = "pv-checkbox";
      label.innerHTML = `
        <input type="checkbox" ${isVisible ? "checked" : ""} data-pv-id="${p.id}">
        <span class="pv-medal">${medal}</span>
        <span class="pv-checkbox-label" title="${esc(p.name)}: ${esc(p.vendor || '')}">${esc(p.name)}</span>
      `;
      grid.appendChild(label);
    }
  }
  grid.querySelectorAll('input[data-pv-id]').forEach(cb => {
    cb.addEventListener('change', e => {
      const pid = e.target.dataset.pvId;
      if (e.target.checked) state.hidden.delete(pid);
      else state.hidden.add(pid);
      persist(LS.hidden, state.hidden);
      renderTable();
      renderProductVisibility();
    });
  });
}

function toggleLayerVisibility(layer) {
  const layerProducts = PRODUCTS.filter(p => p.layer === layer);
  const allHidden = layerProducts.every(p => state.hidden.has(p.id));
  if (allHidden) {
    // Show all in this layer
    layerProducts.forEach(p => state.hidden.delete(p.id));
  } else {
    // Hide all in this layer
    layerProducts.forEach(p => state.hidden.add(p.id));
  }
  persist(LS.hidden, state.hidden);
  renderTable();
  renderProductVisibility();
}

function showAllProducts() {
  state.hidden.clear();
  persist(LS.hidden, state.hidden);
  renderTable();
  renderProductVisibility();
}

function hideAllProducts() {
  PRODUCTS.forEach(p => state.hidden.add(p.id));
  persist(LS.hidden, state.hidden);
  renderTable();
  renderProductVisibility();
}

function showOnlyShortlist() {
  state.hidden.clear();
  PRODUCTS.forEach(p => {
    if (!isTopPick(p.id)) state.hidden.add(p.id);
  });
  persist(LS.hidden, state.hidden);
  renderTable();
  renderProductVisibility();
}

// ============ COMPARE BAR & VIEW ============
function renderCompareBar() {
  const bar = document.getElementById("compare-bar");
  if (state.pinned.size === 0) { bar.style.display = "none"; return; }
  bar.style.display = "flex";
  const chips = Array.from(state.pinned).map(pid => {
    const p = PRODUCTS.find(x => x.id === pid);
    if (!p) return "";
    return `<span class="pin-chip"><span class="layer-badge layer-${p.layer}">${p.layer}</span> ${esc(p.name)} <button onclick="unpinProduct('${p.id}')" title="Unpin">✕</button></span>`;
  }).join("");
  document.getElementById("compare-bar-chips").innerHTML = chips;
  document.getElementById("compare-bar-count").textContent = state.pinned.size;
}

function renderCompareView() {
  const cv = document.getElementById("compare-view");
  if (state.pinned.size < 2) { cv.style.display = "none"; return; }
  cv.style.display = "block";
  const pinnedProducts = Array.from(state.pinned).map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);

  // Determine winners per row
  const winners = {};
  // Lowest cost wins
  ["cost_5u","cost_30u"].forEach(field => {
    const vals = pinnedProducts.map(p => p[field]).filter(x => x !== null && x !== undefined);
    if (vals.length) {
      const min = Math.min(...vals);
      winners[field] = pinnedProducts.filter(p => p[field] === min).map(p => p.id);
    }
  });
  // Higher editor_score wins
  const scores = pinnedProducts.map(p => p.editor_score).filter(x => x !== null && x !== undefined);
  if (scores.length) {
    const max = Math.max(...scores);
    winners.editor_score = pinnedProducts.filter(p => p.editor_score === max).map(p => p.id);
  }
  // Boolean: yes wins over no
  ["self_host","passkey","french_ui","entra_sso","scim","canada_region","mv3","watchtower","ad_direct","webhooks","siem_integration","public_api","cli_tool","emergency_access","offline_access","travel_mode","oidc","totp_builtin"].forEach(field => {
    const yesProducts = pinnedProducts.filter(p => p[field] === "yes" || p[field] === true || (typeof p[field] === "string" && p[field].toLowerCase().startsWith("yes") && !p[field].includes("limited")));
    if (yesProducts.length > 0 && yesProducts.length < pinnedProducts.length) {
      winners[field] = yesProducts.map(p => p.id);
    }
  });
  // Breaches: None wins
  const noBreach = pinnedProducts.filter(p => p.breaches === "None").map(p => p.id);
  if (noBreach.length > 0 && noBreach.length < pinnedProducts.length) winners.breaches = noBreach;
  // More languages, more compliance frameworks, more reviews
  ["languages","compliance_count","reviews_count","browser_count","year_founded"].forEach(field => {
    const vals = pinnedProducts.map(p => p[field]).filter(x => typeof x === "number" && x > 0);
    if (vals.length) {
      const max = field === "year_founded" ? Math.min(...vals) : Math.max(...vals); // older year_founded wins
      winners[field] = pinnedProducts.filter(p => p[field] === max).map(p => p.id);
    }
  });
  // RTO/RPO: green-tier wins
  const rtoRank = (s) => {
    if (!s) return 99;
    const v = String(s).toLowerCase();
    if (v.includes("< 15") || v.includes("15min") || v.includes("minutes")) return 1;
    if (v.includes("< 1") || v.includes("<1") || v.includes("1hr") || v.includes("1 hour")) return 2;
    if (v.includes("< 4") || v.includes("4hr") || v.includes("4 hour")) return 3;
    if (v.includes("day") || v.includes("hours")) return 4;
    return 99;
  };
  ["rto","rpo"].forEach(field => {
    const ranks = pinnedProducts.map(p => ({ id: p.id, rank: rtoRank(p[field]) }));
    const minRank = Math.min(...ranks.map(r => r.rank));
    if (minRank < 99) winners[field] = ranks.filter(r => r.rank === minRank).map(r => r.id);
  });

  // Build comparison rows
  const rows = [
    { id: "editor_score", label: "🌟 Editor's score", fn: p => stars(p.editor_score, p),
    tooltip: "Editor's score (1-5 stars), opinionated composite rating reflecting cost, security, fit, stability. Editorial judgment, not algorithmic. Not an endorsement." },
    { id: "layer", label: "Layer", fn: p => `<span class="layer-badge layer-${p.layer}">${p.layer}</span> ${layerLabel(p.layer)}` },
    { id: "type", label: "Type", fn: p => esc(p.type) },
    { id: "vendor_loc", label: "Vendor HQ", fn: p => vendorHQCell(p) },
    { id: "year_founded", label: "Year founded", fn: p => p.year_founded ? `<span class="year-pill">${p.year_founded}</span>` : '-' },
    { id: "cost_5u", label: "Cost · 5 users / yr", fn: p => p.cost_5u !== null && p.cost_5u !== undefined ? `<strong>$${p.cost_5u.toLocaleString()} CAD</strong>` : (p.cost_note ? '<span class="cost-note">' + esc(p.cost_note) + '</span>' : 'n/a') },
    { id: "cost_30u", label: "Cost · 30 users / yr", fn: p => p.cost_30u !== null && p.cost_30u !== undefined ? `<strong>$${p.cost_30u.toLocaleString()} CAD</strong>` : (p.cost_note ? '<span class="cost-note">' + esc(p.cost_note) + '</span>' : 'n/a') },
    { id: "oss_license", label: "OSS license", fn: p => esc(p.oss || 'Proprietary') },
    { id: "free", label: "Free tier", fn: p => freeCell(p) },
    { id: "self_host", label: "Self-host", fn: p => p.self_host === "yes" ? '<span class="b-yes">✅ Yes</span>' : (p.self_host === "no" ? '<span class="b-no">⛔ No</span>' : esc(p.self_host)) },
    { id: "deploy", label: "Deploy complexity", fn: p => deployDots(p.deploy) },
    { id: "apps_compat", label: "Apps compatible", fn: p => esc(p.apps_compat || '-') },
    { id: "mobile", label: "📱 Mobile apps", fn: p => mobileCell(p) },
    { id: "browser_count", label: "🌐 Browser exts", fn: p => browserCell(p) },
    { id: "mv3", label: "MV3 compliant", fn: p => boolIcon(p.mv3),
    tooltip: "Manifest V3: Chrome's browser extension API standard (mandatory since 2024)" },
    { id: "passkey", label: "Passkey / FIDO2", fn: p => boolIcon(p.passkey) },
    { id: "mfa_methods", label: "MFA methods", fn: p => esc(p.mfa_methods || '-') },
    { id: "entra_sso", label: "Entra SAML SSO", fn: p => boolIcon(p.entra_sso),
    tooltip: "Microsoft Entra ID (Azure AD) SSO integration" },
    { id: "scim", label: "SCIM", fn: p => boolIcon(p.scim),
    tooltip: "SCIM, automated user provisioning protocol" },
    { id: "ad_direct", label: "AD direct", fn: p => boolIcon(p.ad_direct) },
    { id: "oidc", label: "OIDC", fn: p => boolIcon(p.oidc),
    tooltip: "OpenID Connect, modern federation protocol" },
    { id: "vault_item_types", label: "Vault item types", fn: p => esc(p.vault_item_types || '-') },
    { id: "totp_builtin", label: "TOTP built-in", fn: p => boolIcon(p.totp_builtin) },
    { id: "emergency_access", label: "Emergency access", fn: p => boolIcon(p.emergency_access) },
    { id: "travel_mode", label: "Travel mode", fn: p => boolIcon(p.travel_mode) },
    { id: "offline_access", label: "Offline access", fn: p => boolIcon(p.offline_access) },
    { id: "watchtower", label: "Vault health reports", fn: p => boolIcon(p.watchtower) },
    { id: "one_time_share", label: "1-time secret share", fn: p => esc(p.one_time_share || '-') },
    { id: "guest_accounts", label: "Guest accounts", fn: p => p.guest_accounts ? `<span class="num-pill">${p.guest_accounts}</span>` : '-' },
    { id: "leak_detect", label: "Leak detection", fn: p => esc(p.leak_detect || '-'),
    tooltip: "Built-in breach / leaked password detection (HIBP integration)" },
    { id: "hibp_integration", label: "HIBP integration", fn: p => esc(p.hibp_integration || '-') },
    { id: "dark_web_monitoring", label: "Dark web monitoring", fn: p => esc(p.dark_web_monitoring || '-') },
    { id: "ad_policy_enforcement", label: "AD password policy enforcement", fn: p => esc(p.ad_policy_enforcement || '-') },
    { id: "compliance", label: "Compliance frameworks", fn: p => {
      // v10: in compare view, show icons AND full text breakdown for clarity
      if (!p.compliance) return '<span class="b-na">-</span>';
      const icons = complianceChips(p.compliance);
      const text = `<div class="compare-compliance-text">${esc(p.compliance)}</div>`;
      return `${icons}${text}`;
    }},
    { id: "compliance_count", label: "# compliance frameworks", fn: p => p.compliance_count ? `<span class="num-pill">${p.compliance_count}</span>` : '-' },
    { id: "breaches", label: "Past breaches", fn: p => p.breaches === "None" ? '<span class="b-yes">✅ None</span>' : (p.breaches === "n/a" || p.breaches === "N/A" ? '<span class="b-limited">⚠️ n/a</span>' : `<span class="b-breach">⚠️ ${esc(p.breaches || '-')}</span>`) },
    { id: "cm_encryption", label: "Customer-managed keys", fn: p => boolIcon(p.cm_encryption),
    tooltip: "Customer-managed encryption, customer holds encryption keys" },
    { id: "audit_log_retention", label: "Audit log retention", fn: p => esc(p.audit_log_retention || '-'),
    tooltip: "How long audit logs are retained" },
    { id: "siem_integration", label: "SIEM integration", fn: p => boolIcon(p.siem_integration),
    tooltip: "SIEM integration: Splunk, Sentinel, QRadar, etc." },
    { id: "itsm_integration", label: "ITSM / ticketing integration", fn: p => esc(p.itsm_integration || '-') },
    { id: "public_api", label: "Public API", fn: p => boolIcon(p.public_api) },
    { id: "cli_tool", label: "CLI tool", fn: p => p.cli_tool && p.cli_tool !== false ? `<code class="cli-code">${esc(p.cli_tool)}</code>` : '⛔' },
    { id: "webhooks", label: "Webhooks", fn: p => boolIcon(p.webhooks) },
    { id: "data_export", label: "Data export", fn: p => esc(p.data_export || '-') },
    { id: "ha_arch", label: "HA architecture", fn: p => esc(p.ha_arch || '-'),
    tooltip: "High Availability architecture" },
    { id: "sla", label: "Vendor SLA", fn: p => esc(p.sla || '-'),
    tooltip: "Service Level Agreement, vendor uptime commitment" },
    { id: "rto", label: "RTO", fn: p => rtoBadge(p.rto),
    tooltip: "Recovery Time Objective, how quickly the service can be restored after an outage" },
    { id: "rpo", label: "RPO", fn: p => rtoBadge(p.rpo),
    tooltip: "Recovery Point Objective, maximum data loss tolerated (last backup ago)" },
    { id: "backup", label: "Backup model", fn: p => esc(p.backup || '-') },
    { id: "canada_region", label: "CA Canadian DC", fn: p => p.canada_region === "yes" ? '<span class="b-yes">✅ Yes</span>' : (p.canada_region === "no" ? '<span class="b-no">⛔ No</span>' : esc(p.canada_region)),
    tooltip: "Canadian datacenter availability (Law 25 / sovereignty)" },
    { id: "free_families_perk", label: "Free Families perk", fn: p => esc(p.free_families_perk || '-'),
    tooltip: "Free Families plan benefit (typically only available on Enterprise tier)" },
    { id: "languages", label: "# Languages supported", fn: p => p.languages ? `<span class="num-pill">${p.languages}</span>` : '-' },
    { id: "french_ui", label: "French UI", fn: p => boolIcon(p.french_ui),
    tooltip: "French UI quality (relevant for Quebec / France procurement)" },
    { id: "gartner", label: "Gartner Peer Insights", fn: p => p.gartner_url ? `<a href="${esc(p.gartner_url)}" target="_blank" rel="noopener">${esc(p.gartner || '-')} ↗</a>` : esc(p.gartner || '-'),
    tooltip: "Gartner Magic Quadrant position or Peer Insights rating" },
    { id: "g2_rating", label: "G2 rating", fn: p => esc(p.g2_rating || '-'),
    tooltip: "G2.com peer-review rating (out of 5). G2 = software peer-review platform with 2M+ reviews." },
    { id: "reviews_count", label: "# Reviews", fn: p => p.reviews_count ? `<span class="num-pill">${p.reviews_count}</span>` : '-' },
    // v10: new columns added to compare view
    { id: "ai_features", label: "🤖 AI features", fn: p => esc(p.ai_features || '-'),
    tooltip: "AI-driven features (risk scoring, credential brokering, breach detection)" },
    { id: "idp_type", label: "IdP deployment type", fn: p => esc(p.idp_type || '-'),
    tooltip: "Identity provider deployment type (Cloud SaaS / Self-hosted OSS / Hybrid)" },
    { id: "source_availability", label: "Source availability", fn: p => esc(p.source_availability || '-'),
    tooltip: "Source code availability, open source / source-available / proprietary" },
    { id: "zero_knowledge_arch", label: "Zero-knowledge", fn: p => esc(p.zero_knowledge_arch || '-'),
    tooltip: "Zero-knowledge architecture, vendor cannot decrypt user data" },
    { id: "kdf_algorithm", label: "KDF algorithm", fn: p => esc(p.kdf_algorithm || '-'),
    tooltip: "Key Derivation Function, how master password is stretched into encryption key" },
    { id: "post_quantum_ready", label: "Post-quantum ready", fn: p => esc(p.post_quantum_ready || '-'),
    tooltip: "Post-quantum cryptography readiness (NIST PQC: ML-KEM, ML-DSA)" },
    { id: "hsm_key_custody", label: "HSM key custody", fn: p => esc(p.hsm_key_custody || '-'),
    tooltip: "Hardware Security Module: FIPS 140 hardware-backed key custody" },
    { id: "pentest_cadence", label: "Pentest cadence", fn: p => esc(p.pentest_cadence || '-'),
    tooltip: "Frequency / public availability of third-party penetration tests" },
    { id: "bug_bounty", label: "Bug bounty", fn: p => esc(p.bug_bounty || '-'),
    tooltip: "Bug bounty program, public vulnerability disclosure program" },
    { id: "dynamic_secrets", label: "Dynamic secrets", fn: p => esc(p.dynamic_secrets || '-'),
    tooltip: "Dynamic secrets, short-lived, on-demand credentials (Vault-style)" },
    { id: "session_recording", label: "Session recording", fn: p => esc(p.session_recording || '-'),
    tooltip: "Session recording, for privileged access auditing (PAM feature)" },
    { id: "pam_capable", label: "PAM capable", fn: p => boolIcon(p.pam_capable),
    tooltip: "PAM capability, meets Gartner Privileged Access Management criteria" },
    { id: "use_case", label: "Use case", fn: p => esc(p.use_case || '-') + (p.use_case_ref_url ? ` <a href="${esc(p.use_case_ref_url)}" target="_blank" rel="noopener" class="ref-link">[ref ↗]</a>` : '') },
  ];

  const hats = [
    ["🛡️ CISO","ciso"],
    ["🏗️ Cloud Arch.","cloud"],
    ["💻 IT Arch.","it"],
    ["⚙️ Infra Arch.","infra"],
    ["🚨 SRE","sre"],
    ["👔 Business Owner","owner"],
  ];

  const orient = state.compareOrientation;
  const tableClass = orient === "products-as-rows" ? "compare-table transposed" : "compare-table"; // "products-as-columns" or "products-as-rows"
  const orientLabel = orient === "products-as-columns"
    ? "Products → columns · Dimensions → rows"
    : "Products → rows · Dimensions → columns";
  const toggleBtn = `<div class="compare-controls">
    <span class="compare-orient-label">${orientLabel}</span>
    <button class="btn" onclick="toggleCompareOrientation()">🔄 Transpose</button>
  </div>`;

  let mainTable, hatTable;

  if (orient === "products-as-columns") {
    // Default: dimensions as rows, products as columns
    mainTable = `
    <table class="${tableClass}">
      <thead>
        <tr>
          <th class="cmp-dim">Dimension</th>
          ${pinnedProducts.map(p => `<th class="cmp-prod"><div class="cmp-prod-name">${esc(p.name)}</div><div class="cmp-prod-vendor"><span class="layer-badge layer-${p.layer}">${p.layer}</span> ${esc(p.vendor)}</div><button class="cmp-unpin" onclick="unpinProduct('${p.id}')" title="Remove">✕</button></th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${rows.map(row => `
          <tr>
            <td class="cmp-dim">${row.label}</td>
            ${pinnedProducts.map(p => {
              const isWinner = winners[row.id] && winners[row.id].includes(p.id);
              return `<td class="cmp-cell ${isWinner ? 'cmp-winner' : ''}">${row.fn(p)}${isWinner ? ' <span class="trophy">🏆</span>' : ''}</td>`;
            }).join("")}
          </tr>
        `).join("")}
      </tbody>
    </table>`;
    hatTable = `
    <h3 style="margin-top:32px">Six-hat verdicts side-by-side</h3>
    <table class="${tableClass}">
      <thead>
        <tr>
          <th class="cmp-dim">Stakeholder</th>
          ${pinnedProducts.map(p => `<th class="cmp-prod"><div class="cmp-prod-name">${esc(p.name)}</div></th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${hats.map(([lbl,key]) => `
          <tr>
            <td class="cmp-dim hat-dim">${lbl}</td>
            ${pinnedProducts.map(p => `<td class="cmp-cell hat-cell">${esc((p.verdict || {})[key] || '-')}</td>`).join("")}
          </tr>
        `).join("")}
      </tbody>
    </table>`;
  } else {
    // Transposed: products as rows, dimensions as columns
    mainTable = `
    <table class="${tableClass}">
      <thead>
        <tr>
          <th class="cmp-dim">Product</th>
          ${rows.map(row => `<th class="cmp-prod"><div class="cmp-prod-name" style="font-size:11px">${esc(row.label)}</div></th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${pinnedProducts.map(p => `
          <tr>
            <td class="cmp-dim"><div class="cmp-prod-name">${esc(p.name)}</div><div class="cmp-prod-vendor"><span class="layer-badge layer-${p.layer}">${p.layer}</span> ${esc(p.vendor)}</div><button class="cmp-unpin" onclick="unpinProduct('${p.id}')" title="Remove" style="position:static;margin-top:4px">✕ Unpin</button></td>
            ${rows.map(row => {
              const isWinner = winners[row.id] && winners[row.id].includes(p.id);
              return `<td class="cmp-cell ${isWinner ? 'cmp-winner' : ''}">${row.fn(p)}${isWinner ? ' <span class="trophy">🏆</span>' : ''}</td>`;
            }).join("")}
          </tr>
        `).join("")}
      </tbody>
    </table>`;
    hatTable = `
    <h3 style="margin-top:32px">Six-hat verdicts side-by-side</h3>
    <table class="${tableClass}">
      <thead>
        <tr>
          <th class="cmp-dim">Product</th>
          ${hats.map(([lbl]) => `<th class="cmp-prod"><div class="cmp-prod-name" style="font-size:11px">${esc(lbl)}</div></th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${pinnedProducts.map(p => `
          <tr>
            <td class="cmp-dim hat-dim"><div class="cmp-prod-name">${esc(p.name)}</div></td>
            ${hats.map(([,key]) => `<td class="cmp-cell hat-cell">${esc((p.verdict || {})[key] || '-')}</td>`).join("")}
          </tr>
        `).join("")}
      </tbody>
    </table>`;
  }

  const tableHtml = toggleBtn + mainTable + hatTable;
  document.getElementById("compare-view-body").innerHTML = tableHtml;
  // v10: re-parse twemoji to render flag emoji in compare table (Chrome on Windows fix)
  if (typeof parseTwemoji === 'function') parseTwemoji(document.getElementById("compare-view-body"));
}

// ============ SHORTLIST ============
function renderShortlist() {
  const container = document.getElementById("shortlist-container");
  container.innerHTML = "";
  const layerTitles = {
    L1: "🛡️ L1 · Workforce Password Manager",
    L2: "🔑 L2 · Secrets Management (API/Machine)",
    L3: "🪪 L3 · Identity Provider",
    L4: "🔄 L4 · Self-Service Password Reset",
    L5: "🔗 L5 · One-Time Secret Sharing",
    L6: "📜 L6 · Certificate Lifecycle Management",
    L7: "🔐 L7 · Privileged Access Management (PAM)",
    L8: "📋 L8 · Identity Governance & Administration (IGA)",
    L9: "👥 L9 · Customer Identity & Access Management (CIAM)",
  };
  for (const layer of ["L1","L2","L3","L4","L5","L6","L7","L8","L9"]) {
    const items = SHORTLIST[layer];
    if (!items || items.length === 0) continue;
    const block = document.createElement("div");
    block.className = "shortlist-block";
    block.dataset.layer = layer;
    const collapseKey = "shortlist-" + layer;
    // v10: default to COLLAPSED unless user has explicitly opened it
    // state.sections[key] semantics: undefined or true = collapsed; false = expanded
    const isCollapsed = state.sections[collapseKey] !== false;
    if (isCollapsed) block.classList.add("collapsed");
    block.innerHTML = `
      <h3 class="shortlist-layer-title" onclick="toggleShortlistLayer('${layer}')">
        <span class="shortlist-layer-title-left"><span class="layer-badge layer-${layer}">${layer}</span> ${layerTitles[layer]}</span>
        <span class="shortlist-layer-toggle">▼</span>
      </h3>`;
    const cards = document.createElement("div");
    cards.className = "shortlist-cards";
    items.forEach(item => {
      const p = PRODUCTS.find(x => x.id === item.id);
      if (!p) return;
      const isPinned = state.pinned.has(p.id);
      const card = document.createElement("div");
      card.className = "shortlist-card";
      card.innerHTML = `
        <div class="sc-tier">${esc(item.tier)}</div>
        <div class="sc-name">${esc(p.name)}${p.product_url ? ` <a href="${esc(p.product_url)}" target="_blank" rel="noopener" class="product-link">↗</a>` : ''}</div>
        <div class="sc-score">${stars(p.editor_score, p)}</div>
        <div class="sc-cost">
          <div><span class="cost-tag">5u</span> ${p.cost_5u !== null && p.cost_5u !== undefined ? '$' + p.cost_5u.toLocaleString() + '/yr' : (p.cost_note || 'n/a')}</div>
          <div><span class="cost-tag">30u</span> ${p.cost_30u !== null && p.cost_30u !== undefined ? '$' + p.cost_30u.toLocaleString() + '/yr' : 'n/a'}</div>
          ${(p.cost_infra_5u || p.cost_infra_30u) ? `<div class="cost-infra">+ $${p.cost_infra_5u || p.cost_infra_30u}/yr infra</div>` : ''}
          <div class="cost-license">${esc(p.oss || 'Proprietary')}</div>
        </div>
        <div class="sc-note">${esc(item.note)}</div>
        <div class="sc-claude">${esc(reasoning(p) || '')}</div>
        <div class="sc-actions">
          <button class="row-btn row-btn-details" onclick="toggleRow('${p.id}')" title="Open full detail card">Details</button>
          <button class="row-btn ${isPinned ? 'pinned' : ''}" onclick="togglePin('${p.id}')">${isPinned ? '📌 Pinned' : '📌 Pin'}</button>
        </div>
      `;
      cards.appendChild(card);
    });
    block.appendChild(cards);
    container.appendChild(block);
  }

  // Stack bundles (collapsible too)
  const stacksBlock = document.createElement("div");
  stacksBlock.className = "shortlist-block";
  stacksBlock.dataset.layer = "stacks";
  // v10: default to collapsed unless explicitly opened
  if (state.sections["shortlist-stacks"] !== false) stacksBlock.classList.add("collapsed");
  stacksBlock.innerHTML = `
    <h3 class="shortlist-layer-title" onclick="toggleShortlistLayer('stacks')">
      <span class="shortlist-layer-title-left">📦 Stack Bundles · one-click pin all picks</span>
      <span class="shortlist-layer-toggle">▼</span>
    </h3>`;
  const stackCards = document.createElement("div");
  stackCards.className = "shortlist-cards stack-cards";
  STACKS.forEach(stack => {
    const card = document.createElement("div");
    card.className = "shortlist-card stack-card";
    card.innerHTML = `
      <div class="sc-tier">${esc(stack.name)}</div>
      <div style="font-size:11px;color:var(--text-muted);margin-top:-4px;font-weight:600">${esc(stack.tier || '')}</div>
      <div class="sc-cost">
        <div><span class="cost-tag">5u</span> $${stack.cost_5u.toLocaleString()}/yr</div>
        <div><span class="cost-tag">30u</span> $${stack.cost_30u.toLocaleString()}/yr</div>
      </div>
      <div class="sc-note">${esc(stack.description)}</div>
      ${stack.cost_basis ? '<div class="sc-note" style="font-size:11px;color:var(--text-muted)">' + esc(stack.cost_basis) + '</div>' : ''}
      <div class="stack-picks">
        ${stack.picks.map(pid => {
          const p = PRODUCTS.find(x => x.id === pid);
          return p ? `<div class="stack-pick"><span class="layer-badge layer-${p.layer}">${p.layer}</span> ${esc(p.name)}</div>` : '';
        }).join("")}
      </div>
      <div class="sc-actions">
        <button class="row-btn pin-stack-btn" onclick="pinStack('${stack.id}')">📌 Pin this Stack</button>
      </div>
    `;
    stackCards.appendChild(card);
  });
  stacksBlock.appendChild(stackCards);
  container.appendChild(stacksBlock);
  // v10: re-parse twemoji to render flag emoji in shortlist cards (Chrome on Windows fix)
  if (typeof parseTwemoji === 'function') parseTwemoji(container);
}

function scrollToProduct(pid) {
  state.expanded.add(pid);
  persist(LS.expanded, state.expanded);
  renderTable();
  setTimeout(() => {
    const row = document.querySelector(`tr.product-row[data-pid="${pid}"]`);
    if (row) row.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 100);
}

// ============ SECTION TOGGLE ============
function toggleSection(id, event) {
  // id refers to the inner .section-body element; we toggle on its parent .section
  if (event) {
    // Don't toggle if click came from a child button or interactive element
    let target = event.target;
    while (target && target !== event.currentTarget) {
      const tag = (target.tagName || '').toLowerCase();
      if (tag === 'button' || tag === 'a' || tag === 'input' || tag === 'select') return;
      target = target.parentElement;
    }
  }
  const body = document.getElementById(id);
  if (!body) { console.warn(`[pwm-research] toggleSection: #${id} not found`); return; }
  const sec = body.closest('.section');
  if (!sec) { console.warn(`[pwm-research] toggleSection: no .section parent for #${id}`); return; }
  sec.classList.toggle("collapsed");
  state.sections[id] = sec.classList.contains("collapsed");
  persist(LS.sections, state.sections);
}

// ============ SHORTLIST LAYER TOGGLE ============
function toggleShortlistLayer(layer) {
  const block = document.querySelector(`.shortlist-block[data-layer="${layer}"]`);
  if (!block) return;
  block.classList.toggle("collapsed");
  state.sections["shortlist-" + layer] = block.classList.contains("collapsed");
  persist(LS.sections, state.sections);
}

// ============ COMPARE TRANSPOSE ============
function toggleCompareOrientation() {
  state.compareOrientation = state.compareOrientation === "products-as-columns"
    ? "products-as-rows"
    : "products-as-columns";
  localStorage.setItem(LS.compareOrientation, state.compareOrientation);
  renderCompareView();
}

// ============ DEEP DIVES ============
// Content is injected by build.py from /content/deepdive-*.md files
// v10 fix: resolve at render time (CONTENT is defined in a later script block)
function getDeepDives() {
  if (typeof CONTENT === 'undefined' || !CONTENT) return [];
  return CONTENT.deepdives || [];
}

function renderDeepDives() {
  const container = document.getElementById("deepdive-container");
  if (!container) return;
  container.innerHTML = "";
  const dives = getDeepDives();
  if (dives.length === 0) {
    container.innerHTML = '<div style="padding:24px;text-align:center;color:var(--text-muted)">No deep dives loaded. If you\'re viewing this in development, run <code>python3 build.py</code> to regenerate.</div>';
    return;
  }
  dives.forEach(dd => {
    const open = state.deepdives[dd.num] === true;
    const div = document.createElement("div");
    div.className = "deepdive" + (open ? " open" : "");
    div.dataset.num = dd.num;
    div.innerHTML = `
      <div class="deepdive-head" onclick="toggleDeepDive('${dd.num}')">
        <div class="deepdive-head-left">
          <span class="deepdive-num">${dd.num}</span>
          <span class="deepdive-title">${esc(dd.title)}</span>
        </div>
        <span class="deepdive-toggle">▶</span>
      </div>
      <div class="deepdive-body">${gloss(dd.body)}</div>
    `;
    container.appendChild(div);
  });
}
function toggleDeepDive(num) {
  const el = document.querySelector(`.deepdive[data-num="${num}"]`);
  el.classList.toggle("open");
  state.deepdives[num] = el.classList.contains("open");
  persist(LS.deepdives, state.deepdives);
}

// ============ TOOLBAR WIRING ============
function wireToolbar() {
  const setFilter = (key, value) => {
    state.filters[key] = value;
    persist(LS.filters, state.filters);
    renderTable();
  };
  document.getElementById("filter-layer").value = state.filters.layer;
  document.getElementById("filter-free").value = state.filters.free;
  document.getElementById("filter-selfhost").value = state.filters.selfhost;
  document.getElementById("filter-canada").value = state.filters.canada;
  document.getElementById("filter-segment").value = state.filters.segment || "all";
  document.getElementById("filter-segment").addEventListener("change", e => setFilter("segment", e.target.value));
  document.getElementById("filter-search").value = state.filters.search;
  document.getElementById("filter-layer").addEventListener("change", e => setFilter("layer", e.target.value));
  document.getElementById("filter-free").addEventListener("change", e => setFilter("free", e.target.value));
  document.getElementById("filter-selfhost").addEventListener("change", e => setFilter("selfhost", e.target.value));
  document.getElementById("filter-canada").addEventListener("change", e => setFilter("canada", e.target.value));
  document.getElementById("filter-search").addEventListener("input", e => setFilter("search", e.target.value));

  document.getElementById("btn-expand-all").addEventListener("click", () => {
    for (const p of PRODUCTS) {
      if (!state.hidden.has(p.id) && passesFilters(p) && inCurrentView(p)) state.expanded.add(p.id);
    }
    persist(LS.expanded, state.expanded);
    renderTable();
  });
  document.getElementById("btn-collapse-all").addEventListener("click", () => {
    state.expanded.clear();
    persist(LS.expanded, state.expanded);
    renderTable();
  });
  document.getElementById("btn-density").addEventListener("click", () => {
    state.density = state.density === "compact" ? "comfortable" : "compact";
    localStorage.setItem(LS.density, state.density);
    document.body.classList.toggle("compact", state.density === "compact");
  });
  document.getElementById("btn-reset").addEventListener("click", () => {
    if (confirm("Reset all view state? This clears hidden, pinned, expanded, filters, columns.")) {
      Object.values(LS).forEach(k => localStorage.removeItem(k));
      location.reload();
    }
  });

  // View mode tabs
  document.querySelectorAll('.view-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      state.viewmode = tab.dataset.mode;
      persist(LS.viewmode, state.viewmode);
      document.querySelectorAll('.view-tab').forEach(t => t.classList.toggle('active', t === tab));
      renderTable();
    });
    if (tab.dataset.mode === state.viewmode) tab.classList.add('active');
  });
}

function resetAll() {
  document.getElementById("btn-reset").click();
}

function applySavedSectionState() {
  for (const [id, collapsed] of Object.entries(state.sections)) {
    if (!collapsed) continue;
    // shortlist-LX entries are handled by renderShortlist via dataset.layer
    if (id.startsWith("shortlist-")) continue;
    const body = document.getElementById(id);
    if (!body) continue;
    const sec = body.closest('.section');
    if (sec) sec.classList.add("collapsed");
  }
}

// ============ CONTENT INJECTION ============
function injectContent() {
  if (typeof CONTENT === 'undefined') {
    console.warn('[pwm-research] CONTENT global not loaded, markdown sections will be empty. Run python3 build.py to regenerate.');
    return false;
  }
  const targets = {
    'content-intro': CONTENT.intro,
    'content-layers': CONTENT.layers,
    'content-methodology': CONTENT.methodology,
    'content-personal-stack': CONTENT.personal_stack || '',
    'content-framework-alignment': CONTENT.framework_alignment || '',
    'content-compliance-legend': CONTENT.compliance_legend || '',
    'content-weak-passwords': CONTENT.weak_passwords || '',
  };
  let injected = 0;
  for (const [id, html] of Object.entries(targets)) {
    const el = document.getElementById(id);
    if (!el) {
      console.warn(`[pwm-research] Element #${id} not found in DOM, content injection skipped for this section.`);
      continue;
    }
    if (!html) {
      console.warn(`[pwm-research] CONTENT.${id.replace('content-', '')} is empty.`);
      continue;
    }
    el.innerHTML = gloss(html);
    injected++;
  }
  console.log(`[pwm-research] Injected ${injected}/${Object.keys(targets).length} content sections.`);
  return injected === Object.keys(targets).length;
}

// ============ INIT ============
document.addEventListener("DOMContentLoaded", () => {
  if (state.density === "compact") document.body.classList.add("compact");
  injectContent();
  renderColumnPicker();
  renderShortlist();
  renderTable();
  renderDeepDives();
  wireToolbar();
  applySavedSectionState();
  parseTwemoji();

  // v10 May 25: URL hash handler, auto-expand sections + scroll on direct deep link.
  // Supports: #personal-stack, #methodology, #sources, #vendor-coverage
  // Used for Facebook/LinkedIn shares targeting a specific section.
  const hash = window.location.hash;
  if (hash) {
    const expandAndScroll = (bodyId, sectionId, subheadingText) => {
      const body = document.getElementById(bodyId);
      const section = document.getElementById(sectionId);
      if (body) body.classList.remove('collapsed');
      if (section) {
        setTimeout(() => {
          // If a subheading was requested, scroll there instead of section top
          if (subheadingText) {
            const allH = section.querySelectorAll('h2, h3');
            for (const h of allH) {
              if (h.textContent.toLowerCase().includes(subheadingText.toLowerCase())) {
                h.scrollIntoView({ behavior: 'smooth', block: 'start' });
                return;
              }
            }
          }
          section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 250);
      }
    };
    if (hash === '#personal-stack') {
      expandAndScroll('section-personal-stack-body', 'personal-stack', null);
    } else if (hash === '#methodology') {
      expandAndScroll('section-methodology', 'methodology', null);
    } else if (hash === '#sources' || hash === '#data-sources') {
      expandAndScroll('section-methodology', 'methodology', 'data');
    } else if (hash === '#vendor-coverage' || hash === '#vendor-audit') {
      expandAndScroll('section-methodology', 'methodology', 'vendor coverage');
    } else if (hash === '#smb' || hash === '#smb-owners') {
      // SMB section is INSIDE the Personal Stack appendix
      expandAndScroll('section-personal-stack-body', 'personal-stack', 'smb owners');
    } else if (hash === '#identity-monitoring' || hash === '#5-step') {
      expandAndScroll('section-personal-stack-body', 'personal-stack', 'identity monitoring');
    } else if (hash === '#framework-alignment' || hash === '#frameworks') {
      expandAndScroll('section-framework-alignment-body', 'framework-alignment', null);
    } else if (hash === '#cissp') {
      expandAndScroll('section-framework-alignment-body', 'framework-alignment', 'cissp');
    } else if (hash === '#nist' || hash === '#nist-csf') {
      expandAndScroll('section-framework-alignment-body', 'framework-alignment', 'nist');
    } else if (hash === '#iso' || hash === '#iso27001') {
      expandAndScroll('section-framework-alignment-body', 'framework-alignment', 'iso 27001');
    } else if (hash === '#cis' || hash === '#cis-controls') {
      expandAndScroll('section-framework-alignment-body', 'framework-alignment', 'cis');
    } else if (hash === '#compliance-legend' || hash === '#legend' || hash === '#compliance-icons') {
      expandAndScroll('section-compliance-legend-body', 'compliance-legend', null);
    } else if (hash === '#weak-passwords' || hash === '#leaked-passwords' || hash === '#have-i-been-pwned' || hash === '#hibp') {
      expandAndScroll('section-weak-passwords-body', 'weak-passwords', null);
    }
  }
});

// v10 May 25: parseTwemoji() is now a no-op. Flag rendering uses CSS text badges (.flag-badge).
// Keeping the function name to avoid breaking existing call sites.
function parseTwemoji(_root) { /* no-op, flags now use CSS, not emoji */ }

// v19.1: open the collapsed Advanced self-hosting block when linked to
document.addEventListener("click", e => {
  const l = e.target.closest && e.target.closest('a[href="#advanced-selfhost"]');
  if (!l) return;
  const d = document.querySelector("details.advanced-selfhost");
  if (d) { d.open = true; const sec = d.closest(".section"); if (sec) sec.classList.remove("collapsed"); setTimeout(() => d.scrollIntoView({ behavior: "smooth", block: "start" }), 50); e.preventDefault(); }
});
