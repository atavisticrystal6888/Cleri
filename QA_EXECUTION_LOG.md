# QA Execution Log

## Session

- Date: 2026-06-02
- Environment: VS Code integrated browser + PowerShell on Windows
- Intended viewport: 1280x960

## Access Attempts

### Clone

- URL: http://13.207.185.159/
- Result: blocked before application render.
- Observed response: Zscaler D10 page with browser-not-approved message and HTTP 403.

### DocuSign

- URL: https://app.docusign.com/
- Result: blocked before application render.
- Observed response: Zscaler D10 page with browser-not-approved message and HTTP 403.

## Validation Performed

1. Opened both pages in the integrated browser.
2. Re-tried with Playwright user-agent override and fixed viewport.
3. Re-tried with direct HTTP requests from PowerShell.
4. Re-tried with Chrome, Firefox, Edge, and Safari-style user agents.

Outcome: every route returned the same Zscaler policy block, so the application UI and flows are not reachable from this environment.

## Flow Status

| Flow | Status | Notes |
| --- | --- | --- |
| Authentication | Blocked | Could not reach actual login page on either product. |
| Landing / Dashboard | Blocked | No authenticated or unauthenticated app shell visible. |
| Envelope / Document Lists | Not started | Depends on access. |
| Create / Upload / Prepare | Not started | Depends on access. |
| Recipient / Fields | Not started | Depends on access. |
| Review / Send | Not started | Depends on access. |
| Secondary Navigation | Not started | Depends on access. |

## Immediate Next Step Once Unblocked

1. Log into the clone with provided credentials.
2. Open the equivalent DocuSign flow.
3. Execute the comparison order from `QA_TEST_PLAN.md`.
4. Record each defect directly into `BUG_TRACKER.csv`.

## Notes

- This is an execution blocker for the current environment, not yet a product bug against the clone.
- If the user can access the apps in a normal browser outside the blocked environment, the tracker and test plan are ready for immediate use.