# QA Execution Log

## Session

- Date: 2026-06-02
- Environment: VS Code workspace + PowerShell + Playwright on Windows
- Browser target: Chrome
- Viewport: 1280x960

## Access Validation

### Clone

- URL: `http://13.207.185.159/`
- Result: reachable
- Access behavior:
  - The site returns browser-level HTTP basic auth (`401 Unauthorized`) on first load.
  - The provided credentials `scalerailabs / QA@ScalerAILabs` unlock the site.
  - After browser auth, the clone redirects directly to `http://13.207.185.159/send/home`.

### DocuSign

- URL: `https://app.docusign.com/`
- Result: reachable
- Access behavior:
  - Public auth flow redirects to the DocuSign login experience.
  - Baseline auth-page evidence was captured successfully.
  - Full authenticated product flows were not completed because no usable DocuSign trial/account credentials or mailbox were available in this workspace session.

## Artifacts Read

1. `BCD.pdf`
2. `QA_TEST_PLAN.md`
3. `BUG_LOGGING_RUBRIC.md`
4. `SUMMARY_NOTE_TEMPLATE.md`
5. `CODEX_5_3_EXECUTION_PLAN.md`

## Validation Performed

1. Re-checked both target URLs from PowerShell and Playwright.
2. Captured baseline screenshots and DOM snapshots for:
   - clone home
   - DocuSign auth page
   - clone agreements list
   - clone templates list
3. Executed clone authentication behavior, dashboard CTAs, agreements row navigation, template sorting, profile menu actions, and the core send flow.
4. Uploaded `BCD.pdf` through the clone send flow to validate recipient and send behavior.
5. Saved screenshot evidence for each confirmed issue logged in `BUG_TRACKER.csv`.

## Flow Status

| Flow | Status | Notes |
| --- | --- | --- |
| Authentication | Tested | Clone uses browser basic auth and bypasses an in-app sign-in screen. DocuSign login screen captured as baseline. |
| Landing / Dashboard | Tested | Reviewed hero CTAs, widget content, and seeded data realism. |
| Envelope / Document Lists | Tested | Reviewed agreements list, search, and row-detail navigation. |
| Search / Filter / Sort | Partially tested | Search worked on agreements; template name sort did not reorder results. |
| Create / Upload / Prepare | Tested | Upload and required-field gating exercised with `BCD.pdf`. |
| Recipient / Fields | Tested | Invalid email validation failed; malformed recipient advanced and could be sent. |
| Review / Send | Partially tested | Envelope was sent from the tag screen after invalid-recipient setup. No authenticated DocuSign send baseline available. |
| Secondary Navigation | Tested | Avatar menu options and logout behavior exercised. |
| Authenticated DocuSign comparison | Blocked | No working DocuSign trial/account session was available for side-by-side post-login product screens. |

## Confirmed Coverage Notes

- Agreements search for `sql` filtered correctly.
- Agreements search with a non-matching term showed a usable `No results` state.
- Clicking an agreements row opened a details page.
- `Get Signatures` opened the envelope setup flow.
- `Send with AI` produced no action.
- `Log Out`, `Manage Profile`, and `My Preferences` were exercised from the avatar menu.

## Blockers / Constraints

- The clone itself was accessible and testable.
- The only meaningful blocker was authenticated access to the reference DocuSign product beyond the public sign-in page.
- Because of that, post-login DocuSign comparisons were limited to product expectations and the public auth baseline rather than full live side-by-side parity on internal screens.

## Evidence Created

- `evidence/BUG-001_clone_home_auth-bypass.png`
- `evidence/BUG-001_docusign_auth_baseline.png`
- `evidence/BUG-002_dashboard_dummy-data.png`
- `evidence/BUG-003_dashboard_send-with-ai-inert.png`
- `evidence/BUG-004_profile_logout_no-op.png`
- `evidence/BUG-005_profile_manage-preferences-dead-links.png`
- `evidence/BUG-006_prepare_invalid-email-accepted.png`
- `evidence/BUG-006_send_invalid-email-sent.png`
- `evidence/BUG-007_templates_name-sort-no-reorder.png`

## Notes

- An older Zscaler blocker note existed in this workspace before this run; it no longer reflects the current environment.
- The clone appears to implement several visible but inactive surfaces using placeholder links or non-functional menu items.
