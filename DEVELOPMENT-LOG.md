# Development log

## Stages
1. Data and rules: `data.js` with 9 records, 3 categories, rule constants.
2. Pages and planner: HTML pages, catalogue, plan, quotation, budget.
3. Form validation and testing.
(Edit these to match your own commits.)

## Bug 1 - blank budget showed nothing
- Symptom: clearing the budget box displayed no message.
- Cause: `updateBudget` returned early whenever the text was blank, so the invalid state was never shown.
- Fix: added a `budgetTouched` flag; blank is invalid once the user has typed in the box.
- Test: type 5, delete it - "Please enter a budget." appears (TESTING.md #14).

## Bug 2 - sideways scroll on a 375px screen
- Symptom: the whole page scrolled horizontally on mobile (scrollWidth 629).
- Cause: grid children default to `min-width:auto`, so the wide table stretched the layout.
- Fix: `.planner-layout > * {min-width:0}` so `.table-wrap` scrolls inside itself.
- Test: scrollWidth is 375 after the fix.

## Design decision changed
(Write your own here.)
