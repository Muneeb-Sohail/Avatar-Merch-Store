# Design Note: Avatar Merch Store

**Course:** Web Technologies, BSCS Semester 5 | **Assignment:** #3
**Idea:** I kept my Assignment 2 Avatar: The Last Airbender site and turned it into an online merch store with an order planner.

## 1. Page sketches

**Home (`index.html`)**
```
+--------------------------------------+
| Header: logo + "Avatar Merch Store"  |
| Nav: HOME | ORDER PLANNER | ORDER REQUEST |
+--------------------------------------+
| Hero image + short explanation       |
| [Show welcome message] [Open planner]|
| Summary: [9 products][lowest][highest]|
| Notice: JavaScript is required       |
| Four element cards                   |
+--------------------------------------+
```

**Order Planner (`planner.html`)**
```
+--------------------------------------+
| 1. Browse: [search] [category] [Show full list] |
| Catalogue table: product | category | price | stock | max | qty | [Add] |
| (message area: "no results" / errors)|
+--------------------------------------+
| 2. Your order: product | [-] qty [+] | price | cost | [Remove] |
|                                [Clear order] |
+--------------------------------------+
| 3. Quotation: items, subtotal, discount, handling fee, FINAL TOTAL |
+--------------------------------------+
| 4. Budget: [ input ]  -> status message |
+--------------------------------------+
```

**Order Request (`registration.html`)**
```
+--------------------------------------+
| Customer details: name, email, age, delivery date |
| Delivery preferences: city dropdown, 2 radios, 3 checkboxes, comments (0/200) |
| [Send Order Request] [Reset Form]    |
| Confirmation summary (hidden until valid) |
+--------------------------------------+
```

## 2. Record structure

Catalogue (array of objects in `data.js`):
```js
{ id: "M05", name: "Appa Plush Toy", category: "Collectibles",
  price: 3200, capacity: 10, description: "Extra-soft flying bison plush, 30 cm." }
```
Order entry (array of objects in `planner.js`): `{ id: "M05", quantity: 2 }`
The order stores only the id and quantity. Name and price are looked up from the catalogue, so there is one source of truth for each product's data.

## 3. Business rules (my roll-number digit R = 7)

| Rule | Formula | My value |
|---|---|---|
| Discount | 5 + R percent, only with 3+ distinct products | 12% |
| Handling fee | PKR 100 + 20 x R, once per non-empty order | PKR 240 |
| Maximum quantity | smaller of stock and 2 + R | min(stock, 9) |
| **Additional rule** | At most **4 Collectibles units** per order | 4 |

**Why the additional rule:** collectibles such as the figurine and plush are limited stock. Without a cap, one customer could take all of them. The rule changes behaviour: adding or increasing a Collectibles item is rejected with a message if the order would pass 4 collectible units in total. It is checked inside `validateQuantity()`, so it applies to Add, `+` and typed quantities.

## 4. Pseudocode

**Add an item to the order**
```
function addToPlan(id, quantity):
    find the product with this id
    search the order for an existing entry with this id (while loop)
    if no entry exists: wantedQty = quantity
    else:               wantedQty = existing quantity + quantity
    problem = validateQuantity(product, wantedQty)
    if problem is not empty: return failure with the problem message
    if no entry exists: add { id, quantity: wantedQty } to the order
    else:               update the existing entry's quantity
    return success message

function validateQuantity(product, qty):
    if qty is not a whole number or qty < 1: return "enter a whole quantity"
    if qty > min(product.capacity, 2 + R):   return "maximum is ..."
    if product is Collectibles and (other collectible units + qty) > 4: return "limit reached"
    return ""   (no problem)
```

**Calculate the quotation**
```
function calculateQuote(order):
    subtotal = 0
    for each entry in order:
        if entry is invalid: throw an error
        subtotal = subtotal + price * quantity
    distinct = number of entries
    if distinct >= 3: discount = subtotal * (5 + R) / 100, rounded to 2 decimals
    else:             discount = 0
    if distinct > 0:  fee = 100 + 20 * R
    else:             fee = 0
    total = subtotal - discount + fee
    return { distinct, subtotal, discount, fee, total }
```
Empty order: subtotal 0, discount 0, fee 0, total 0.

## 5. Manual calculation (example)

Keychain Set x1 (900) + Poster Set x1 (1,200) + Tea Mug x1 (1,400):
subtotal 3,500 -> discount 12% = 420 -> fee 240 -> total 3,500 - 420 + 240 = **3,320.00**

## 6. DOM tree: quotation section of `planner.html`

```
section.intro-panel                 <- PARENT
 |- h2                              <- child, sibling 1
 |    |- "3. Quotation"             <- TEXT NODE
 |- p#quote-error.msg.error         <- child, sibling 2
 |- dl.quote-grid                   <- child
 |    |- dt  "Distinct items"
 |    |- dd#q-items
 |    |- dt  "Subtotal (PKR)"
 |    |- dd#q-subtotal
 |    |- ...
 |    |- dt.total "Final total (PKR)"
 |    |- dd#q-total.total
 |         |- "0.00"                <- text node updated with .textContent
 |- p
      |- small#rules-note
```
- **Parent:** `section.intro-panel`.
- **Children:** `h2`, `p#quote-error`, `dl.quote-grid`, `p`.
- **Two siblings:** `h2` and `p#quote-error`, which share the same parent.
- **Text node:** `"3. Quotation"` inside the `h2`.