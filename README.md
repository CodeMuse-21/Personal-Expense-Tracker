# Personal Expense Tracker

A simple, browser-based personal expense tracking application built with **HTML**, **CSS (Bootstrap 5)**, **JavaScript (jQuery)**, and **localStorage** for data persistence.

## Features

- **Add Expenses** – Record an expense with a name, amount, and date.
- **View All Expenses** – Displays a styled list of all recorded expenses.
- **Delete Expenses** – Remove any expense with a single click.
- **Filter by Name** – Real-time filtering of expenses as you type.
- **Total Calculation** – Automatically updates the total amount displayed.
- **Persistent Storage** – All data is saved to the browser's `localStorage`, so expenses persist across page reloads.

## Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure and layout |
| CSS3 + Bootstrap 5.3 | Responsive styling and components |
| jQuery 3.7 | DOM manipulation and event handling |
| localStorage | Client-side data persistence |

## Getting Started

1. Clone or download this repository.
2. Open `index.html` in any modern web browser.
3. Start tracking your expenses!

No build tools, bundlers, or server-side setup is required — it's a fully client-side application.

## How to Use

1. **Add an Expense** – Fill in the **Expense Name**, **Amount**, and **Date** fields, then click **Add Expense**.
2. **View Expenses** – All added expenses appear in the list below the input form.
3. **Filter Expenses** – Type in the **Filter by name** field to dynamically filter the list.
4. **Delete an Expense** – Click the red **Delete** button next to any expense to remove it.
5. **Total** – The total sum of all visible (filtered) expenses is shown in the summary box.

## File Structure

```
Personal-Expense-Tracker/
├── index.html      # Main HTML page
├── style.css       # Custom styles
├── script.js       # Application logic
└── README.md       # Project documentation
```

## Project Status

This is a ready-to-use, fully functional personal expense tracker. It can be extended with additional features such as:

- Edit existing expenses
- Categorization / tags
- Monthly or yearly summaries
- Export to CSV / JSON
- Sorting by date or amount

---

*Built with ❤️ using vanilla front-end technologies.*

