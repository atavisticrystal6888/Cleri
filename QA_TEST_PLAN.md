# QA Test Plan

## Objective

Evaluate the Scaler AI Labs DocuSign clone against the original DocuSign experience with a client-quality lens. Focus on visual fidelity, functional correctness, data realism, and reproducible bug reporting.

## Test Environment

- Clone URL: http://13.207.185.159/
- Clone credentials: `scalerailabs` / `QA@ScalerAILabs`
- Baseline product: DocuSign web application
- Browser: latest Chrome
- Viewport: 1280x960
- OS: Windows

## Comparison Method

1. Open clone and DocuSign side by side at the same viewport.
2. Compare the same flow in the same order on both products.
3. Record every issue as a separate bug with one clear problem statement.
4. Capture evidence as screenshots named by screen and bug ID.
5. Prioritize by impact to the user and by distance from the original behavior.

## Bug Taxonomy

### Category

- Visual: spacing, alignment, color, typography, iconography, visual hierarchy.
- Responsive: layout breaks, clipping, overflow, overlap, viewport-specific regressions.
- Functional: broken happy path, wrong result, disabled action, incorrect state change.
- Navigation: wrong redirect, dead link, unexpected back behavior, broken routing.
- Validation: missing validation, wrong validation copy, invalid data accepted, valid data blocked.
- Error Handling: missing error state, misleading toast, silent failure, unhelpful recovery.
- Data / Content: hard-coded values, stale timestamps, unrealistic seeded data, placeholders, typos.
- Edge Case: empty state, max-length input, special characters, duplicate actions, timeout behavior.

### Severity

- P0 Blocker: login broken, app crash, data loss, or a core flow is unusable with no workaround.
- P1 Critical: major feature is badly broken, or core screen fidelity/functionality is severely compromised.
- P2 Major: common flow is wrong or confusing, but user can still proceed with a workaround.
- P3 Minor: low-impact defect on a secondary or less frequent path.
- P4 Trivial: cosmetic nits, copy issues, or tiny visual mismatches.

### Reproducibility

- Always: reproduces every time.
- Intermittent: reproduces inconsistently.
- Once: observed once, not yet re-confirmed.

## Execution Order

### 1. Authentication

- Load login page.
- Verify layout, branding, spacing, field labels, button states, and errors.
- Test valid login.
- Test invalid password.
- Test empty submit.

### 2. Landing / Home / Dashboard

- Compare first authenticated screen against DocuSign equivalent.
- Check primary CTA visibility, cards, tables, counts, timestamps, and seeded data realism.
- Validate empty states, loading states, and toast behavior if exposed.

### 3. Envelope / Document List Views

- Check list layout, sorting affordances, filters, search, status chips, and pagination behavior.
- Verify row click behavior and navigation targets.
- Compare labels, chip colors, spacing, and table density.

### 4. Create / Upload / Prepare Flow

- Start the primary document-sending flow.
- Validate file handling, step transitions, recipient setup, field placement entry points, and save/continue behavior.
- Check disabled states, validation messages, and recoverability.

### 5. Recipient and Field Configuration

- Add recipients where supported.
- Test required-field behavior, duplicate entries, malformed emails, and empty states.
- Check if role labels, avatars, chips, or tabs match the original product behavior.

### 6. Review / Send Flow

- Validate summary state, send CTA behavior, confirmation, and post-send state transition.
- Check whether counters, status updates, and recent activity data are believable and current.

### 7. Secondary Navigation

- Inspect profile, settings, help, notifications, and logout if present.
- Validate route stability, menu layering, modal behavior, and return navigation.

## Quick Heuristics While Testing

- One bug per row unless the failures share one root cause and one fix.
- If it is visible and objectively different from DocuSign, log it.
- If seeded data looks fake or contradictory, log it under Data / Content.
- If a failure blocks a core action, escalate severity immediately.
- If a defect needs comparison context, mention the DocuSign reference in Notes / Hypothesis.

## Evidence Convention

- Screenshot names: `BUG-###_<screen>_<short-slug>.png`
- Example: `BUG-003_login_validation-copy.png`

## Daily Output Targets

- Smoke pass first to identify blockers and high-severity issues.
- Then perform deep comparison flow by flow.
- Keep the tracker up to date during testing instead of summarizing later from memory.