# Bug Logging Rubric

## Purpose

Use this rubric to keep bug titles, categories, and severity decisions consistent while filling BUG_TRACKER.csv quickly.

## Bug Title Formula

Use this pattern:

`<Screen or module>: <specific failure>`

Good examples:

- `Login: empty submit shows no validation message`
- `Dashboard: status cards use stale hard-coded counts`
- `Envelope list: row click opens wrong detail state`
- `Recipient form: invalid email is accepted without error`
- `Prepare flow: primary CTA remains disabled after required fields are filled`

Avoid:

- `Login issue`
- `UI bug`
- `Page broken`
- `Validation wrong`

## Title Shortcuts By Category

- Visual: `<screen>: <element> is misaligned / clipped / off-color / wrong weight`
- Functional: `<screen>: <action> does not <expected result>`
- Navigation: `<screen>: <action> routes to <wrong destination>`
- Validation: `<screen>: <input> accepts <bad input>` or `<screen>: <valid input> is rejected`
- Error Handling: `<screen>: failure state shows <missing or misleading behavior>`
- Data / Content: `<screen>: <field or widget> shows stale / dummy / contradictory data`
- Edge Case: `<screen>: <boundary condition> causes <result>`
- Responsive: `<screen>: layout breaks at <viewport or state>`

## Category Decision Guide

- Use `Visual` when the app works but looks wrong.
- Use `Functional` when the action completes incorrectly or not at all.
- Use `Navigation` when the routing target, history, or destination is wrong.
- Use `Validation` when the app mishandles acceptable or unacceptable input.
- Use `Error Handling` when a failure occurs but the user is not informed or cannot recover clearly.
- Use `Data / Content` when values, labels, timestamps, avatars, counters, or text look fake, stale, or contradictory.
- Use `Edge Case` when the issue depends on an uncommon but valid condition.
- Use `Responsive` when the issue is tied to layout breakage or viewport behavior.

## Severity Quick Matrix

- `P0 Blocker`: core flow cannot proceed, app crashes, login fails, or data appears lost with no workaround.
- `P1 Critical`: major user journey is badly broken, or a primary screen is severely compromised.
- `P2 Major`: common flow is wrong or confusing, but user can continue with a workaround.
- `P3 Minor`: secondary flow or edge-case issue with limited impact.
- `P4 Trivial`: cosmetic nit, tiny spacing issue, typo, or low-value polish item.

## Severity Decision Questions

Ask these in order:

1. Does this stop the user from completing a core task?
2. Does this break a major journey for many users?
3. Does this make a common task incorrect or confusing, but still possible?
4. Is this limited to a secondary flow or uncommon case?
5. Is this mostly cosmetic?

## Fast Severity Examples

- Login blocked by valid credentials failing: `P0`
- Send flow broken at review step: `P1`
- Search returns wrong results but list is still usable: `P2`
- Empty state copy mismatch on secondary screen: `P3`
- One-pixel alignment issue on a non-primary widget: `P4`

## Reproducibility Labels

- `Always`: reproduced every time.
- `Intermittent`: reproduced inconsistently.
- `Once`: observed once and not reconfirmed.

## Notes / Hypothesis Guidance

- Mention DocuSign comparison when it materially supports the expected behavior.
- Note likely root-cause clues only if they are concrete.
- Avoid speculation that cannot help a developer act.

## Logging Speed Rules

1. Write the title first.
2. Pick category second.
3. Pick severity based on impact, not frustration.
4. Write minimum complete repro steps.
5. Save evidence immediately if the bug is visual or subtle.