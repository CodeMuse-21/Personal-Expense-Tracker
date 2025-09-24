$(document).ready(function () {

    // Load expenses from localStorage or initialize empty array
    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

    // Function to save expenses to localStorage
    function saveExpenses() {
        localStorage.setItem("expenses", JSON.stringify(expenses));
    }

    // Function to render expenses
    function renderExpenses(filter = "") {
        const list = $("#expense-list");
        list.empty();
        let total = 0;

        expenses.forEach((exp, index) => {
            if (exp.name.toLowerCase().includes(filter.toLowerCase())) {
                total += parseFloat(exp.amount);
                list.append(`
                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        <div>
                            <strong>${exp.name}</strong><br>
                            ₹${exp.amount} on ${exp.date}
                        </div>
                        <button class="btn btn-danger btn-sm delete-expense" data-index="${index}">Delete</button>
                    </li>
                `);
            }
        });

        $("#total-amount").text(total);
    }

    // Add new expense
    $("#add-expense").click(function () {
        const name = $("#expense-name").val();
        const amount = $("#expense-amount").val();
        const date = $("#expense-date").val();

        if (name && amount && date) {
            expenses.push({ name, amount, date });
            saveExpenses();
            renderExpenses();
            $("#expense-name").val("");
            $("#expense-amount").val("");
            $("#expense-date").val("");
        }
    });

    // Delete expense
    $(document).on("click", ".delete-expense", function () {
        const index = $(this).data("index");
        expenses.splice(index, 1);
        saveExpenses();
        renderExpenses($("#filter-name").val());
    });

    // Filter expenses
    $("#filter-name").on("input", function () {
        renderExpenses($(this).val());
    });

    // Initial render
    renderExpenses();
});
