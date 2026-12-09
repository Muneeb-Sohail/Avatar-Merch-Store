# TESTING.md

Roll-number digit used: **R = 7** (set in `data.js`). Discount 12%, handling fee PKR 240, quantity limit = min(stock, 9), extra rule: max 4 Collectibles units per order.

## Test cases
Run in headless Chromium with an automated script (Playwright). Repeat them by hand in your own browser before submitting.

| # | Input/action | Expected result | Actual result | Pass/Fail |
|---|---|---|---|---|
| 1 | Empty plan: Open planner | All money 0.00 | sub 0.00, disc 0.00, svc 0.00, total 0.00 | Pass |
| 2 | Add existing item again: Add Keychain x1 then x2 | One row, qty 3 | rows 1, qty 3 | Pass |
| 3 | Quantity at max: Keychain (stock 40, max 9): add up to 9 | Accepted, qty 9 | 9 | Pass |
| 4 | Quantity above max: Add 1 more (would be 10) | Rejected with message, qty stays 9 | Maximum for Elements Keychain Set is 9. / qty 9 | Pass |
| 5 | Discount with 2 items: Keychain x1 + Poster Set x1 (900+1200) | No discount; total 2100+240=2340.00 | disc 0.00, total 2340.00 | Pass |
| 6 | Discount with 3 items: Add Jasmine Dragon (18000): subtotal 54000 | 12% = 420.00; total 3500-420+240=3320.00 | ('3500.00', '420.00', '3320.00') | Pass |
| 7 | Remove item, discount gone: Remove Jasmine Dragon | Discount 0.00, total 2340.00 | disc 0.00, total 2340.00 | Pass |
| 8 | Search mixed case + spaces: Type '  WaTeR ' | Only Water Tribe Scarf | 1 row(s): Water Tribe Scarf - Blue knitted | Pass |
| 9 | Plan kept while filtering: Filter active | Plan still has 3 rows | 3 | Pass |
| 10 | Search with no matches: Type 'zzz' | Helpful message, 0 rows | 0 rows; No products match your search. Try a dif | Pass |
| 11 | Restore full list: Press Show full list | All 9 products | 9 | Pass |
| 12 | Budget equals total: Budget 3320 | Exactly on budget | Exactly on budget. | Pass |
| 13 | Within / over budget: 4000 then 3000 | Remaining 680.00 / over by 320.00 | Within budget. Remaining: PKR 680.00 / Over budget by PKR 320.00 | Pass |
| 14 | Blank, zero, negative, text budget: '' , 0, -5, abc | Blank/neg/text invalid; 0 valid (over by total) | '' -> msg status-invalid : Please enter a budget.; '0' -> msg status-over : Over budget by PKR 3320.00; '-5' -> msg status-invalid : Budget cannot be negative.; 'abc' -> msg status-invalid : Budget must be a number. | Pass |
| 15 | Clear plan - Cancel: Press Clear, choose Cancel | Plan unchanged | 3 -> 3 rows | Pass |
| 16 | Clear plan - OK: Press Clear, choose OK | Plan empty, totals 0.00 | rows 0, total 0.00 | Pass |
| 17 | Collectibles rule (extra): Figurine x4, then Plush x1 | Second add rejected (limit 4) | Collectibles are limited to 4 units per order (limited stock). | Pass |
| 18 | Narrow screen (375px): Resize to 375px | No page-level sideways scroll | scrollWidth 375 | Pass |
| 19 | Invalid form submission: Spaces name, bad email, age 70, past date, no dropdown/checkbox, 210-char comment | Seven errors, no summary | 7 errors; summary hidden=True | Pass |
| 20 | Live counter: Typed 210 chars | "210 / 200" | 210 / 200 | Pass |
| 21 | Valid submission: Valid dummy data, age 16 (boundary) | Summary shown, no errors | summary visible=True, items 8 | Pass |
| 22 | Reset after valid submit: Press Reset | Summary hidden, errors empty, counter 0 / 200 | hidden=True, counter 0 / 200 | Pass |
| 23 | Home summary from data.js: Open index.html | 9 products, 900.00, 5200.00 | ('9', '900.00', '5200.00') | Pass |
| 24 | Welcome alert: Click Show welcome message | alert appears | Welcome to the Avatar Merch St | Pass |
| 25 | Console errors: All four pages loaded | No errors | None | Pass |

## Manual calculations vs program
**Quotation 1:** Elements Keychain Set x1 (900) + Four Nations Poster Set x1 (1,200) + Jasmine Dragon Tea Mug x1 (1,400)
Subtotal 3,500.00; discount 12% = 420.00; handling fee 240.00; total = 3,500 - 420 + 240 = **3,320.00**. Program: 3320.00 (matches).

**Quotation 2:** Aang Airbender Hoodie x2 (9,000) + Water Tribe Scarf x3 (5,400) + Earth Kingdom Cap x1 (1,500)
Subtotal 15,900.00; discount 12% = 1,908.00; handling fee 240.00; total = 15,900 - 1,908 + 240 = **14,232.00**. Program (checked with node): 14232 (matches).


