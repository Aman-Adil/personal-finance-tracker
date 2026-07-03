const api = "http://localhost:3000/expenses";

const title = document.getElementById("title");
const amount = document.getElementById("amount");
const category = document.getElementById("category");
const date = document.getElementById("date");

const add = document.getElementById("add");
const list = document.getElementById("list");
const total = document.getElementById("total");

let editId = null;

// -------------------- Load Expenses --------------------

function loadExpenses() {

    fetch(api)
        .then(res => res.json())
        .then(expenses => {

            list.innerHTML = "";

            let sum = 0;

            expenses.forEach(expense => {

                sum += Number(expense.amount);

                const li = document.createElement("li");

                li.innerHTML = `
                    <div class="details">
                        <strong>${expense.title}</strong><br>
                        ₹${expense.amount} • ${expense.category}<br>
                        <small>${expense.date}</small>
                    </div>

                    <div class="actions">
                        <button class="edit">Edit</button>
                        <button class="delete">Delete</button>
                    </div>
                `;

                // Edit
                li.querySelector(".edit").addEventListener("click", () => {

                    title.value = expense.title;
                    amount.value = expense.amount;
                    category.value = expense.category;
                    date.value = expense.date;

                    editId = expense.id;
                    add.innerText = "Update Expense";

                });

                // Delete
                li.querySelector(".delete").addEventListener("click", () => {

                    fetch(`${api}/${expense.id}`, {
                        method: "DELETE"
                    })
                    .then(() => loadExpenses());

                });

                list.appendChild(li);

            });

            total.innerText = "₹" + sum;

        });

}

// -------------------- Add / Update --------------------

add.addEventListener("click", () => {

    const expense = {
        title: title.value,
        amount: Number(amount.value),
        category: category.value,
        date: date.value
    };

    if (
        expense.title === "" ||
        expense.amount <= 0 ||
        expense.date === ""
    ) {
        alert("Please fill all fields.");
        return;
    }

    if (editId === null) {

        fetch(api, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(expense)
        })
        .then(() => {
            clearForm();
            loadExpenses();
        });

    } else {

        fetch(`${api}/${editId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(expense)
        })
        .then(() => {

            editId = null;
            add.innerText = "Add Expense";

            clearForm();
            loadExpenses();

        });

    }

});

// -------------------- Clear Form --------------------

function clearForm() {

    title.value = "";
    amount.value = "";
    category.selectedIndex = 0;
    date.value = "";

}

// -------------------- Start --------------------

loadExpenses();