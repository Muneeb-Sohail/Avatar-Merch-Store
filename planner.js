// planner.js - catalogue, plan, quotation and budget (needs data.js loaded first)
const plan = []; // selected items: { id, quantity }
let budgetTouched = false; // true once the user has typed in the budget box
let currentFilter = { text: "", category: "all" };

const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const catalogueBody = document.getElementById("catalogue-body");
const planBody = document.getElementById("plan-body");
const planMessage = document.getElementById("plan-message");

// ---------- helper functions ----------
function formatMoney(amount) {
  return amount.toFixed(2);
} // display only

function getMaxQuantity(product) {
  return Math.min(product.capacity, QUANTITY_CAP);
}

function getProduct(id) {
  return products.find(function (t) {
    return t.id === id;
  });
}

function filterProducts(list, text, category) {
  const query = text.trim().toLowerCase();
  const result = [];
  for (let i = 0; i < list.length; i++) {
    const matchesText = list[i].name.toLowerCase().includes(query);
    const matchesCategory = category === "all" || list[i].category === category;
    if (matchesText && matchesCategory) {
      result.push(list[i]);
    }
  }
  return result;
}

// while loop: look for an existing id in the plan (-1 if absent)
function findPlanIndex(id) {
  let i = 0;
  while (i < plan.length && plan[i].id !== id) {
    i++;
  }
  return i < plan.length ? i : -1;
}

function countCollectibleUnits(excludeId) {
  let units = 0;
  for (const entry of plan) {
    if (
      entry.id !== excludeId &&
      getProduct(entry.id).category === "Collectibles"
    ) {
      units += entry.quantity;
    }
  }
  return units;
}

// Validates a wanted quantity for one product; returns an error text or "" when fine
function validateQuantity(product, quantity) {
  const max = getMaxQuantity(product);
  if (!Number.isInteger(quantity) || quantity < 1) {
    return "Enter a whole quantity of at least 1.";
  }
  if (quantity > max) {
    return "Maximum for " + product.name + " is " + max + ".";
  }
  if (
    product.category === "Collectibles" &&
    countCollectibleUnits(product.id) + quantity > MAX_COLLECTIBLE_UNITS
  ) {
    return (
      "Collectibles are limited to " +
      MAX_COLLECTIBLE_UNITS +
      " units per order (limited stock)."
    );
  }
  return "";
}

// Adds a product, or updates the quantity if it is already in the plan (no duplicates)
function addToPlan(id, quantity) {
  const product = getProduct(id);
  const index = findPlanIndex(id);
  const newQty = index === -1 ? quantity : plan[index].quantity + quantity;
  const problem = validateQuantity(product, newQty);
  if (problem !== "") {
    return { ok: false, message: problem };
  }
  if (index === -1) {
    plan.push({ id: id, quantity: newQty });
  } else {
    plan[index].quantity = newQty;
  }
  console.log("Plan updated:", id, "x", newQty);
  return {
    ok: true,
    message: product.name + " is now x" + newQty + " in your order.",
  };
}

function setQuantity(id, quantity) {
  const problem = validateQuantity(getProduct(id), quantity);
  if (problem !== "") {
    return { ok: false, message: problem };
  }
  plan[findPlanIndex(id)].quantity = quantity;
  return { ok: true, message: "Quantity updated." };
}

function removeFromPlan(id) {
  const index = findPlanIndex(id);
  if (index !== -1) {
    plan.splice(index, 1);
  }
}

// Quotation: subtotal -> discount -> handling fee -> final total (all numeric)
function calculateQuote(items) {
  let subtotal = 0;
  for (const entry of items) {
    const product = getProduct(entry.id);
    if (!product || !Number.isInteger(entry.quantity) || entry.quantity < 1) {
      throw new Error("Invalid plan entry: " + entry.id);
    }
    subtotal += product.price * entry.quantity;
  }
  const distinct = items.length;
  const discountApplies = distinct >= MIN_ITEMS_FOR_DISCOUNT;
  const discount = discountApplies
    ? Math.round(subtotal * DISCOUNT_PERCENT) / 100
    : 0;
  const service = distinct > 0 ? SERVICE_CHARGE : 0;
  return {
    distinct: distinct,
    subtotal: subtotal,
    discount: discount,
    service: service,
    total: subtotal - discount + service,
    discountApplies: discountApplies,
  };
}

// Budget check; blank, negative or non-numeric is invalid, 0 is valid
function checkBudget(rawText, total) {
  const text = rawText.trim();
  if (text === "") {
    return { status: "invalid", message: "Please enter a budget." };
  }
  const budget = Number(text);
  if (Number.isNaN(budget)) {
    return { status: "invalid", message: "Budget must be a number." };
  }
  if (budget < 0) {
    return { status: "invalid", message: "Budget cannot be negative." };
  }
  const diff = Math.round((budget - total) * 100) / 100;
  if (diff > 0) {
    return {
      status: "within",
      message: "Within budget. Remaining: PKR " + formatMoney(diff),
    };
  } else if (diff === 0) {
    return { status: "exact", message: "Exactly on budget." };
  } else {
    return {
      status: "over",
      message: "Over budget by PKR " + formatMoney(-diff),
    };
  }
}

// ---------- DOM output ----------
function showMessage(el, text, type) {
  el.textContent = text;
  el.className = "msg" + (type ? " " + type : "");
}

function renderCatalogue() {
  const list = filterProducts(
    products,
    currentFilter.text,
    currentFilter.category,
  );
  catalogueBody.textContent = "";
  for (const product of list) {
    const row = document.createElement("tr");
    const cells = [
      product.name + " - " + product.description,
      product.category,
      formatMoney(product.price),
      product.capacity,
      getMaxQuantity(product),
    ];
    for (const value of cells) {
      const td = document.createElement("td");
      td.textContent = value;
      row.appendChild(td);
    }
    const qtyCell = document.createElement("td");
    const qty = document.createElement("input");
    qty.type = "number";
    qty.min = "1";
    qty.value = "1";
    qty.setAttribute("aria-label", "Quantity for " + product.name);
    qtyCell.appendChild(qty);
    const btnCell = document.createElement("td");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn small";
    btn.textContent = "Add";
    btn.addEventListener("click", function () {
      const result = addToPlan(product.id, Number(qty.value));
      showMessage(planMessage, result.message, result.ok ? "success" : "error");
      renderPlan();
    });
    btnCell.appendChild(btn);
    row.appendChild(qtyCell);
    row.appendChild(btnCell);
    catalogueBody.appendChild(row);
  }
  const none = document.getElementById("no-results");
  if (list.length === 0) {
    showMessage(
      none,
      "No products match your search. Try a different word or press Show full list.",
      "info",
    );
  } else {
    showMessage(none, "", "");
  }
}

function renderPlan() {
  planBody.textContent = "";
  for (const entry of plan) {
    const product = getProduct(entry.id);
    const row = document.createElement("tr");
    const name = document.createElement("td");
    name.textContent = product.name;
    const qtyCell = document.createElement("td");
    const stepper = document.createElement("div");
    stepper.className = "stepper";
    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "-";
    minus.className = "step-btn";
    minus.setAttribute("aria-label", "Decrease quantity of " + product.name);
    minus.disabled = entry.quantity <= 1;
    const qty = document.createElement("input");
    qty.type = "number";
    qty.min = "1";
    qty.value = entry.quantity;
    qty.setAttribute("aria-label", "Plan quantity for " + product.name);
    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.className = "step-btn";
    plus.setAttribute("aria-label", "Increase quantity of " + product.name);
    function applyQuantity(newQty) {
      const result = setQuantity(entry.id, newQty);
      showMessage(planMessage, result.message, result.ok ? "success" : "error");
      renderPlan();
    }
    minus.addEventListener("click", function () {
      applyQuantity(entry.quantity - 1);
    });
    plus.addEventListener("click", function () {
      applyQuantity(entry.quantity + 1);
    });
    qty.addEventListener("change", function () {
      applyQuantity(Number(qty.value));
    });
    stepper.appendChild(minus);
    stepper.appendChild(qty);
    stepper.appendChild(plus);
    qtyCell.appendChild(stepper);
    const price = document.createElement("td");
    price.textContent = formatMoney(product.price);
    const cost = document.createElement("td");
    cost.textContent = formatMoney(product.price * entry.quantity);
    const btnCell = document.createElement("td");
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "btn small danger";
    remove.textContent = "Remove";
    remove.addEventListener("click", function () {
      removeFromPlan(entry.id);
      renderPlan();
    });
    btnCell.appendChild(remove);
    [name, qtyCell, price, cost, btnCell].forEach(function (td) {
      row.appendChild(td);
    });
    planBody.appendChild(row);
  }
  document.getElementById("empty-plan").hidden = plan.length > 0;
  document.getElementById("plan-table").hidden = plan.length === 0;
  updateQuote();
}

function updateQuote() {
  const errorEl = document.getElementById("quote-error");
  let quote;
  try {
    quote = calculateQuote(plan);
    showMessage(errorEl, "", "error");
  } catch (err) {
    showMessage(
      errorEl,
      "Could not calculate the quotation: " + err.message,
      "error",
    );
    quote = {
      distinct: 0,
      subtotal: 0,
      discount: 0,
      service: 0,
      total: 0,
      discountApplies: false,
    };
  }
  document.getElementById("q-items").textContent = quote.distinct;
  document.getElementById("q-subtotal").textContent = formatMoney(
    quote.subtotal,
  );
  document.getElementById("q-discount").textContent = formatMoney(
    quote.discount,
  );
  document.getElementById("q-service").textContent = formatMoney(quote.service);
  document.getElementById("q-total").textContent = formatMoney(quote.total);
  document.getElementById("q-discount-label").textContent =
    "Discount" +
    (quote.discountApplies ? " (" + DISCOUNT_PERCENT + "%)" : "") +
    " (PKR)";
  document.getElementById("rules-note").textContent =
    DISCOUNT_PERCENT +
    "% discount with " +
    MIN_ITEMS_FOR_DISCOUNT +
    "+ distinct products; handling fee PKR " +
    SERVICE_CHARGE +
    " per order; max " +
    MAX_COLLECTIBLE_UNITS +
    " Collectibles units per order.";
  updateBudget(quote.total);
}

function updateBudget(total) {
  const out = document.getElementById("budget-result");
  const totalEl = document.getElementById("q-total");
  const raw = document.getElementById("budget").value;
  if (raw.trim() === "" && !budgetTouched) {
    showMessage(out, "", "");
    totalEl.style.color = "";
    return;
  }
  const result = checkBudget(raw, total);
  showMessage(out, result.message, "status-" + result.status);
  totalEl.style.color = result.status === "over" ? "#ffad78" : ""; // direct style change
}

// ---------- events ----------
function onFilterChange() {
  currentFilter = { text: searchInput.value, category: categorySelect.value };
  renderCatalogue(); // the plan is not touched, so it stays intact
}

function setupCategories() {
  const seen = [];
  for (const t of products) {
    if (!seen.includes(t.category)) {
      seen.push(t.category);
      const option = document.createElement("option");
      option.value = t.category;
      option.textContent = t.category;
      categorySelect.appendChild(option);
    }
  }
}

searchInput.addEventListener("input", onFilterChange);
categorySelect.addEventListener("change", onFilterChange);
document.getElementById("reset-filters").addEventListener("click", function () {
  searchInput.value = "";
  categorySelect.value = "all";
  onFilterChange();
});
document.getElementById("budget").addEventListener("input", function () {
  budgetTouched = true;
  updateBudget(calculateQuote(plan).total);
});
document.getElementById("clear-plan").addEventListener("click", function () {
  if (plan.length === 0) {
    showMessage(planMessage, "The order is already empty.", "info");
    return;
  }
  if (confirm("Clear your whole order?")) {
    plan.length = 0;
    showMessage(planMessage, "Order cleared.", "info");
    renderPlan();
  } // Cancel: nothing changes
});

setupCategories();
renderCatalogue();
renderPlan();
