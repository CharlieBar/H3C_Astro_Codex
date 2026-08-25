# Healing Hands Home Care — Remaining Launch Plan

Last updated: August 25, 2026 (America/Chicago)

This is the canonical plan for all work still required before and after the public `h3chealth.com` launch. Completed implementation is summarized only to establish the baseline; it should not be rebuilt without a specific defect.

Status key: ✅ COMPLETE · ⚠️ DECISION / REVIEW · ⛔ LAUNCH BLOCKER · 🔧 IMPLEMENTATION · 📈 POST-LAUNCH

## Current verified baseline

- ✅ The Astro 7 site generates 59 pages with zero build errors, warnings, or hints.
- ✅ `npm run validate` reports zero broken internal links, duplicate titles/descriptions, canonical errors, JSON-LD errors, or H1 violations.
- ✅ Responsive navigation, the Services desktop disclosure/mobile accordion, conversion pathways, structured data, sitemap, robots, 404 handling, reduced-motion support, and privacy-safe analytics architecture are implemented.
- ✅ GitHub is connected at `CharlieBar/H3C_Astro_Codex`; `main` is deployed automatically by Netlify.
- ✅ Netlify project `healing-hands-home-care` is live at `https://healing-hands-home-care.netlify.app/` from commit `89249dfe6cc3d09a4a0357aecdc14f6417e964e8`.
- ✅ The production Netlify build uses Node `24.11.0`, `npm run build`, publish directory `dist`, and `@astrojs/netlify`.
- ⚠️ The Netlify URL is publicly reachable, but it is not the approved final domain. Canonicals, robots, sitemap, and schema correctly target `https://h3chealth.com` for the future cutover.
- ⚠️ The GitHub repository is public. Confirm that public source visibility is intentional.
- ⛔ The custom domain is not connected, launch approvals are incomplete, online forms are disabled, analytics is disabled, and all 11 current YMYL guides still require clinical review.

## Critical path

1. Control premature public/indexable exposure and confirm public repository intent.
2. Resolve business, credential, service-area, payer, and clinical-scope facts.
3. Complete clinical and legal/privacy review.
4. Approve either a secure conversion provider or an explicit call/fax-only launch.
5. Approve and configure privacy-safe analytics.
6. Freeze the legacy inventory, approve redirects, and prepare DNS/email-safe cutover.
7. Complete final browser, accessibility, performance, security, and content QA.
8. Obtain named launch approval, connect `h3chealth.com`, and execute the search launch checklist.
9. Monitor the release and complete post-launch growth work.

## Phase 0 — Immediate exposure, repository, and platform controls

### 0.1 Decide how the Netlify URL should behave before formal launch

- ⚠️ Decide whether the public `netlify.app` URL is approved for stakeholder-only pre-launch review.
- If it is not approved for general access, enable available Netlify access control or add a temporary site-wide `X-Robots-Tag: noindex, nofollow` response header.
- Do not rely on `robots.txt` alone to prevent indexing.
- Record the temporary control and a launch task to remove it only after final approval.
- Verify the private Sites version remains an available rollback/reference artifact until the custom-domain launch is stable.

Completion evidence: written exposure decision, live header/access test, and documented removal step.

### 0.2 Confirm GitHub visibility and repository hygiene

- ⚠️ Confirm that a public GitHub repository is intentional.
- Run repository and history secret scanning; verify no Netlify, GitHub, DNS, analytics, form-provider, or email credentials are committed.
- Enable GitHub secret scanning, dependency alerts/Dependabot, and appropriate `main` branch protection if available.
- Require pull-request/build checks once more than one person is changing production code.

Completion evidence: recorded visibility approval, clean secret-scan result, and repository protection settings.

### 0.3 Triage current dependency advisories

- ⛔ `npm audit --omit=dev` currently reports 14 advisories: 10 high, 4 moderate, 0 critical.
- Determine which findings are build/local-development-only and which can affect the deployed Netlify runtime or image processing.
- Track upstream fixes for Astro, Vite, the Netlify adapter/plugin, `sharp`, `image-size`, and `extract-zip`.
- Update with normal semver-compatible releases when available; do not use `npm audit fix --force` without reviewing breaking changes.
- Repeat clean install, build, validation, browser QA, and deployment verification after dependency changes.
- Require a written risk disposition for any high advisory still open at launch.

Completion evidence: advisory-by-advisory disposition, updated lockfile where safe, clean regression results, and accepted residual risk if applicable.

### 0.4 Add and verify production security headers

- Define Netlify headers for at least `X-Content-Type-Options`, `Referrer-Policy`, and a conservative `Permissions-Policy`.
- Design Content Security Policy in report-only mode first; account for Astro inline JSON-LD/config scripts, analytics, and any approved form provider before enforcement.
- Confirm HTTPS/HSTS behavior, framing policy, MIME handling, and referrer behavior on representative pages.

Completion evidence: live header capture, CSP test results, and no broken site functionality.

### 0.5 Synchronize operational records

- Update the workspace-only `../docs/LAUNCH_READINESS.md` and `../docs/VERIFICATION_LOG.md` with the GitHub repository, Netlify project, production URL, adapter change, latest deploy, and public-staging status.
- Decide whether the supporting `../docs/` and `../content/` records should be moved into the GitHub repository for shared version control; until then, this tracked plan must remain self-contained.
- Keep this file as the only detailed remaining-work plan; other documents should link here rather than duplicate it.

Completion evidence: dated control documents with matching deployment and source-commit facts.

## Phase 1 — Business and operational verification

These facts must come from current internal records or authoritative current registries. If uncertain, withhold the claim.

### 1.1 Leadership

- ⛔ Confirm the current Administrator and approved public title/name.
- ⛔ Confirm the current Director of Nursing and approved public title/name.
- Resolve every conflicting historical name before updating the team page or Person schema.

### 1.2 Credentials and quality claims

- ⛔ Obtain the current IDPH license/registry record and approved public wording.
- ⛔ Obtain the current Joint Commission record and approved accreditation wording, or approve omission.
- Reconfirm Medicare wording against CCN `147727` at final content freeze.
- Do not publish seals, badges, ratings, awards, outcomes, or satisfaction claims without current evidence and usage permission.

### 1.3 Service area

- ⛔ Approve the exact counties, neighborhoods, suburbs, ZIP codes, exclusions, and address-level availability policy.
- Confirm whether Chicago-only wording is sufficient for launch.
- Do not create additional location pages until operations confirms genuine coverage and unique local value.

### 1.4 Payers and eligibility language

- ⛔ Obtain billing-approved payer/network language and a maintenance owner.
- Define how visitors should confirm plan-specific participation and coverage.
- Keep coverage and admission language qualified; never guarantee eligibility or payment.

### 1.5 Clinical and operational scope

- ⛔ Confirm wound-care capabilities, exclusions, staffing, referral requirements, and availability wording.
- Confirm whether any free assessment, same-day, 24-hour, 24–48-hour, or next-day-start statement is operationally supportable; otherwise keep every such claim omitted.
- Confirm referral-document expectations and communication workflow without presenting a universal mandatory list.

### 1.6 Business profiles and contact consistency

- ⚠️ Supply and approve current Facebook, Instagram, LinkedIn, and Google Business Profile URLs.
- Confirm name, address, phone, fax, email, and hours match authoritative profiles and directories.
- Assign an owner for future business-fact updates.

Completion evidence for Phase 1: every approved claim recorded in `../docs/VERIFICATION_LOG.md` with source, date, wording, and approver; every unresolved claim remains withheld or qualified.

## Phase 2 — Clinical, editorial, privacy, and legal approval

### 2.1 Review the 11 current YMYL guides

- ⛔ Assign a qualified clinical reviewer and authorized content approver.
- Review all current guides listed in `../docs/CLINICAL_REVIEW_WORKFLOW.md` for accuracy, scope, safety/escalation language, and risk of being mistaken for individual advice.
- Recheck every CMS, Medicare.gov, and clinical source for currency.
- Record reviewer name/credentials, source-review date, material revisions, approval date, last-reviewed date, and next-review target.
- Change `clinical_approval_pending` only after the exact deployed version is approved.
- Do not expose placeholder reviewer data or backdate reviews.

### 2.2 Review business and conversion copy

- Compare every leadership, credential, service, geography, payer, timing, wound-care, and referral claim against Phase 1 approvals.
- Review the Request Care, Refer a Patient, Check Eligibility, Contact, and Careers language for minimum-necessary-data and emergency guidance.
- Verify all visible and structured-data facts agree.

### 2.3 Privacy and legal review

- ⛔ Have an authorized privacy/legal reviewer approve the Privacy, Terms, consent, disclaimer, cookie/analytics, accessibility, and form-retention language.
- Decide what HIPAA/privacy notices are appropriate for the website and approved submission system without overstating website compliance.
- Confirm a process for privacy requests, corrections, and incident escalation.

Completion evidence for Phase 2: signed/recorded review decisions, updated metadata, zero unapproved claims, and a dated content freeze.

## Phase 3 — Secure conversion decision and implementation

### 3.1 Make the launch decision

- ⛔ Choose one explicit path:
  - approve launch with the existing phone/fax/general-email pathways and keep online forms disabled; or
  - approve a secure submission provider and implement selected online forms.
- Do not leave form availability implied or enable a submit button without a reviewed endpoint.

### 3.2 Provider and governance requirements if forms are enabled

- Approve the vendor, contract/BAA requirements where applicable, endpoint ownership, data flow, encryption, storage region, retention/deletion rules, access roles, audit trail, backups, and incident owner.
- Decide which flows will be enabled independently: Request Care, Refer a Patient, Check Eligibility, General Contact, and Careers Interest.
- Define the minimum necessary fields for each flow.
- Keep diagnoses, detailed medical histories, insurance details, documents, and free-text clinical content out unless the approved secure workflow explicitly supports them.
- Allow referral document upload only through an approved secure document system; never through generic Netlify/email handling.

### 3.3 Implementation and validation if forms are enabled

- Connect the prepared conversion components and feature flags to the approved endpoint.
- Add server validation, rate limiting/spam protection, CSRF/origin controls as appropriate, accessible errors, success states, retry guidance, and no-emergency notices.
- Prevent PII/PHI from URLs, analytics, browser storage, console logs, server logs, and unsecured notification email.
- Preserve call and fax alternatives throughout failure states.
- Test keyboard and screen-reader completion, mobile autofill, error recovery, duplicate submission handling, provider downtime, and retention/deletion workflows.

Completion evidence for Phase 3: written launch path, architecture/data-flow diagram, privacy/security approval, test submissions using synthetic data, deletion test, failure test, and enabled flags only for approved forms.

## Phase 4 — Analytics and measurement

### 4.1 Approvals and configuration

- ⛔ Choose GA4 or another approved provider; name the business owner and technical owner.
- Supply the production measurement/container ID through Netlify environment configuration, never hard-coded secrets.
- Approve consent/cookie behavior, retention, data sharing, user access, internal-traffic filtering, and data-processing terms.
- Decide whether analytics will launch immediately or remain disabled until consent/legal review is complete.

### 4.2 Privacy-safe implementation

- Enable only the existing allowlisted event taxonomy and safe parameters.
- Never transmit names, email addresses, phone numbers, patient identifiers, diagnoses, insurance data, referral documents, or free text.
- Emit form events only when an approved form exists, and send state/outcome—not field values.
- Do not introduce dynamic call tracking or session-replay tools without separate privacy approval.

### 4.3 Measurement verification

- Verify phone, fax, intake-email, request-care, referral, eligibility, service, article, and approved form events using synthetic/non-sensitive actions.
- Confirm no sensitive values appear in browser requests, debug views, logs, or analytics reports.
- Create a minimal launch dashboard and record baseline traffic/conversion definitions.

Completion evidence for Phase 4: approved configuration, account ownership, consent behavior, event test matrix, clean payload inspection, and named monitoring owner.

## Phase 5 — Migration, redirects, DNS, and rollback preparation

### 5.1 Freeze the legacy inventory

- ⛔ Back up the existing `h3chealth.com` site and freeze edits before cutover.
- Re-crawl the final legacy HTTP/HTTPS and www/non-www variants.
- Confirm whether the off-domain GoDaddy/`mysimplestore.com` sitemap and URLs belong in the migration scope.
- Export URLs, statuses, titles, canonicals, inlinks, traffic/backlink priority, and current redirect behavior.

### 5.2 Finalize and test redirects

- Approve each old-to-new mapping with a named owner.
- Use direct 301 mappings to the closest relevant page; never blanket-redirect missing content to the homepage.
- Implement Netlify redirect rules and test them before DNS cutover.
- Verify no loops, chains, lost query requirements, high-value 404s, or incorrect host redirects.

### 5.3 Prepare DNS and email-safe cutover

- ⛔ Name the DNS owner, Netlify owner, technical lead, business approver, analytics owner, search owner, and rollback approver.
- Export/screenshot the complete current DNS zone and record rollback values before any change.
- Preserve MX, SPF, DKIM, DMARC, verification, and other email records for `intake@h3chealth.com`; a website cutover must not interrupt email.
- Choose and document the canonical host (`h3chealth.com` versus `www.h3chealth.com`) and direct redirect policy.
- Prepare Netlify custom-domain records, TLS expectations, TTL strategy, propagation window, and rollback thresholds.
- Schedule a low-risk cutover window and communication channel.

### 5.4 Rehearse rollback

- Record the last known-good Netlify deploy ID/commit and the previous site restoration method.
- Define rollback triggers: homepage/intake outage, TLS failure, redirect loop, widespread 5xx, broken conversion path, email disruption, or materially incorrect public claims.
- Assign who approves rollback and who executes DNS, deploy, redirect, and content rollback.

Completion evidence for Phase 5: frozen crawl, approved redirect map, tested rules, DNS/email backup, owner matrix, cutover schedule, and executable rollback runbook.

## Phase 6 — Final pre-cutover release candidate and QA

### 6.1 Build and automated validation

- Run `npm ci --legacy-peer-deps`, `npm run build`, and `npm run validate` from the site repository.
- Require 59 expected pages, zero Astro errors/warnings/hints, and zero link, metadata, canonical, JSON-LD, or H1 validation errors.
- Verify the GitHub commit, Netlify deploy commit, and release-candidate content are identical.

### 6.2 Browser and accessibility matrix

- Test at 375px, 768px, and 1440px across homepage, all service routes, Request Care, Refer a Patient, Check Eligibility, Healthcare Professionals, Patients & Families, Resources, all enabled forms, one clinically approved article, and 404.
- Recheck keyboard-only navigation, Services disclosure, mobile menu, Escape/focus return, focus visibility/order, landmarks, labels, touch targets, contrast, reduced motion, and screen-reader announcements for form states.
- Verify no horizontal overflow, obscured imagery/text, console errors, mixed content, or broken assets.

### 6.3 Performance and technical SEO

- Run Lighthouse on homepage, a service page, a conversion/referral page, and a clinically approved article.
- Targets: Performance at least 90, Accessibility/Best Practices/SEO at least 95, LCP under 2.5s, CLS under 0.1, and INP under 200ms where measurable.
- Validate sitemap, robots, canonicals, redirects, social metadata, JSON-LD, 404 `noindex`, and crawlable navigation.
- Approve the existing social-image fallback or create a dedicated 1200×630 brand preview; test with current sharing debuggers.

### 6.4 Security and operational tests

- Complete the dependency-advisory disposition and live security-header verification.
- Scan the public build for secrets, internal URLs, test identities, source maps, debug output, and accidental PHI/PII.
- Test approved forms, analytics, redirects, custom errors, Netlify function behavior, and provider downtime using synthetic data.
- Confirm backups, monitoring, on-call contacts, and rollback access.

### 6.5 Formal go/no-go

- ⛔ Obtain named business, clinical, privacy/legal, technical, DNS, analytics, and search approvals.
- Every blocker must be resolved or explicitly accepted in writing with an owner and follow-up date.
- Record the release commit, Netlify deploy ID, approved domain, cutover time, and rollback owner.

Completion evidence for Phase 6: signed go/no-go checklist and a fully verified release candidate.

## Phase 7 — Custom-domain launch and search activation

### 7.1 Execute cutover

- Connect the approved `h3chealth.com` domain to Netlify during the scheduled window.
- Verify DNS, HTTPS certificate, HTTP→HTTPS, www/non-www, trailing-slash, legacy-path, and canonical-host behavior.
- Remove temporary staging `noindex`/access controls only when the final domain is approved and verified.
- Confirm homepage, intake/referral paths, enabled forms, phone/fax/email links, assets, 404, sitemap, robots, schema, social metadata, analytics, and security headers.
- Confirm domain email still sends and receives without exposing patient information in tests.
- Roll back if an agreed critical threshold is met.

### 7.2 Activate search systems

- ⛔ Verify the Google Search Console domain property in the authorized business account.
- Submit `https://h3chealth.com/sitemap-index.xml` and inspect homepage, major services, Medicare hub, Refer a Patient, and one clinically approved article.
- ⛔ Verify Bing Webmaster Tools, submit the sitemap, and inspect representative URLs.
- Check crawlability, indexation, selected canonicals, redirects, and 404s.
- Update the Google Business Profile and approved business/social profiles with the canonical URL and consistent NAP data.

### 7.3 Record launch evidence

- Update `../docs/VERIFICATION_LOG.md`, `../docs/LAUNCH_READINESS.md`, `../docs/REDIRECT_MAP.md`, and `../docs/SEARCH_LAUNCH_CHECKLIST.md` with timestamps, screenshots/exports, source commit, deploy ID, DNS/TLS checks, sitemap submissions, and approvers.

Completion evidence for Phase 7: stable custom domain, verified search properties, submitted sitemap, clean smoke test, and complete launch record.

## Phase 8 — Post-launch monitoring

### First 72 hours

- 📈 Monitor uptime, 4xx/5xx, redirects, TLS, DNS, email continuity, Netlify functions, enabled forms, analytics payloads/events, and Search Console/Bing crawl feedback daily.
- Test the highest-value intake/referral paths with synthetic non-sensitive data.
- Fix only verified defects; use rollback for critical failures.

### First 30 days

- 📈 Review index coverage, selected canonicals, sitemap processing, crawl errors, redirect hits, 404s, Core Web Vitals, performance, and conversion-event health.
- Review permissions for GitHub, Netlify, analytics, forms, Search Console, Bing, and DNS.
- Reassess dependency advisories and apply safe upstream fixes.
- Hold a 30-day launch review and record actions, owners, and due dates.

### Ongoing

- 📈 Follow the clinical review cadence and reopen content after regulatory, CMS/Medicare, or material clinical guidance changes.
- 📈 Keep business facts, credentials, service area, payer language, hours, contacts, and privacy policies current.
- 📈 Test backups/rollback and access ownership periodically.

## Phase 9 — Growth backlog after launch stability

These are not launch blockers unless the business explicitly promotes them before completion.

- 📈 Publish the remaining 19 articles from `../content/ARTICLE_ROADMAP.md` only through the approved source and clinical review workflow.
- 📈 Add a limited number of substantive location pages only after exact service geography is verified; no doorway or city-name-swapped pages.
- 📈 Add specialty referral pages only for operationally supported referral relationships and workflows.
- 📈 Improve social preview assets if the generic fallback is not approved.
- 📈 Use privacy-safe analytics evidence to refine conversion copy and CTA placement; do not add session replay or sensitive profiling without separate approval.
- 📈 Add testimonials, ratings, awards, outcome claims, or staff profiles only with current evidence, consent, and approved wording.

## Inputs required from the business

- [ ] Current Administrator name/title and publication approval.
- [ ] Current Director of Nursing name/title and publication approval.
- [ ] Current IDPH record and approved wording.
- [ ] Current Joint Commission record and approved wording, or decision to omit.
- [ ] Exact service area and availability policy.
- [ ] Accepted payer/network language.
- [ ] Exact wound-care scope and exclusions.
- [ ] Decision on assessment/timing claims.
- [ ] Qualified clinical reviewer and authorized content approver.
- [ ] Privacy/legal reviewer.
- [ ] Secure-form launch path, provider, governance, and owner—or written call/fax-only approval.
- [ ] Analytics provider, account owner, measurement ID, consent decision, and retention settings.
- [ ] Social and Google Business Profile URLs.
- [ ] Confirmation whether the off-domain GoDaddy store is in migration scope.
- [ ] Confirmation that public GitHub source and public Netlify staging are intentional.
- [ ] DNS owner, search owner, rollback owner, launch approvers, and cutover window.

## Definition of launch-ready

The site is launch-ready only when:

- all business, credential, service-area, payer, wound-care, and clinical-review blockers are resolved or explicitly accepted by authorized owners;
- the conversion launch path is secure and intentional;
- analytics and consent are approved and verified, or analytics is intentionally deferred;
- dependency and security risks have documented dispositions;
- legacy redirects, DNS/email preservation, TLS, and rollback are tested;
- final automated, browser, accessibility, performance, SEO, form, analytics, and security QA pass;
- named approvers authorize the exact source commit and Netlify deploy for cutover; and
- Search Console, Bing, sitemap submission, monitoring, and post-launch ownership are ready.

## Next execution order

1. Obtain the business input packet above and decide staging/repository visibility.
2. Triage dependency advisories and implement temporary staging/security controls.
3. Run clinical and privacy/legal review while secure-form and analytics decisions are made.
4. Freeze the legacy inventory and prepare redirects/DNS/email rollback.
5. Implement only the approved form, analytics, content, and security changes.
6. Build the final release candidate and complete the full QA matrix.
7. Obtain formal go/no-go approval and execute the custom-domain/search cutover.
8. Monitor for 30 days, then begin the evidence-led growth backlog.
