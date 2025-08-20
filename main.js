class Expense {
    constructor(description, amount, category) {
        this.id = Date.now();  // Unique ID
        this.description = description;
        this.amount = parseFloat(amount); // Ensure it's a number
        this.category = category;
        this.date = new Date().toLocaleDateString();
    }
}

// Global state
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// DOM references
const form = document.getElementById("expense-form");
const descInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const tableBody = document.querySelector("#expense-table tbody");
const totalDisplay = document.getElementById("total-expense");

// Render function
function expensesfun() {
    tableBody.innerHTML = "";

    expenses.forEach((expense) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${expense.description}</td> 
            <td>${expense.amount.toFixed(2)}</td> 
            <td>${expense.category}</td> 
            <td>${expense.date}</td> 
            <td><button onClick="deleteExpense(${expense.id})">Delete</button></td> 
        `;
        tableBody.appendChild(row);
    });

    updateTotal();
}

function updateTotal() {
    const total = expenses.reduce((sum, item) => sum + item.amount, 0);
    totalDisplay.textContent = total.toFixed(2);
}

// Form submission
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const desc = descInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const category = categoryInput.value;

    if (desc && amount && category) {
        const newExpense = new Expense(desc, amount, category);
        expenses.push(newExpense);
        localStorage.setItem("expenses", JSON.stringify(expenses));

        expensesfun();
        form.reset();  // Correctly calling reset
    } else {
        alert("Please check if you have filled all fields.");
    }
});

// Delete function
function deleteExpense(id) {
    expenses = expenses.filter((item) => item.id !== id);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    expensesfun();  // Fixed name
}

// Initial render
expensesfun();
