# Development Log

Project: Avatar Merch Store (Assignment 3, built on my Assignment 2 Avatar: The Last Airbender site)

## Development stages
1. **Planning and data.** Kept the Assignment 2 Avatar theme as the base. Created `data.js` with nine products in three categories (Apparel, Collectibles, Accessories) and the rule constants derived from my roll-number digit (discount, handling fee, quantity cap).
2. **Pages and planner logic.** Updated `index.html` with the embedded summary script and inline welcome handler. Built `planner.html` and `planner.js`: dynamic catalogue, combined search and category filter, order building, quotation, budget check and Clear with `confirm()`.
3. **Form and validation.** Built `registration.html` and `registration.js`: field validation, inline errors, live 200-character counter, confirmation summary and correct Reset handling.
4. **Refinement and testing.** Replaced the browser's up/down arrows on the order quantity with `-` and `+` buttons, ran the test cases, fixed the two bugs below and wrote `TESTING.md` and `README.md`.

## Bugs

### Bug 1: blank budget showed no message
- **Symptom:** clearing the budget box displayed nothing, even though a blank budget should be invalid.
- **Cause:** `updateBudget()` returned early whenever the text was blank, so the invalid state never appeared.
- **Correction:** added a `budgetTouched` flag. A blank budget stays silent on page load, but shows "Please enter a budget." once the user has typed in the box.
- **Test:** type `5`, then delete it. The message appears, and `0` is still accepted as valid (TESTING.md #14).

### Bug 2: page scrolled sideways on a 375px screen
- **Symptom:** on a narrow screen the whole page scrolled horizontally (scrollWidth was 629).
- **Cause:** grid items default to `min-width: auto`, so the wide table stretched the layout instead of scrolling inside its wrapper.
- **Correction:** added `.planner-layout > * { min-width: 0; }` so `.table-wrap` scrolls inside itself.
- **Test:** at 375px width, scrollWidth is now 375 (TESTING.md narrow-screen check).

## Design decision changed
- **Decision:** I first built the planner as a tour-booking system. I changed it to a merch store.
- **Why:** the merch version fits my Assignment 2 Avatar fan site better and is simpler to explain. A product has a price and a stock level, the order form maps naturally to delivery details, and I can still trace every calculation by hand. I kept my Assignment 2 idea and layered the Assignment 3 features on top of it, rather than starting a separate project.
- **Effect:** the extra business rule changed with it, from an Adventure seat limit to a limit of 4 Collectibles units per order, to keep limited-stock items fair.