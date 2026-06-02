# Codex 5.3 Execution Plan

## Goal

Execute the full Scaler AI Labs QA take-home assignment end to end for the DocuSign clone. The agent must:

1. Understand the assignment brief.
2. Access both the clone and the original DocuSign product.
3. Compare them flow by flow.
4. Log bugs in a structured spreadsheet.
5. Produce the required summary note.
6. Prepare final submission-ready artifacts.

## Source Material

Use these workspace artifacts as the baseline:

1. [BCD.pdf](BCD.pdf) for the official assignment brief.
2. [QA_TEST_PLAN.md](QA_TEST_PLAN.md) for the concrete test plan and bug taxonomy.
3. [BUG_TRACKER.csv](BUG_TRACKER.csv) as the bug logging template.
4. [QA_EXECUTION_LOG.md](QA_EXECUTION_LOG.md) for known environment issues and access history.
5. [SUMMARY_NOTE_TEMPLATE.md](SUMMARY_NOTE_TEMPLATE.md) for the final deliverable structure.
6. [BUG_LOGGING_RUBRIC.md](BUG_LOGGING_RUBRIC.md) for fast and consistent bug entry.
7. [CODEX_5_3_AGENT_PROMPT.txt](CODEX_5_3_AGENT_PROMPT.txt) for an autonomous Codex handoff.

## Assignment Facts

### Clone Access

- URL: http://13.207.185.159/
- Username: scalerailabs
- Password: QA@ScalerAILabs

### Reference Product

- URL: https://app.docusign.com/
- Create or use a free trial account if login is required.

### Required Environment

- Browser: latest Chrome
- Viewport: 1280x960
- OS: Windows preferred for consistency with current artifacts

### In Scope

- Pixel-level UI differences
- Functional flow issues
- Edge cases and boundary conditions
- Hard-coded or stale data
- Critical and blocker bugs

### Out of Scope

- Export/download functionality
- Third-party integrations
- Performance benchmarking beyond obvious lag/freezes
- Security testing or penetration testing

### Severity Model

- P0: Blocker
- P1: Critical
- P2: Major
- P3: Minor
- P4: Trivial

## Success Criteria

The assignment is complete only when all of the following exist:

1. A populated bug tracker spreadsheet with one row per defect.
2. A short summary note, maximum half a page.
3. Clear evidence references for bugs that need screenshots.
4. Coverage notes showing what was tested and what was skipped.
5. A top-5 priority bug list with rationale.

## Step-by-Step Execution Plan

### Phase 1: Setup and Access Validation

1. Read [BCD.pdf](BCD.pdf), [QA_TEST_PLAN.md](QA_TEST_PLAN.md), and [BUG_TRACKER.csv](BUG_TRACKER.csv).
2. Confirm the working directory and create a dedicated output folder if needed for screenshots and notes.
3. Open the clone and DocuSign side by side.
4. Force viewport size to 1280x960 in both sessions.
5. If either site is blocked by browser or network policy, record the exact blocker in [QA_EXECUTION_LOG.md](QA_EXECUTION_LOG.md) and attempt reasonable access workarounds.
6. If access is still blocked after reasonable attempts, stop only the live-comparison portion, preserve the artifacts, and report the blocker clearly.

### Phase 2: Authentication Coverage

1. Navigate to the clone login page.
2. Compare the clone login screen against the equivalent DocuSign login view.
3. Check:
   - layout structure
   - typography
   - spacing and alignment
   - button states
   - label text
   - error message design
4. Test clone login with valid credentials.
5. Test empty submit behavior.
6. Test invalid credential behavior if safe and possible.
7. Log every issue immediately in [BUG_TRACKER.csv](BUG_TRACKER.csv).

### Phase 3: Landing Screen Comparison

1. After login, capture the first authenticated screen on both products.
2. Compare:
   - primary CTA placement
   - layout hierarchy
   - cards, tables, and lists
   - counts and status chips
   - seeded data realism
   - timestamps and user-facing copy
3. Identify visual mismatches and functional mismatches separately.
4. Log bugs immediately.

### Phase 4: Core Flow Comparison

Use the following order and complete one flow fully before moving to the next.

1. Envelope or document list view.
2. Search, filtering, and sorting if present.
3. Open an item from the list.
4. Start the main create/send document flow.
5. Upload or attach document behavior if supported.
6. Recipient entry and validation.
7. Field placement or preparation flow if present.
8. Review and send flow.
9. Confirmation state and post-send navigation.

For each flow:

1. Reproduce the same flow on DocuSign.
2. Compare UI and behavior step by step.
3. Record bugs one by one.
4. Capture evidence when the issue is not obvious from the text alone.

### Phase 5: Secondary Flows and Edge Cases

Inspect secondary areas only after core flows are covered.

1. Navigation menus.
2. Profile/account menu.
3. Settings/help areas if present.
4. Empty states.
5. Maximum-length inputs.
6. Special characters in text inputs.
7. Disabled states.
8. Error messages and recovery flows.
9. Suspicious static values, dummy names, placeholder copy, or stale data.

### Phase 6: Bug Logging Rules

For every bug, fill these columns in [BUG_TRACKER.csv](BUG_TRACKER.csv):

1. Bug ID
2. Title
3. Category
4. Severity
5. Module / Screen
6. Steps to Reproduce
7. Expected Behavior
8. Actual Behavior
9. Evidence
10. Browser + OS
11. Viewport
12. Reproducibility
13. Date Found
14. Notes / Hypothesis

Logging rules:

1. One bug per row unless multiple symptoms clearly share one root cause.
2. Keep titles short, specific, and developer-actionable.
3. Repro steps must be blindly followable.
4. Expected behavior should reference either DocuSign or an obvious product expectation.
5. Use severity based on user impact, not annoyance alone.
6. Use [BUG_LOGGING_RUBRIC.md](BUG_LOGGING_RUBRIC.md) to normalize titles, categories, and severity.

### Phase 7: Prioritization

After the first full pass, review all logged issues and normalize severity.

1. P0 for blockers and broken core flows.
2. P1 for severe breakage on major user journeys.
3. P2 for important but non-blocking issues.
4. P3 for low-impact or secondary-path problems.
5. P4 for cosmetic nits and tiny visual issues.

Then identify the top 5 bugs to fix first.

### Phase 8: Summary Note

Create a summary note in markdown or PDF form with these sections:

1. Overall product impression.
2. Top 5 bugs to fix first, with rationale.
3. What was tested.
4. What was deliberately skipped.
5. What seemed suspicious but could not be confirmed.
6. Assumptions made during testing.

Keep it within half a page.

Use [SUMMARY_NOTE_TEMPLATE.md](SUMMARY_NOTE_TEMPLATE.md) as the starting structure.

### Phase 9: Final Packaging

Before stopping, verify:

1. The tracker is populated and sorted cleanly.
2. Screenshot references are valid.
3. The summary note is concise and complete.
4. The evidence naming is consistent.
5. The final outputs are ready to attach to the Google Form submission.

## Recommended Folder Structure

Use this minimal structure if the files do not already exist:

1. [BUG_TRACKER.csv](BUG_TRACKER.csv)
2. [QA_TEST_PLAN.md](QA_TEST_PLAN.md)
3. [QA_EXECUTION_LOG.md](QA_EXECUTION_LOG.md)
4. `evidence/` for screenshots
5. `summary-note.md` for the final write-up

## Screenshot Naming Convention

Use this format:

`BUG-###_<screen>_<short-slug>.png`

Examples:

1. `BUG-001_login_alignment.png`
2. `BUG-014_dashboard_fake-timestamp.png`
3. `BUG-022_sendflow_missing-validation.png`

## Operational Guidance for Codex 5.3

1. Do not batch observations and log them later from memory.
2. Log bugs during execution.
3. Prefer breadth first for blocker discovery, then depth for comparison fidelity.
4. Use side-by-side comparison for all major flows.
5. Separate visual defects from functional defects even on the same screen when they are independent.
6. Do not waste time on out-of-scope areas.
7. If access is blocked by environment policy, document it precisely and stop the live QA portion instead of fabricating results.

## Copy-Paste Master Prompt for Codex 5.3

Use the following prompt as-is:

```text
You are executing a QA take-home assignment for a DocuSign clone.

Your objective is to complete the assignment end to end, not just analyze it.

Use the workspace artifacts below as your source of truth:
- BCD.pdf
- QA_TEST_PLAN.md
- BUG_TRACKER.csv
- QA_EXECUTION_LOG.md

Assignment requirements:
- Compare the Scaler AI Labs DocuSign clone against the original DocuSign product.
- Focus on pixel-level UI fidelity, functional correctness, edge cases, and hard-coded/stale data.
- Skip export/download issues, third-party integrations, formal performance benchmarking, and security testing.
- Use Chrome at 1280x960.

Clone access:
- URL: http://13.207.185.159/
- Username: scalerailabs
- Password: QA@ScalerAILabs

Reference product:
- URL: https://app.docusign.com/

Your job:
1. Validate access to both sites.
2. If blocked by environment policy, document the blocker exactly in QA_EXECUTION_LOG.md and stop only the live-comparison part.
3. If access works, run the QA plan in QA_TEST_PLAN.md flow by flow.
4. Log every bug directly into BUG_TRACKER.csv with complete columns.
5. Capture evidence references for issues that need screenshots.
6. Normalize severity using P0 to P4.
7. Produce a concise summary note covering overall impression, top 5 bugs to fix first, tested scope, skipped scope, suspicious-but-unconfirmed issues, and assumptions.
8. Leave the workspace with submission-ready artifacts.

Execution rules:
- One bug per row unless multiple symptoms clearly share one root cause.
- Repro steps must be blindly followable.
- Expected behavior must reference DocuSign or an obvious product expectation.
- Do not invent results if the sites are inaccessible.
- Update artifacts incrementally as you work.
- Finish only when the assignment outputs are complete or a genuine access blocker is documented.
```

## Expected Final Outputs from Codex 5.3

At minimum, Codex should leave behind:

1. A populated [BUG_TRACKER.csv](BUG_TRACKER.csv)
2. A concise summary note file
3. An updated [QA_EXECUTION_LOG.md](QA_EXECUTION_LOG.md)
4. Evidence files if screenshots are supported

## Handoff Note

If you are giving this to Codex in another environment, do it from a machine/network that can actually access both URLs. The current workspace environment was blocked by Zscaler during browser and HTTP access attempts.