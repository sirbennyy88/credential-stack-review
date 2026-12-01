# 🏠 Personal Stack · Protect Your Digital Identity

> ## 🚨 In the past 4 years, the pattern hasn't changed.
>
> Every few months, someone in my network gets their Instagram, Facebook, or email hacked. The reason is almost always the same: a leaked password from a breach, or a weak password like `apple123`, `letmein`, or `jetaimemonbebe`.
>
> Back in 2022, I posted on Facebook trying to help friends, many of them small-business owners running restaurants, retail shops, and personal-brand businesses where social media IS the business. The advice was right for 2022. **The 2026 update is below**: same urgency, updated tactics. Passkeys exist now. LastPass got breached three times. SMS-based MFA got weaker. Apple shipped end-to-end encryption for iCloud Keychain.
>
> If you do nothing else, do the 5 steps below. They take less than an hour total. They will stop ~95% of the attacks I see.
>
> *Ben Peries, May 2026*

---

<div class="real-story-callout smb-target-callout">
<p>🎯 <strong>Real talk: YOU are the target.</strong> Not the Fortune 500. Not the bank with a $50M security budget. <strong>YOU</strong>, the restaurant owner, the dental office, the 2-person consulting firm, the corner bakery, the new startup medical clinic, the 30K-follower lifestyle influencer, the Etsy shop owner, the personal trainer with an active Instagram. Most small business owners think <em>"hackers go after the big corporations."</em> <strong>That's exactly backwards.</strong></p>
<p>Here's what the data actually says:</p>
<ul>
<li><strong>Ransomware (extortion malware) appeared in 88% of small-business breach incidents</strong>, versus 39% at larger organizations (Verizon 2025 DBIR, as reported by Infosecurity Magazine). Hackers target you because you're easier.</li>
<li><strong>73% of Canadian small businesses report having experienced a cybersecurity incident</strong> (<a href="https://www.bdc.ca/en/articles-tools/blog/cyberattacks-small-businesses-remain-denial" target="_blank" rel="noopener">BDC poll, Sept 2024</a>). Not "could." <em>Did.</em></li>
<li><strong>108,878 fraud reports / $638M+ in losses</strong> to the Canadian Anti-Fraud Centre in 2024 alone (<a href="https://antifraudcentre-centreantifraude.ca/features-vedette/2025/02/month-prevention-mois-eng.htm" target="_blank" rel="noopener">CAFC 2025</a>). And those are just the ones who reported.</li>
<li><strong>Social media account takeovers jumped more than 1,000% between 2020 and 2021</strong> (Identity Theft Resource Center 2022 Consumer Impact Report, as reported by Security Magazine; US survey of takeover victims). Among those victims, <strong>85% reported an Instagram takeover</strong> and <strong>25% a Facebook takeover</strong>, and <strong>70% were PERMANENTLY locked out</strong>.</li>
</ul>
<p>BDC says it bluntly: <em>"For hackers looking to collect $1 million in ransom, it's often easier to demand $50,000 from 20 small, vulnerable businesses than to attack a large company with the means to defend itself."</em></p>
<p><strong>Why this hits SMBs specifically:</strong> This is my own observation, not a sourced statistic: for small business owners and creators the social accounts ARE the business asset, so losing them hurts immediately and the owner may be tempted to pay to recover access. A typical lure is a phishing message disguised as "Meta verified your business, click here to confirm." Hackers know that a restaurant owner who depends on Instagram for reservations, a personal trainer who gets clients from their feed, or a new private medical clinic whose Google reviews drive bookings, all of them feel the loss IMMEDIATELY in revenue. That makes them high-conversion ransom targets.</p>
<p><strong>You're not too small to be a target.</strong> You're the <strong>perfect size</strong> to be a target. The 5 steps below are the difference between "I dodged it" and "I'm now part of next year's statistics."*</p>
<p class="smb-target-callout-footnote">* <em>The 5 steps below cover ~95% of typical attack patterns. If you handle regulated data (health, financial, legal), have a high-profile public presence, or have already been breached and need a forensic review, <strong>get a specialist involved</strong>. Talk to a credentialed security consultant (myself or anyone qualified in the market). One-size-fits-all advice has limits at the high-risk tail.</em></p>
</div>

---

## ⚡ The 5-step checklist (2026 edition)

### Step 1: Check if your email is already in a breach (FREE, 2 minutes)

Go to **[haveibeenpwned.com](https://haveibeenpwned.com)** and enter every email you use. If you're in a breach, you'll get notified the next time it happens. This is free, run by security researcher Troy Hunt, and the industry standard.

**Also check your saved passwords:**
- **Google account**: [passwords.google.com/checkup/start](https://passwords.google.com/checkup/start), checks all passwords saved in Chrome/Android against known breaches.
- **iPhone / iPad**: Open **Settings → Passwords → Security Recommendations**. iOS will flag passwords that have been leaked or reused.
- **Samsung Galaxy**: Settings → Security and privacy → Password Manager → Check passwords.

---

### Step 2: Stop storing passwords in unsafe places (5 minutes)

Sticky notes on your monitor. The Notes app on your phone. Email drafts. A Word document called `passwords.docx`. A spreadsheet in Google Drive. **All of these are gone as of today.** If your phone or laptop gets stolen, anyone can read them.

<div class="real-story-callout" markdown="1">

💬 **Illustrative example:** imagine someone loses a phone with passwords saved in the Notes app. If they get lucky, nothing is compromised, but the close call should be enough to change their habits. If you store passwords anywhere in that list, today is the day to fix it.

</div>

---

### Step 3: Pick a password manager and actually use it (15 minutes)

See the 5 picks below. The best password manager is the one you'll actually open every day. If you forget your master password, you lose everything. **write it down on paper and put it in a safe** (yes, paper is fine for ONE master password).

**My 2026 default recommendation: Bitwarden Families at 47.88 USD/yr, about 68$ CAD (6 users).** About 0.67 USD per person per month. Best value in the entire personal stack. Skip to the [picks section below](#the-5-picks) for the full comparison.

---

### Step 4: Turn on MFA on EVERYTHING. Use an authenticator app, not SMS.

**Multi-Factor Authentication** (MFA / 2FA) is the single highest-ROI security thing you can do. Microsoft's data shows it **blocks 99.9% of automated account attacks.** Every email, every social media account, every bank, every government service. Without exception.

**Important update from 2022:** SMS-based MFA is now the *weakest* form because of SIM-swapping attacks. **Use an authenticator app instead**: Microsoft Authenticator (free, excellent), Google Authenticator, Authy, or your phone's built-in authenticator. Even better: use a **passkey** where the site supports it. Passkeys can't be phished because there's nothing to type.

> 💡 **What's a passkey?** A cryptographic credential stored on your phone, unlocked by your fingerprint or face. When you log in, your phone proves your identity to the website, no password typed, nothing to phish. Apple, Google, Microsoft, GitHub, PayPal, Amazon, and most major sites support them in 2026.

---

> 🗓️ **Steps 4.1 to 4.6 are accurate as of May 2026.** Platforms change their UI flows frequently, every step below includes a link to the **official vendor documentation**, which is always the authoritative source. If a path below has changed by the time you're reading this, follow the official link.

<details class="mfa-step">
<summary>📱 <strong>Step 4.1: Instagram</strong> <span class="step-status-meta">verified May 2026</span></summary>
<div class="mfa-step-body"><p>The Instagram 2FA path moved in 2024, it's now under <strong>Accounts Center</strong> (Meta's unified settings across Instagram, Facebook, Threads, Messenger).</p><p><strong>Steps:</strong></p><ol><li>Open Instagram → tap your profile picture</li><li>Tap the three lines (top right) → <strong>Settings and privacy</strong></li><li>Tap <strong>Accounts Center</strong> (near the top)</li><li>Tap <strong>Password and security</strong> → <strong>Two-factor authentication</strong></li><li>Select your Instagram account</li><li>Choose <strong>Authentication app</strong> (preferred) or <strong>WhatsApp</strong> or <strong>Text Message</strong></li><li>Follow the on-screen instructions</li><li><strong>SAVE YOUR BACKUP CODES</strong>, screenshot them, store them in your password manager</li></ol><p>📘 <strong>Official Instagram documentation</strong>: <a href="https://help.instagram.com/566810106808145" target="_blank" rel="noopener">help.instagram.com/566810106808145</a></p></div>
</details>

<details class="mfa-step">
<summary>📘 <strong>Step 4.2: Facebook</strong> <span class="step-status-meta">verified May 2026</span></summary>
<div class="mfa-step-body"><p>Same Accounts Center as Instagram (Meta consolidated them in 2024).</p><p><strong>Steps:</strong></p><ol><li>Open Facebook → tap your profile picture (bottom right on mobile)</li><li>Tap <strong>Settings &amp; privacy</strong> → <strong>Settings</strong></li><li>Scroll to <strong>Accounts Center</strong> → <strong>Password and security</strong></li><li>Tap <strong>Two-factor authentication</strong> → select your Facebook account</li><li>Re-enter your password</li><li>Choose <strong>Authentication app</strong> (preferred) or Text Message or Security Key</li><li>Follow the steps to scan the QR code</li></ol><p>📘 <strong>Official Facebook documentation</strong>: <a href="https://www.facebook.com/help/148233965247823" target="_blank" rel="noopener">facebook.com/help/148233965247823</a></p></div>
</details>

<details class="mfa-step">
<summary>📧 <strong>Step 4.3: Gmail / Google account</strong> <span class="step-status-meta">verified May 2026</span></summary>
<div class="mfa-step-body"><p>Google calls it "2-Step Verification":</p><p><strong>Steps:</strong></p><ol><li>Go to <strong><a href="https://myaccount.google.com/security" target="_blank" rel="noopener">myaccount.google.com/security</a></strong></li><li>Find <strong>How you sign in to Google</strong> → click <strong>2-Step Verification</strong></li><li>Click <strong>Get started</strong> → enter your password</li><li>Enable <strong>Google prompts</strong> (push notifications to your phone) as the primary method</li><li>Add <strong>Authenticator app</strong> as a backup (Google Authenticator or any TOTP app)</li><li>Download the recovery codes, store them in your password manager</li><li><strong>Bonus</strong>: enable <strong>Advanced Protection</strong> if you're a high-value target (journalist, politician, executive). Free.</li></ol><p>📘 <strong>Official Google documentation</strong>: <a href="https://support.google.com/accounts/answer/185839" target="_blank" rel="noopener">support.google.com/accounts/answer/185839</a><br>📘 <strong>Advanced Protection</strong>: <a href="https://landing.google.com/advancedprotection/" target="_blank" rel="noopener">landing.google.com/advancedprotection</a></p></div>
</details>

<details class="mfa-step">
<summary>🍎 <strong>Step 4.4: Apple ID</strong> <span class="step-status-meta">verified May 2026</span></summary>
<div class="mfa-step-body"><p>Apple makes this mandatory for new accounts, but older accounts may not have it enabled.</p><p><strong>Steps:</strong></p><ul><li><strong>iPhone / iPad</strong>: Settings → tap your name (top of the list) → <strong>Sign-In &amp; Security</strong> → <strong>Two-Factor Authentication</strong> → turn on</li><li><strong>Mac</strong>: System Settings → Apple Account → Sign-In &amp; Security → Two-Factor Authentication</li></ul><p><strong>Critical for iCloud Keychain users</strong>: Also enable <strong>Advanced Data Protection</strong> (Settings → tap your name → iCloud → Advanced Data Protection). This makes your iCloud Keychain truly end-to-end encrypted, even Apple can't read it. It's off by default.</p><p>📘 <strong>Official Apple documentation (2FA)</strong>: <a href="https://support.apple.com/en-ca/HT204915" target="_blank" rel="noopener">support.apple.com/en-ca/HT204915</a><br>📘 <strong>Advanced Data Protection</strong>: <a href="https://support.apple.com/en-ca/HT212520" target="_blank" rel="noopener">support.apple.com/en-ca/HT212520</a></p></div>
</details>

<details class="mfa-step">
<summary>💼 <strong>Step 4.5: Microsoft account / Outlook / Hotmail / Xbox</strong> <span class="step-status-meta">verified May 2026</span></summary>
<div class="mfa-step-body"><p>Microsoft account covers Outlook.com, Hotmail, Xbox, Skype, OneDrive, and Microsoft 365 personal.</p><p><strong>Steps:</strong></p><ol><li>Go to <strong><a href="https://account.microsoft.com/security" target="_blank" rel="noopener">account.microsoft.com/security</a></strong></li><li>Sign in → click <strong>Advanced security options</strong></li><li>Under <strong>Additional security</strong>, turn on <strong>Two-step verification</strong></li><li>Choose <strong>Microsoft Authenticator app</strong> as primary</li><li>Add a recovery email as backup</li><li>Print/save your recovery code</li></ol><p>📘 <strong>Official Microsoft documentation</strong>: <a href="https://support.microsoft.com/en-ca/account-billing/how-to-use-two-step-verification-c7910146-672f-01e9-50a0-93b4585e7eb4" target="_blank" rel="noopener">support.microsoft.com (two-step verification)</a></p></div>
</details>

<details class="mfa-step">
<summary>🏦 <strong>Step 4.6: Banks, government, and Quebec services</strong> <span class="step-status-meta">verified May 2026</span></summary>
<div class="mfa-step-body"><p>Don't stop at social media. Enable MFA on EVERYTHING financial and governmental.</p><p><strong>Where to enable it:</strong></p><ul><li><strong>Quebec government</strong> (Mon Dossier Santé, RAMQ, SAAQ, Revenu Québec), most use the <strong>clicSÉQUR</strong> identity service. Enable 2FA in your clicSÉQUR profile.</li><li><strong>Federal Canada</strong> (CRA / Mon Dossier ARC), Sign in → Security settings → enable Multi-Factor Authentication.</li><li><strong>Banks</strong>, all major Canadian banks (RBC, TD, BMO, Desjardins, National Bank, Scotia, CIBC) offer 2FA. Find it under Security or Profile settings.</li><li><strong>Crypto exchanges</strong> (Coinbase, Newton, Bitbuy, etc.): MANDATORY. Use an authenticator app, never SMS, for crypto.</li></ul><p>📘 <strong>Official references:</strong></p><ul><li><strong>clicSÉQUR</strong>: <a href="https://www.clicsequr.gouv.qc.ca/" target="_blank" rel="noopener">clicsequr.gouv.qc.ca</a></li><li><strong>CRA Multi-Factor Authentication</strong>: <a href="https://www.canada.ca/en/revenue-agency/services/e-services/cra-login-services/multi-factor-authentication.html" target="_blank" rel="noopener">canada.ca (CRA MFA)</a></li><li><strong>Canadian Anti-Fraud Centre</strong>: <a href="https://antifraudcentre-centreantifraude.ca/" target="_blank" rel="noopener">antifraudcentre-centreantifraude.ca</a></li></ul></div>
</details>

<details class="mfa-step">
<summary>🎤 <strong>Step 4.7: Lock down your security questions (the back door MFA can't protect)</strong> <span class="step-status-meta">verified May 2026</span></summary>
<div class="mfa-step-body">

<p>You enabled MFA. Good. But almost every site ALSO has a <strong>"forgot password"</strong> flow that bypasses MFA entirely if you can answer the security questions. <strong>Your security questions are a backup password.</strong> Treat them that way.</p>

<p><strong>The classic security questions:</strong></p>
<ul>
<li>"What city were you born in?"</li>
<li>"What's your mother's maiden name?"</li>
<li>"What's your first pet's name?"</li>
<li>"What high school did you attend?"</li>
<li>"What's your favorite teacher's name?"</li>
<li>"What street did you grow up on?"</li>
<li>"What's the name of your first car?"</li>
</ul>

<p><strong>The brutal truth: most people answer these honestly, and the answers are PUBLIC.</strong> Hackers don't guess these. They <strong>research</strong> them. Welcome to social engineering.</p>

<div class="real-story-callout">
<p>🎬 <strong>The influencer problem nobody talks about.</strong></p>

<p>If you're a content creator on YouTube, Twitch, TikTok, or Instagram, you've probably done at least one of these videos:</p>

<ul>
<li>🏷️ <strong>"50 questions tag"</strong> / "Get to know me"</li>
<li>🎙️ <strong>Q&amp;A streams</strong> answering chat questions live</li>
<li>📸 <strong>"Draw my life"</strong> videos walking through childhood</li>
<li>🎁 <strong>"My childhood home tour"</strong></li>
<li>🐱 <strong>"Meet my pets" / pet name reveals</strong></li>
<li>🎓 <strong>High school throwbacks</strong>, yearbook photos</li>
<li>👶 <strong>"Things my mom said growing up"</strong> (often using her name)</li>
<li>🚗 <strong>"My first car" stories</strong></li>
<li>🏥 <strong>Birth story videos / "where I'm from"</strong></li>
</ul>

<p><strong>Each of those videos answers a standard security question.</strong> The hospital where you were born. Your mother's maiden name. Your first pet. Your high school. Your first car. These don't need to be hacked, they were <strong>broadcast voluntarily, with timestamps, to millions of viewers.</strong></p>

<p>A motivated attacker just watches 3-4 of your videos, takes notes, and now has the answers to half the security questions on every Canadian bank.</p>

<p><strong>Illustrative example:</strong> an attacker does not need to break encryption. Googling answers the victim gave away on camera can be enough.</p>
</div>

<p><strong>Why this matters for everyone, not just influencers:</strong> Even if you've never been on camera, the same information is leaking through:</p>
<ul>
<li>Facebook "first car" or "high school class of" memory posts</li>
<li>LinkedIn (education history, employment history)</li>
<li>Instagram pet photos with names in captions</li>
<li>Genealogy sites (Ancestry.com, MyHeritage), public family trees expose mother's maiden name</li>
<li>Obituaries (often list the deceased's hometown, mother's name, children's names)</li>
<li>Voter registration / property records (city of birth, address)</li>
</ul>

<p><strong>The fix is simple: lie.</strong> Or more precisely, treat security questions as <strong>secondary passwords</strong>, not as honest answers about your life.</p>

<h4>🔐 The rule: Security questions = random passwords stored in your password manager.</h4>

<p><strong>For every site that asks for security questions:</strong></p>
<ol>
<li>Open your password manager (Bitwarden, 1Password, etc.) for that site's entry.</li>
<li>For each question, generate a random 20-character string (your password manager has a generator built in).</li>
<li>Save it in the "Notes" or "Custom fields" section of that login entry, labeled with the question.</li>
<li>Paste it as your answer when the site asks.</li>
</ol>

<p><strong>Example:</strong></p>
<ul>
<li>Question the bank asks: <em>"What city were you born in?"</em></li>
<li>What you'd normally type: <code>Montréal</code> (easily findable)</li>
<li>What you should type instead: <code>K9p$mZ7-vqXw2T8a</code> (saved in password manager)</li>
</ul>

<p>You'll never need to remember it. Your password manager remembers it for you. If you ever need to use the recovery flow, copy-paste from the vault.</p>

<blockquote>
<p>💡 <strong>"But what if the website rejects symbols?"</strong> Some old security-question forms only accept letters. Use random words instead: <code>turquoise-bicycle-pizza-helmet</code> works fine, is 28 characters, and nobody will guess it. Your password manager can generate "passphrases" too, they're not just for master passwords.</p>
</blockquote>

<p><strong>Bonus: protect the people around you.</strong> If you're a parent, partner, or close friend of someone famous (or just on social media a lot), <strong>their answers leak yours too</strong>. Your spouse's TikTok mentions where you both met. Your friend's wedding speech names the hospital your kid was born at. Your mom's Facebook post celebrates your birthday with the year. Everyone's security questions are downstream of everyone else's public posts.</p>

<p>The only safe answer is: <strong>nobody answers truthfully, ever.</strong></p>

<p>📘 <strong>Want to read more?</strong></p>
<ul>
<li><strong>OSINT for social engineering</strong>: <a href="https://www.sans.org/blog/what-is-open-source-intelligence/" target="_blank" rel="noopener">SANS: What is Open-Source Intelligence?</a></li>
<li><strong>Why security questions are a known-bad authentication factor</strong>: <a href="https://pages.nist.gov/800-63-4/sp800-63b.html" target="_blank" rel="noopener">NIST SP 800-63B-4</a> (officially recommends against knowledge-based authentication)</li>
<li><strong>Real-world social engineering recovery</strong>: <a href="https://antifraudcentre-centreantifraude.ca/" target="_blank" rel="noopener">Canadian Anti-Fraud Centre</a></li>
</ul>

</div>
</details>

---

### Step 5: Use long passphrases, not "complex" passwords

`MyDog1sNamedR0xy!` is harder to remember AND *easier* to crack than `correct-horse-battery-staple-pumpkin`.

**The 2026 rule** (straight from [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html), the U.S. government standard most banks and security professionals follow): aim for **16+ characters made of random words**. Forget the "uppercase + number + symbol" rules from the 2000s: NIST officially dropped those. **Length beats complexity, every time.** Your password manager will generate these, you don't need to think of them yourself.

> 💡 **Illustrative example (hypothetical business and passwords), be honest with yourself.** You own a restaurant. The website is `https://www.beachclub.com/`. What's your admin password? I'll bet you a coffee it's `123beachclub2026!` or `Beachclub2025!` or `BeachClub#1`. **It feels complex.** It has uppercase, lowercase, numbers, AND a symbol! That's what they taught us in 2010, right? Here's the brutal truth: a hacker's password-cracking tool guesses that pattern in **under 2 seconds.** Why? Because every restaurant owner in the world uses the same pattern: `[business name] + [year] + !`. Hackers know this. It's literally the first thing they try.

**Examples of good 2026-grade passphrases:**
- `MyFavoriteFruitIsApple` (memorable phrase, 22 chars)
- `IsAppleMyFavoriteFruit` (Yoda-style, same words, scrambled, 22 chars)
- `20OmegaAppleHonda` (3 random words + number, 17 chars)
- `correct-horse-battery-staple` (classic XKCD-style, 28 chars)
- `BeachClub-Sunset-Mojito-2026` ← yes, even predictable words work IF you have 4 of them and 28 chars

**What NOT to use** (these are all in public leaked-password databases, hackers try them FIRST):
- ❌ `apple123`, leaked in 100+ breaches
- ❌ `letmein`, top-10 worst password every year since 2010
- ❌ `jetaimemonbebe`, leaked, dictionary-trivial
- ❌ `123beachclub2026!`, looks complex, is actually trivial (predictable pattern)
- ❌ `be@chclub2026!`, l33t-speak character swaps (`a→@`, `e→3`, `s→$`) add **zero security**. Cracking tools test these substitutions in the same pass as the base word, so `be@chclub2026!` cracks in the same 2 seconds as `beachclub2026!`. The myth that "@ instead of a makes it stronger" has been false since at least 2010.
- ❌ `[YourBusinessName]2026!`, same problem
- ❌ Your birthday, your kid's name, your pet's name, your address, your phone number
- ❌ ANY password you also use on another site

📘 **Want the source?** NIST SP 800-63B-4 is the official U.S. government password guidance, what banks, hospitals, and federal agencies follow. Free to read: [pages.nist.gov/800-63-4/sp800-63b.html](https://pages.nist.gov/800-63-4/sp800-63b.html).

🔓 **Worried your current password might already be leaked?** See the [appendix on weak passwords](#weak-passwords) for the NordPass 2025 Canadian Top 20, the top 100 likely-weak passwords for Quebec / French-speaking targets, and instructions for verifying your own password safely via Have I Been Pwned (k-anonymized, never sends your password to the server).

---

## 🆘 What to do RIGHT NOW if you've been hacked

If you're reading this AFTER your Instagram/Facebook/email got hacked, here's the recovery sequence. **Time matters: the longer you wait, the more damage.**

### If your Instagram or Facebook is hacked

1. **Go to the platform's account recovery page IMMEDIATELY**:
   - Instagram: [instagram.com/hacked](https://instagram.com/hacked)
   - Facebook: [facebook.com/hacked](https://facebook.com/hacked)
2. Follow the recovery flow. You may need to upload a selfie video to prove you're the real account owner.
3. **Once recovered**: change your password, revoke all sessions (Settings → Security → Where you're logged in → Log out all), and turn on MFA before doing anything else.
4. **Check what was posted from your account during the hack.** Delete spam DMs you sent. Warn friends who may have received scam messages.
5. **Check linked apps**: hackers often add malicious 3rd-party apps to keep persistence. Revoke ALL connected apps you don't actively use.

### If your email is hacked

This is the worst case, your email is the recovery channel for everything else.

1. **Try to recover the email account** (use the platform's account recovery: Gmail: `accounts.google.com/signin/recovery`, Microsoft: `account.live.com/acsr`).
2. **If you can't recover**: contact your bank, your credit cards, your government services from a DIFFERENT email address. Tell them your email is compromised. Ask them to freeze account changes.
3. **Place a credit freeze with Equifax and TransUnion Canada immediately.** Free under Canadian law. This prevents new credit being opened in your name.
4. **File a report with the Canadian Anti-Fraud Centre**: [antifraudcentre-centreantifraude.ca](https://antifraudcentre-centreantifraude.ca).
5. **Once recovered**: change passwords on EVERY account that used this email. Enable MFA on everything. Review sent items for any malicious emails sent from your account.

### If your phone is lost or stolen

1. **Remote-lock and remote-wipe** as soon as you realize it's gone:
   - iPhone: [icloud.com/find](https://icloud.com/find)
   - Android: [google.com/android/find](https://google.com/android/find)
   - Samsung: [smartthingsfind.samsung.com](https://smartthingsfind.samsung.com)
2. **Call your mobile carrier** to suspend the SIM (prevents SIM-swap attacks while you sort it out). Bell, Rogers, Telus, Videotron, Freedom, they all have 24/7 lines.
3. **Change passwords on accounts where you used SMS-based MFA** (this is one of the reasons authenticator apps beat SMS: SIM in attacker's hands = SMS codes in attacker's hands).
4. **Notify your bank** if you used a banking app on the phone.

---

## 🍁 Quebec / Canada specific, what to know

### Data sovereignty matters when you pick a password manager

Most password managers store your encrypted vault in US data centers. For most Canadian/Quebec users, this is fine. **zero-knowledge encryption** means the vendor can't decrypt your data even if they're served a US subpoena. But for some readers (lawyers, healthcare workers, journalists, anyone handling regulated data), data residency is a hard requirement.

> 🚨 **Important nuance most articles miss**: "Canadian data center" usually means **Toronto (Microsoft Azure Canada Central)** or **Montreal (AWS Canada Central) / Calgary (AWS Canada West)**. If you specifically need **Quebec hosting** (not just Canada), the only major password manager with Quebec-headquartered operations is **Devolutions** (based in Lavaltrie, QC). Most other "Canadian DC" claims mean Toronto.

### Quebec-specific resources

- **Credit freeze (free under Canadian law)**: Place a security freeze on your Equifax and TransUnion files. Stops new credit being opened in your name. Takes 5 minutes per bureau.
- **ID Assist via National Bank** ([idassist.com](https://idassist.com)), monitors both Canadian credit bureaus + dark web. Often bundled with National Bank accounts. Service I cited in my 2022 post, still active in 2026.
- **Equifax Complete Protection** ($20 CAD/mo), flagship Canadian option. Daily credit monitoring, dark-web alerts.
- **[Commission d'accès à l'information du Québec (CAI)](https://www.cai.gouv.qc.ca/)**. Quebec's official privacy regulator. File a complaint here if a vendor mishandled your personal data under [Law 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25).

### Law 25 in plain language

Quebec's privacy law ([Law 25 / loi 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25), formerly Bill 64, see the official Commission d'accès à l'information du Québec summary) gives you specific rights:
- The right to **know what data a company has about you**
- The right to **request a copy or deletion of your data**
- The right to **be notified within 72 hours of a breach** that affects you
- The right to **complain to the CAI** if a vendor doesn't respect these rights

Any vendor processing personal information of Quebec residents must comply. If you're picking a password manager for personal use, this matters less (you control the data). If you're picking one for a Quebec business, this matters A LOT, see the [SMB section below](#smb-section).

---

## 🪪 Identity Monitoring · The 5-step checklist (do this in order)

Your password manager protects your credentials. **Identity monitoring is a different layer**: it watches for your SIN, passport number, credit card numbers, and other personal info on the dark web, plus monitors your credit reports for unauthorized accounts opened in your name. Here's the order to do things in:

**1. Set up the FREE baseline first (15 minutes, $0).** Place a security freeze on your Equifax and TransUnion Canadian credit files, free under Canadian law. Register your email at [haveibeenpwned.com](https://haveibeenpwned.com). These two steps cover ~80% of the practical value of paid identity monitoring. Don't pay for anything until this is done.

**2. Decide if you're high-risk.** Paid identity monitoring is worth it IF: (a) your social media IS your business (restaurant, retail, personal brand), (b) your SIN or passport has been in a known breach, (c) you've already been a victim of identity theft, or (d) you have substantial assets making you a higher-value target. Otherwise, the free baseline is usually sufficient. **Be honest with yourself.**

**3. If you're Canadian and need paid coverage, pick ONE of these.** Don't double up.
- **Equifax Complete Protection** ($20 CAD/mo), flagship Canadian option. Daily credit monitoring, dark web alerts, secure VPN (powered by NordVPN), social media impersonation scanning.
- **TransUnion myTrueIdentity** (free basic tier · $20 CAD/mo full), free dark-web monitoring at basic tier; paid tier covers both Canadian bureaus.
- **ID Assist** (via National Bank Securizone 360), monitors both Canadian credit bureaus. Often bundled with National Bank accounts.

**4. If you're cross-border (Canada + US) or want broader coverage, pick ONE international option.**
- **Aura** (~$12 USD/mo), best value cross-border. Triple-bureau credit monitoring, home title monitoring, $1M identity theft insurance.
- **Identity Guard** (~$20 USD/mo individual · $30 family): IBM Watson AI-driven dark web detection. Best if you want family coverage with insurance.

**5. Set up alerts that go to a place you'll actually see.** Most identity monitoring services let you choose email, SMS, or push notification. Pick the one you actually check, having an alert sit unread in an old email account is worse than no alert at all. Test the alert once after setup to verify it works.

> 💡 **Don't pay for what you don't need.** I see a lot of people sign up for $25/month identity monitoring without doing step 1 first. The credit freeze is free, takes 5 minutes per bureau, and stops new credit being opened in your name, which is the #1 thing identity monitoring is supposed to detect. Do the free baseline before paying anyone.

---

## <a name="the-5-picks"></a>The 5 picks · Quick comparison · 12 options at a glance

> 🛠️ **Tech-savvy and want to self-host?** Jump to [Advanced users only: self-hosting](#advanced-selfhost) (Vaultwarden, Bitwarden Lite, KeePassXC, Passbolt, Psono, AliasVault and a 10-point hardening checklist). **Want every personal and family option, including built-in browser managers?** See the [full 30-row table](#all-personal-options).

<div class="personal-matrix-wrap" markdown="1">

| Pick | Cost | Best for | Stars | Zero-knowledge | Audited | Mobile UX | Family share | Self-host | Open source |
|---|---|---|---|---|---|---|---|---|---|
| 🥇 **Bitwarden Free** | Free | Anyone, any platform | ⭐⭐⭐⭐ | ✅ Yes | ✅ Cure53 | ⭐⭐⭐⭐ | ❌ | ✅ Yes | ✅ GPL |
| 🥇 **Bitwarden Premium** | 19.80 USD/yr, about 28$ CAD | Solo user wanting extras | ⭐⭐⭐⭐⭐ | ✅ Yes | ✅ Cure53 | ⭐⭐⭐⭐ | ❌ | ✅ Yes | ✅ GPL |
| ⭐ **Bitwarden Families** *(Editor's pick)* | 47.88 USD/yr, about 68$ CAD (6 users) | **Best value, 2026** | ⭐⭐⭐⭐⭐ | ✅ Yes | ✅ Cure53 | ⭐⭐⭐⭐ | ✅ 6 users | ✅ Yes | ✅ GPL |
| 🥈 **1Password Individual / Family** | 3.99 USD/mo billed yearly, about 68$ CAD/yr | Households, max security, premium polish | ⭐⭐⭐⭐ | ✅ Yes + Secret Key | ✅ Yes | ⭐⭐⭐⭐⭐ | ✅ 5 users | ❌ | ❌ Proprietary |
| 🥉 **Proton Pass Plus** | Free / 35.88 USD/yr, about 51$ CAD | Privacy-first, non-Big-Tech, EU sovereignty | ⭐⭐⭐⭐ | ✅ Yes | ✅ Cure53 + Recurity 2026 | ⭐⭐⭐⭐ | ✅ (Plus tier) | ❌ | ✅ Client OSS |
| 🏅 **Keeper Personal** | 39.96 USD/yr, about 57$ CAD | Power users wanting passkey + BreachWatch | ⭐⭐⭐⭐ | ✅ Yes (FIPS 140-3) | ✅ Yes | ⭐⭐⭐⭐⭐ | ✅ Family plan | ❌ | ❌ Proprietary |
| 🏅 **Apple Keychain** | Free | Apple-only households (ADP on) | ⭐⭐⭐ | ⚠️ Only with ADP enabled | ⚠️ No public audit | ⭐⭐⭐⭐⭐ | ✅ via Family Sharing | ❌ | ❌ Proprietary |
| 🏅 **Google Password Manager** | Free | Android/Chrome users only | ⭐⭐ | ❌ Google holds keys | ❌ No public audit | ⭐⭐⭐⭐ | ❌ | ❌ | ❌ Proprietary |
| **Dashlane Premium** | 5.42 USD/mo billed yearly, about 93$ CAD/yr | Bundled VPN + dark-web monitor | ⭐⭐⭐ | ✅ Yes | ✅ Yes | ⭐⭐⭐⭐ | ✅ (Family tier) | ❌ | ❌ Proprietary |
| **NordPass Premium** | 1.89 USD/mo, about 32$ CAD/yr | Non-Big-Tech, Lithuania-based, XChaCha20 | ⭐⭐⭐ | ✅ Yes (XChaCha20) | ✅ Cure53 | ⭐⭐⭐⭐ | ✅ (Family tier) | ❌ | ❌ Proprietary |
| **Microsoft Authenticator** | Free | **MFA codes only** (not passwords) | ⭐⭐⭐⭐⭐ MFA / ⭐⭐ passwords | ❌ Not for passwords | ❌ No public audit | ⭐⭐⭐⭐⭐ | ❌ | ❌ | ❌ Proprietary |
| ⚠️ **LastPass** *(listed for completeness)* | 3 USD/mo, about 51$ CAD/yr (Premium) | User-friendly, top-tier UX | ⭐ | ✅ Yes | ⚠️ Last audit 2022 | ⭐⭐⭐⭐ | ✅ Family plan | ❌ | ❌ Proprietary |

</div>

> 💡 **How to read this:** the Stars column matches the editor's score in the full comparison table (1 to 5). Prices are converted at 1 USD = 1.4247 CAD (Nov 2026). ⭐⭐⭐⭐⭐ = the best choice for at least one common situation, not the best for everyone. ✅ = yes, this is true by default. ⚠️ = conditional or has caveats. ❌ = not present. Picks 1-6 are recommended; picks 7-11 are also-good alternatives; LastPass is listed for completeness but has notable history (see below).
>
> 🚨 **My take on LastPass:** Honestly? **I stopped feeling secure with LastPass after the 2022 breach disclosures and switched away.** That's a personal call, not a recommendation that you should do the same. LastPass is still a real product with real users, and the technical mitigations they put in place since 2023 are genuine. I'm not going to tell you it's "bad" or that you're wrong for using it. **I just don't use it anymore.** If you want to read the full story and make your own call, here's what I'd point you to:
>
> - 📰 **The breach timeline**: [Cybersecurity Dive, LastPass cyberattack timeline](https://www.cybersecuritydive.com/news/lastpass-cyberattack-timeline/643958/) (detailed, neutral) or [Wikipedia, 2022 LastPass data breach](https://en.wikipedia.org/wiki/2022_LastPass_data_breach) (encyclopedic, well-sourced).
> - 🏢 **LastPass's official response** and what they've done since: [blog.lastpass.com: Security Incident Update & Recommended Actions (March 2023)](https://blog.lastpass.com/posts/security-incident-update-recommended-actions). Read this together with the news coverage above, get both sides before deciding.
>
> Reasonable people disagree on LastPass. Make your own call with the facts.

### <a name="all-personal-options"></a>All personal and family options (30 rows, same scores as the full table)

The 12-row table above is the short list. This one lists every personal, family, built-in and self-hosted option in the review, with the same star scores as the full comparison table. Cost is the representative yearly price in CAD (family plans are the whole-household price). Built-in browser and OS managers are capped at 3 stars because they offer no audit trail, no emergency access and uneven protection against malware.

<div class="personal-matrix-wrap" markdown="1">

| Option | Cost | Stars | Zero-knowledge | Open source | Self-host | Main watch-out |
|---|---|---|---|---|---|---|
| Bitwarden Free Personal | Free | ⭐⭐⭐⭐ | ⚠️ | ✅ | ❌ | No family sharing on the free plan |
| Bitwarden Premium Individual | 28$/yr | ⭐⭐⭐⭐⭐ | ⚠️ | ✅ | ❌ | Single user; Families is better value for 2+ |
| Bitwarden Families (6 users) | 68$/yr | ⭐⭐⭐⭐⭐ | ✅ | ✅ | ❌ | Editor's pick for most households |
| 1Password Individual / Family | 68$/yr | ⭐⭐⭐⭐ | ⚠️ | ❌ | ❌ | Score lowered to 4 in v19 after a security incident; see its reasoning in the full table |
| Proton Pass Free | Free | ⭐⭐⭐⭐ | ✅ | ✅ | ❌ | Free tier is limited; see the full table for what is gated |
| Proton Pass Plus | 51$/yr | ⭐⭐⭐⭐ | ✅ | ✅ | ❌ | Newer vault; Switzerland-hosted |
| Proton Pass Family (6 users) | 85$/yr | ⭐⭐⭐⭐ | ✅ | ✅ | ❌ | No self-host option |
| Keeper Personal | 57$/yr | ⭐⭐⭐⭐ | ⚠️ | ❌ | ❌ | Higher price; closed source |
| Enpass Personal (Premium / Family) | 34$/yr | ⭐⭐⭐⭐ | ✅ | ❌ | 📁 local file | You supply the cloud sync (iCloud, OneDrive, etc.) |
| NordPass Free / Premium (individual) | 32$/yr | ⭐⭐⭐ | ✅ | ❌ | ❌ | Closed source; free tier is limited |
| NordPass Family (6 users) | 63$/yr | ⭐⭐⭐ | ✅ | ❌ | ❌ | Closed source |
| Dashlane Premium (individual) | 93$/yr | ⭐⭐⭐ | ✅ | ✅ | ❌ | Pricier than most peers; closed source |
| Dashlane Friends & Family (10 users) | 139$/yr | ⭐⭐⭐ | ✅ | ✅ | ❌ | Pricier than Bitwarden Families |
| RoboForm Free / Premium (individual) | 17$/yr | ⭐⭐⭐ | ✅ | ❌ | ❌ | Dated UX; some fields unverified |
| RoboForm Family (5 users) | 27$/yr | ⭐⭐⭐ | ✅ | ❌ | ❌ | Dated UX; some fields unverified |
| Apple Passwords / iCloud Keychain | Free | ⭐⭐⭐ | ✅ | ❌ | ❌ | Strongest built-in; best for all-Apple households |
| Google Password Manager (Chrome + Android) | Free | ⭐⭐ | ❌ | ✅ | ❌ | Google holds the key unless on-device encryption is on; infostealers target the Windows copy |
| Microsoft Edge Password Manager (Microsoft Password Manager) | Free | ⭐⭐ | ❌ | ❌ | ❌ | Local key protection can be bypassed by malware on Windows |
| Firefox Password Manager | Free | ⭐⭐ | ✅ | ✅ | ❌ | No Primary Password by default: profile files are readable |
| Samsung Pass (Samsung Wallet) | Free | ⭐⭐ | ⚠️ | ❌ | ❌ | Samsung devices only; encryption claims not independently documented |
| LastPass Free / Premium / Families | 51$/yr | ⭐ | ⚠️ | ❌ | ❌ | 2022 breach; listed for completeness |
| Vaultwarden | Free | ⭐⭐⭐⭐⭐ | ⚠️ | ✅ | ✅ | Advanced users only: you patch it (about 30 advisories in 2026) |
| Bitwarden Lite (formerly Unified) | 60$/yr | ⭐⭐⭐ | ⚠️ | ✅ | ✅ | Advanced users only; personal use per Bitwarden |
| KeePassXC + cloud sync | Free | ⭐⭐⭐⭐ | ⚠️ | ✅ | 📁 local file | Advanced: you manage sync and backups |
| KeePass 2.x (classic) | Free | ⭐⭐⭐ | ⚠️ | ✅ | 📁 local file | Classic Windows app; dated UX |
| KeePassium (KeePass client, iOS/macOS) | 25$/yr | ⭐⭐⭐⭐ | ✅ | ✅ | 📁 local file | Apple only; premium for some features |
| KeePassDX (KeePass client, Android) | Free | ⭐⭐⭐⭐ | ✅ | ✅ | 📁 local file | Android only |
| Strongbox (KeePass client, iOS/macOS) | 35$/yr | ⭐⭐⭐ | ✅ | ✅ | 📁 local file | Apple only; 2025 ownership change |
| AliasVault (beta) | Free | ⭐⭐⭐ | ✅ | ✅ | ✅ | Beta: pre-1.0, no independent audit |
| Bramble (pre-1.0) | Free | ⭐⭐ | ✅ | ✅ | 📁 local file | Pre-1.0, solo maintainer, no named audit; revisit at 1.0 |

</div>

> ⚠️ **Built-in browser managers:** passwords are encrypted, not in clear text, but the key often sits where malware running as you can reach it. Fine as a starting point for personal use (Apple is the strongest). Not appropriate for company credentials.


<a name="advanced-selfhost"></a>
<details class="advanced-selfhost" markdown="1">
<summary><strong>Advanced users only: self-hosting</strong> (tap to open)</summary>

<div class="real-story-callout" markdown="1">

🚨 **Read this first.** Self-hosting a password manager makes you the security team: you own patching, backups, TLS certificates and uptime. If the vault is down or breached at 2 a.m., there is nobody to call. **If that sentence is unappealing, stop here and use [Bitwarden Families](#the-5-picks)** (about 68$ per year for 6 people). Nothing below is better for the general public, and none of it is a requirement for being safe.

</div>

This section is for tech-savvy people and homelab users who already run a server, read changelogs and have restored a backup at least once. Costs below are monthly estimates in CAD before taxes, and mostly cover hosting (a small VPS runs about 5$ to 10$ per month; hardware you already own runs about 0$ plus electricity). Effort is rated 1 (install and forget) to 5 (needs real sysadmin time).

---

### Vaultwarden

> **What it is:** an unofficial, community-built Bitwarden-compatible server written in Rust. You use the official Bitwarden apps and browser extensions and point them at your own URL.  
> **Who it's for:** a homelab user or a small family group that wants Bitwarden clients without Bitwarden-hosted servers.  
> **Effort:** 3/5 · **Cost:** 0$ to 5$/month (hosting only) · **License:** AGPL  
> **Main risk:** the patch load. We count about 30 security advisories between February and October 2026 in the project's release notes (17 of them since May, with the latest fixes in 1.37.4 on October 5, including one rated High that affected organization member revocation). That is not a reason to avoid it, it is a reason to treat updates as mandatory. An internet-facing instance that is three releases behind is a liability.

Good to know: all Bitwarden client features are unlocked, there is no vendor support, no SOC 2 and no SCIM. It is a community project, not a Bitwarden product, and Bitwarden does not support it.

### Bitwarden Lite

> **What it is:** Bitwarden's own single-container self-host option (image `ghcr.io/bitwarden/lite`, formerly called "Unified"). Same official server code, one container, with SQLite, PostgreSQL, MySQL/MariaDB or MSSQL as the database.  
> **Who it's for:** someone who wants the official Bitwarden server code and vendor-maintained releases at home. Bitwarden states it is for personal and homelab use, **not for business**.  
> **Effort:** 3/5 · **Cost:** 0$ to 5$/month (hosting only); Premium features need a paid license (about 2$/month)  
> **Main risk:** you still patch it yourself, and a server advisory in July 2026 required self-hosters to be on release 2026.6.2 or later (see [CCCS AV26-683](https://cyber.gc.ca/en/alerts-advisories/bitwarden-security-advisory-av26-683)). Single container means no high availability: if the host dies, you restore from backup.

Why pick it over Vaultwarden: you get the vendor's own server code and docs. Why not: it is heavier than Vaultwarden, and organization features are not part of this edition.

### KeePassXC + Syncthing

> **What it is:** no server at all. KeePassXC keeps an encrypted `.kdbx` file on your computer, and Syncthing copies it peer to peer between your devices. Mobile companions open the same file: **KeePassium** (iOS and macOS, free tier covers passkeys and sync), **KeePassDX** (Android, fully free), or **Strongbox** (iOS and macOS, free tier edits databases; note the 2025 ownership change and slower updates since).  
> **Who it's for:** a single person who wants no server, no vendor and no attack surface exposed to the internet.  
> **Effort:** 2/5 · **Cost:** 0$ (KeePassium Premium about 25$/year, Strongbox Pro about 35$/year, both optional)  
> **Main risk:** sync conflicts and recovery. Two devices editing at once can create conflicted copies, and if every device is lost with no backup, the vault is gone. There is no family sharing and no emergency access.

### Passbolt CE and Psono CE

> **What they are:** team-oriented, self-hosted password managers with shared folders. Passbolt CE (Luxembourg) uses OpenPGP and has browser extensions for Chrome, Firefox, Edge, Brave and Safari. Psono CE (Germany, esaqa GmbH) has web, mobile and browser clients.  
> **Who they're for:** a family or a small homelab group that needs shared credentials with per-person access, and is comfortable running a multi-component stack.  
> **Effort:** 4/5 · **Cost:** 5$ to 15$/month (hosting; Passbolt also needs a working SMTP service)  
> **Main risk:** operational weight. More moving parts than Vaultwarden, thinner community, and fewer polished mobile apps. Passbolt CE has no SSO, SCIM or advanced audit logs, and its passkey support is limited to MFA (no passkey storage). Psono CE has no single sign-on (SAML or OpenID Connect), LDAP directory sync or audit logging (those are in its Enterprise Edition, which is free for up to 10 users per the vendor).

<details>
<summary>📌 <strong>Which one for a family?</strong></summary>

For most families, neither. Bitwarden Families is cheaper than the time you will spend running either one. Pick Passbolt or Psono only if you specifically want a team-style shared-folder model and already enjoy running the infrastructure.

</details>

### AliasVault (watchlist only)

> **What it is:** a newer self-hostable vault that bundles passwords with an email alias service. 16,000+ cloud users and monthly releases in 2026, but still **pre-1.0 (0.31 as of October 2026) and without an independent security audit**.  
> **Who it's for:** homelabbers who want to experiment. **Do not make it the sole custodian of critical credentials.**  
> **Effort:** 4/5 (the built-in mail server needs port 25 and DNS work) · **Cost:** 0$ to 10$/month  
> **Main risk:** unaudited, pre-1.0, single maintainer-led project, no emergency access yet. Revisit when 1.0 and the audit land.

### Bramble (watchlist only)

> **What it is:** a newer open source (GPL-3.0) password manager with no vendor server and no account. Your vault stays on your devices and syncs device to device, with encrypted backups to Dropbox, S3-compatible storage or your own WebDAV/Nextcloud. It uses Argon2id and AES-256-GCM, and has apps for macOS, Windows, Linux, Chrome, Brave, Firefox, iOS and Android.  
> **Who it's for:** tech-savvy people who like the no-server idea and want to experiment alongside a main vault. **Do not make it the sole custodian of critical credentials.**  
> **Effort:** 2/5 · **Cost:** 0$ (an optional 2 USD/month mailbox service funds the project)  
> **Main risk:** pre-1.0 (0.23.0 at review time), solo volunteer project with no independent audit named, security fixes only on the latest release, and the Android app is a signed APK from GitHub rather than Google Play. Lose the master password and recovery methods and the vault is gone. Revisit when 1.0 ships with an audit report.

---

### Hardening checklist

If you self-host any of the above, do these ten things. Skipping one is how self-hosted vaults get breached.

1. **Never expose the admin panel publicly.** Block `/admin` at the reverse proxy or disable it.
2. **Prefer private access.** Reach the vault through Tailscale or WireGuard instead of opening it to the whole internet.
3. **Put it behind a reverse proxy with automatic TLS** (Caddy, Traefik or Nginx with Let's Encrypt). No plain HTTP, ever.
4. **Hash the Vaultwarden admin token with Argon2** instead of storing it in plain text.
5. **Disable open signups** and invite users explicitly.
6. **Follow 3-2-1 encrypted backups, and test the restore.** Three copies, two media types, one offsite, all encrypted. An untested backup is a hope, not a backup.
7. **Update on a schedule.** Automatic updates, or a fixed weekly patch habit. Subscribe to the project's GitHub security advisories so you hear about fixes the day they ship.
8. **Add rate limiting or fail2ban** on the login endpoint.
9. **Keep an offline emergency kit:** master password, recovery codes and server access notes on paper, stored somewhere safe, so a family member can recover if you cannot.
10. **Protect your own account with a hardware key (FIDO2)**, and keep a second key in the emergency kit.

---

### If you want X, pick Y

| If you want... | Pick | Why |
|---|---|---|
| No server, no maintenance, shared with family | **Bitwarden Families** (not self-hosted) | About 68$/year, vendor patches it for you |
| Official Bitwarden apps on your own server, lowest overhead | **Vaultwarden** | Light, but you must keep up with updates |
| Official Bitwarden server code, personal use only | **Bitwarden Lite** | Vendor code and docs, not for business |
| No server and no internet-facing surface | **KeePassXC + Syncthing** | Just a file; you own sync and recovery |
| Shared folders for a small group | **Passbolt CE** or **Psono CE** | Team model, higher effort |
| Passwords plus email aliases in one tool | **AliasVault** (watch only) | Wait for 1.0 and an audit |
| An open source vault with no vendor server, synced between your devices | **Bramble** (watch only) | Pre-1.0 and unaudited; revisit at 1.0 |

> 💡 **Rule of thumb:** self-host only the thing you are willing to patch every week. If that is not you, a good hosted vault with a hardware key beats a neglected server every time.

</details>

---

## What changed since 2022 (and why this update exists)

- **Passkeys are the post-password future.** Instead of typing a password, you authenticate with your phone's fingerprint or face. The website can't be phished because there's nothing to phish. Use them wherever sites support them.
- **LastPass had three breaches** (2015, 2021, 2022). The 2022 incident exposed encrypted customer vaults to attackers. I removed it from my personal use in 2023. It's still in the matrix above for completeness. UX is genuinely good, but the architectural concerns from 2022 affect my personal recommendation. Make your own call.
- **Apple Advanced Data Protection** (introduced Dec 2022) makes iCloud Keychain truly end-to-end encrypted, even Apple can't decrypt it. It's opt-in and off by default. Turn it on in Settings if you have an iPhone.
- **Hardware security keys** like YubiKey or Google Titan are now affordable ($25-50) and provide the strongest phishing protection. Worth it if you're a high-profile target.
- **SMS-based MFA is dead.** SIM-swapping attacks (where attackers convince your carrier to port your phone number to their SIM) have become routine. Use authenticator apps or passkeys, not SMS.
- **The Instagram and Facebook 2FA paths moved** in 2024, both now route through **Meta's Accounts Center**, not their individual app settings.

---

## 🏪 <a name="smb-section"></a>For SMB owners · Restaurants, partnerships, 2-4 owner businesses

If you're running a restaurant with your business partner, a 2-person dental practice, a small consultancy, or any business with 2-10 people where you DON'T have a dedicated IT person, this section is for you. **Personal-tier password managers are not enough.** You need shared vaults, audit logs, and a clean offboarding path when someone leaves.

### The SMB-specific problem

A restaurant chef and her business partner share:
- The POS admin password
- The Stripe/Square payment processor login
- The Shopify or website CMS login
- The social media accounts (Instagram, Facebook, TikTok)
- The Google Workspace or Microsoft 365 admin
- The bank login (or banking portal SSO)
- The supplier portals

When the partnership ends, or when an employee leaves, you need to revoke access to ALL of these IMMEDIATELY. Personal password managers can't do this cleanly. You need a **business tier**.

### My 3 recommendations for SMB

| Pick | Cost | Why | Best for |
|---|---|---|---|
| 🥇 **Bitwarden Teams** | 4 USD/user/mo, about 6$ CAD (about 11$ CAD/mo for 2 partners) | Same Cure53-audited zero-knowledge as personal. Shared collections, SCIM, Directory Connector. Open-source. | Restaurants, 2-4 owner partnerships, indie agencies |
| 🥈 **1Password Business** | 8.99 USD/user/mo, about 13$ CAD | Watchtower (HIBP-integrated breach monitoring), Travel Mode, the best mobile UX. | Premium-feel teams, professional services firms |
| 🥉 **Keeper Business** | 4 USD/user/mo, about 6$ CAD | Includes Secrets Manager + One-Time Share + BreachWatch. FIPS 140-3 validated. | Tech-forward SMBs who want one vendor for credentials + secrets |

### SMB-specific steps (the 5-step checklist, adapted)

1. **Pick the tier that matches your size**, for 2-4 owners, Bitwarden Teams is the right size. Don't overbuy Enterprise.
2. **Create shared "collections" by function**, one for POS systems, one for marketing accounts, one for financial logins, one for vendor portals. NOT one giant shared vault.
3. **Assign access per-collection**: not every employee needs access to the bank login. Most servers don't need the Shopify admin password.
4. **Enable MFA for everyone**: most SMB password managers will let you enforce this via policy. Do it on day one.
5. **Document the "leaver" process**, when someone leaves the business, you have ONE place to revoke their access (the business password manager). This is the single biggest reason to use a business tier vs. personal tier.

### What about the "social media is my business" case?

If you're running a restaurant or local business where your Instagram or Facebook page IS the business, losing access to that account is a company-killer. Two specific things to do:

1. **Set up Meta Business Manager properly.** Don't share the Instagram login. Instead, the BUSINESS owns the Instagram account, and individual employees get access via Meta Business Manager with named user accounts. This way, if an employee leaves, you remove their access without changing the Instagram password.
2. **Use a business password manager for the Meta Business Manager admin login itself.** And make sure at least 2 founders / co-owners are admins, not just one, in case one of you loses their phone, gets sick, or has a dispute.

### What I'd actually deploy for a 4-owner restaurant (real example)

If a friend asked me "set up password management for our 4-person restaurant," here's exactly what I'd do, and the realistic monthly cost:

- **Bitwarden Teams**: $4/user/mo × 4 = **$16/mo** ($192/yr) for the shared business vault
- **Meta Business Manager**: free, for Instagram/Facebook with named user accounts
- **Google Workspace Business Starter**: $7.20/user/mo (in CAD ~$10/user/mo) for shared email + Drive
- **A YubiKey for the head owner**: one-time $50 for the most-critical accounts (bank, POS admin, payment processor)

**Total credential security cost: ~$20-30/month for the team.** That's less than 1 hour of a developer's time per month, and it's the single highest-ROI security spend a small business can make.

---

## 𝗬𝗼𝘂𝗿 𝗗𝗶𝗴𝗶𝘁𝗮𝗹 𝗜𝗱𝗲𝗻𝘁𝗶𝘁𝘆 𝗶𝘀 𝗬𝗢𝗨𝗥 𝗥𝗘𝗦𝗣𝗢𝗡𝗦𝗜𝗕𝗜𝗟𝗜𝗧𝗬

No vendor, no government, no bank can fully protect you from a breach if you reuse passwords or skip MFA. The 5 steps above take less than an hour total. They will stop the vast majority of common attacks. The remaining edge cases require more advanced techniques (hardware keys, segmented identities, threat modeling), but the 5 steps cover everything I've seen happen to friends in my network.

This guide focuses on personal and small-business security. **Bitwarden Families at 47.88 USD/yr (about 68$ CAD, 6 users) + Microsoft Authenticator is the right answer for most readers in 2026.** If you're shopping for an organization above 30 users, the [Architect's Shortlist](#shortlist) and [Comparison Table](#comparison-table) cover the enterprise side. 166 products across 9 layers including secrets management, identity providers, PAM, and certificate lifecycle.

**If this helped you, share it.** The advice from my 2022 Facebook post helped people then. The 2026 update can help more.

<div class="share-buttons">
<a href="https://www.facebook.com/sharer/sharer.php?u=https%3A//research.peries.ca/pwm%23personal-stack" target="_blank" rel="noopener" class="share-btn share-fb">📘 Share on Facebook</a>
<a href="https://www.linkedin.com/sharing/share-offsite/?url=https%3A//research.peries.ca/pwm%23personal-stack" target="_blank" rel="noopener" class="share-btn share-li">💼 Share on LinkedIn</a>
<a href="https://twitter.com/intent/tweet?url=https%3A//research.peries.ca/pwm%23personal-stack&text=Your%20Digital%20Identity%20is%20YOUR%20responsibility%20-%202026%20personal%20security%20stack%20by%20%40benitoperies" target="_blank" rel="noopener" class="share-btn share-x">𝕏 Share on X</a>
<button onclick="copyPersonalStackLink()" class="share-btn share-copy">🔗 Copy link</button>
</div>
