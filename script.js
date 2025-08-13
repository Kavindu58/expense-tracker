const descInput = document.getElementById("desc");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const addBtn = document.getElementById("addBtn");
const expenseList = document.getElementById("expenseList");
const totalDisplay = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let chart;

function renderExpenses() {
  expenseList.innerHTML = "";
  let total = 0;
  let categoryData = {};

  expenses.forEach((expense, index) => {
    total += expense.amount;
    categoryData[expense.category] = (categoryData[expense.category] || 0) + expense.amount;

    const li = document.createElement("li");
    li.innerHTML = `${expense.desc} - Rs.${expense.amount} <span>(${expense.category})</span>
      <button class="deleteBtn" onclick="deleteExpense(${index})">X</button>`;
    expenseList.appendChild(li);
  });

  totalDisplay.innerText = total;
  localStorage.setItem("expenses", JSON.stringify(expenses));

  renderChart(categoryData);
}

function addExpense() {
  const desc = descInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;

  if (desc && amount && amount > 0) {
    expenses.push({ desc, amount, category });
    descInput.value = "";
    amountInput.value = "";
    renderExpenses();
  } else {
    alert("Please enter valid details!");
  }
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  renderExpenses();
}

function renderChart(categoryData) {
  const ctx = document.getElementById("expenseChart").getContext("2d");
  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: Object.keys(categoryData),
      datasets: [{
        data: Object.values(categoryData),
        backgroundColor: ["#fbff00ff", "#ff0000ff", "#15ff00ff", "#cc00ffff", "#000000ff"]
      }]
    }
  });
}

addBtn.addEventListener("click", addExpense);
renderExpenses();
