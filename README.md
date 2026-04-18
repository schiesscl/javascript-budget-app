# JavaScript Budget App

A dynamic budget management application built with **JavaScript (ES6+)**, **Bootstrap 5**, and **jQuery 4**. Track your income and expenses in real time with a clean, animated interface.

---

## Features

- **Add Income & Expenses** — Quickly log financial records through an intuitive form with dynamically updating categories.
- **Live Budget Calculation** — The header instantly reflects your total income, total expenses, available budget, and expense-to-income percentage.
- **Inline Editing** — Edit existing descriptions and values directly within the list using inline forms and keyboard shortcuts.
- **Delete Records** — Remove any entry with a single click; all totals recalculate automatically.
- **Custom Form Validation** — Empty fields are highlighted with a red border and a sliding error message appears below the form.
- **Date Tracking** — Automatically track and display the creation date of each financial record.
- **Category Filters** — Assign categories to entries and filter lists using responsive dropdowns.
- **Data Persistence** — All records, edits, and deletions are saved locally via `localStorage` and survive page reloads.
- **Responsive UI & Animations** — Fully responsive Bootstrap grid with a mobile-friendly layout, staggered fade-in entrance animations, moving gradient header, and smooth hover effects.
- **Currency & Percentage Formatting** — All values are displayed in USD format and percentages with two decimal places.

---

## Tech Stack

| Technology | Version | Purpose                                                  |
| ---------- | ------- | -------------------------------------------------------- |
| HTML5      | —      | Semantic page structure                                  |
| CSS3       | —      | Custom animations, gradients, and layout details         |
| Bootstrap  | 5.3.8   | Utility classes for spacing, positioning, and typography |
| jQuery     | 4.0.0   | DOM manipulation and event binding                       |
| Ionicons   | 7.1.0   | SVG icon library for action buttons                      |
| JavaScript | ES6+    | OOP classes, template literals, and application logic    |

---

## Project Structure

```
javascript-budget/
├── css/
│   ├── styles.css          # Custom styles, animations, and layout rules
│   └── background.png      # Header background pattern texture
├── js/
│   ├── Data.js             # Base class with description and value properties
│   ├── Income.js           # Income subclass with auto-incrementing ID
│   ├── Expense.js          # Expense subclass with auto-incrementing ID
│   └── app.js              # Main application logic (rendering, events, validation)
├── index.html              # Entry point with Bootstrap layout and CDN links
└── README.md               # Project documentation
```

---

## Architecture

The application follows an **Object-Oriented Programming** approach with ES6 classes:

```
Data (Base Class)
├── Income  (extends Data)
└── Expense (extends Data)
```

- **`Data`** — Parent class that encapsulates `description` and `value` with getters and setters.
- **`Income`** — Child class that adds a unique auto-incrementing `id` via a static counter.
- **`Expense`** — Child class that mirrors `Income` with its own independent static counter.

All DOM interaction is handled in **`app.js`** using jQuery selectors (`$('#id')`) and methods (`.html()`, `.val()`, `.addClass()`, `.slideDown()`).

---

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Edge, Firefox, Safari).
- No build tools or package managers required — everything runs via CDN.

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/your-username/javascript-budget-app.git
   ```
2. **Open the project:**

   ```bash
   cd javascript-budget-app
   ```
3. **Launch the app:**

   - Open `index.html` directly in your browser, or
   - Use a local server like [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) for VS Code.

---

## How It Works

### Adding a Record

1. Select `+` (income) or `-` (expense) from the dropdown. This automatically updates the category options.
2. Select a relevant category.
3. Type a description and a numeric value.
4. Click the green checkmark button or press **Enter**.
5. The record appears in the corresponding list, displaying its category pill and creation date.

### Editing a Record

1. Hover over a record and click the **Edit** (pencil) button.
2. The row transforms into an editable inline form.
3. Update the text or value. Submit by clicking the teal checkmark or pressing **Enter**. Cancel with the red `x` or by pressing **Escape**.

### Filtering & Deleting

- **Filters**: Pick a category from the dropdown at the top of either list to only view matching records.
- **Delete**: Hover over a record to reveal the delete button, then click it to permanently remove the item.

### Validation & Persistence

- **Validation:** Empty form fields trigger a red border and a descending warning message.
- **Persistence:** All additions, edits, and deletions are immediately saved to `localStorage`. Valid data reloads automatically on future visits.

## Design Highlights

| Feature                        | Implementation                                                                                                         |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| **Animated Gradient**    | The header background continuously shifts between purple and red using a CSS `@keyframes` animation over 15 seconds. |
| **Staggered Entrance**   | The budget text, form, and list container fade in sequentially with 0.2s delays between each.                          |
| **Button Hover Effects** | Add and delete buttons invert their colors on hover with a smooth `0.3s` transition inside a circular boundary.      |
| **Zebra Striping**       | Even-numbered list items have an alternating gray background for readability.                                          |
| **Slide-to-Delete**      | On row hover, the value and percentage shift left to reveal the delete button.                                         |

---

## Key Functions Reference

| Function                       | File   | Description                                              |
| ------------------------------ | ------ | -------------------------------------------------------- |
| `loadApp()`                  | app.js | Initializes header, lists, and resets the form           |
| `totalIncome()`              | app.js | Sums all income values                                   |
| `totalExpense()`             | app.js | Sums all expense values                                  |
| `loadHeader()`               | app.js | Updates budget, income, expense, and percentage displays |
| `currencyFormat(value)`      | app.js | Formats a number as USD currency string                  |
| `percentageFormat(value)`    | app.js | Formats a decimal as a percentage string                 |
| `loadIncome()`               | app.js | Renders the income list from the array (with active filters)             |
| `loadExpense()`              | app.js | Renders the expense list from the array (with active filters)            |
| `createIncomeHTML(income)`   | app.js | Generates HTML template for a single income item (view mode)             |
| `createIncomeEditHTML(inc)`  | app.js | Generates HTML inline edit form for a specific income                    |
| `editIncome(id)`             | app.js | Replaces an income row with its editable form                            |
| `saveIncome(id)`             | app.js | Saves edits on an income instance, recalculates budget, and saves locally|
| `deleteIncome(id)`           | app.js | Removes an income by ID, refreshes UI, and saves to storage              |
| `createExpenseHTML(expense)` | app.js | Generates HTML template for a single expense item (view mode)            |
| `createExpenseEditHTML(exp)` | app.js | Generates HTML inline edit form for a specific expense                   |
| `editExpense(id)`            | app.js | Replaces an expense row with its editable form                           |
| `saveExpense(id)`            | app.js | Saves edits on an expense instance, recalculates budget, and saves locally|
| `deleteExpense(id)`          | app.js | Removes an expense by ID, refreshes UI, and saves to storage             |
| `addData()`                  | app.js | Validates form, creates record, clears inputs, and saves to storage      |
| `setupData()`                | app.js | Re-hydrates JSON data from `localStorage` into appropriate Class objects |
| `updateDataStorage()`        | app.js | Persists the current state of incomes and expenses to browser storage    |
| `updateCategoryOptions()`    | app.js | Populates the correct category select options based on transaction type    |

---

## Future Improvements

- [x] Responsive layout refinements & footer implementation
- [x] Inline editing of descriptions & values
- [x] Date Tracking
- [x] Category Filters
- [x] `localStorage` persistence

---

## License

This project is for educational purposes as part of a JavaScript/OOP learning course.
