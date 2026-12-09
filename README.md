# Avatar Merch Store - Interactive Order and Budget Planner

## How the technologies work together
HTML defines the structure (headings, tables, forms), CSS in `style.css` controls the appearance, and JavaScript adds behaviour. JavaScript reaches the page through the DOM: it finds elements with `getElementById()` and `querySelector()`, reads inputs with `.value`, writes results with `.textContent`, and changes appearance with `.classList` and `.style.color`. Events such as `click`, `input`, `change` and `submit` run functions when the user acts. User text is never inserted with `innerHTML`.

## Where JavaScript appears
- **Inline:** the welcome button on `index.html` uses `onclick` with `alert()`.
- **Embedded:** the summary script at the bottom of `index.html` calculates the number of products and the lowest and highest price.
- **External:** `planner.js` and `registration.js`. `data.js` loads before the code that uses it. `loop-practice.js` is a separate console test.

Scripts are loaded at the end of the body, after the HTML elements they use, so `getElementById()` always finds its target. The planner and form keep separate state, which matches the scope note in the brief.

## Data structure and key functions
`data.js` holds `products`, an array of nine objects with `id`, `name`, `category`, `price`, `capacity` (stock) and `description`. The plan is another array of objects, `{ id, quantity }`. Important functions: `filterProducts()`, `addToPlan()`, `validateQuantity()`, `calculateQuote()`, `checkBudget()`, `renderCatalogue()` and `renderPlan()`.

## Parameters, return values and local scope
`getMaxQuantity(product)` receives a product object as a parameter and returns `Math.min(product.capacity, QUANTITY_CAP)`. Its variables exist only inside the function, so nothing leaks into the global scope. `calculateQuote(items)` returns an object with the subtotal, discount, handling fee and total, which the page then displays.

## Numeric conversion
Input values are always strings. `Number(qty.value)` converts them before any arithmetic, otherwise `"2" + "3"` would join text instead of adding. `Number.isInteger()` rejects decimals and `Number.isNaN()` rejects text. For the budget, blank text is checked separately from a real `0`, so zero stays valid. If `calculateQuote()` receives an invalid entry it uses `throw`, and `try...catch` shows a friendly message.

## Business rules
With R = 7: 12% discount for three or more distinct products, PKR 240 handling fee per non-empty order, and a quantity limit of the smaller of stock and 9. **Additional rule:** an order may contain at most 4 Collectibles units. This keeps limited-stock items fair across customers, and `validateQuantity()` enforces it whenever an item is added or changed.

## Filtering and the plan
Search and category filtering call `filterProducts()`, which trims spaces and lowercases the text before comparing. Filtering only redraws the catalogue, so the selected plan stays intact.

## Limitation
The order lives only in memory, so refreshing the planner clears it and it is not passed to the request form.

## Assistance Declaration
AI assistance (Claude) was used to convert the Assignment 2 site into this application and to draft the code and documents. I must review and test everything, understand each function, and edit this declaration to describe my own checking before submission.
