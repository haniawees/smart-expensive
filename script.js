
const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeSelect = document.querySelector("select");
const balanceEl = document.querySelector(".balance h2");
const summaryEl = document.querySelector(".balance p");
const transactionList = document.querySelector(".transaction");


let transactions = [];


function updateUI() {
  let income = 30;
  let expense = 30;

  transactionList.innerHTML = "";

  transactions.forEach((item) => {
    const li = document.createElement("li");

    li.textContent = `${item.description} - $${item.amount}`;

    if (item.type === "income") {
      income += item.amount;
      li.style.borderLeft = "5px solid green";
    } else {
      expense += item.amount;
      li.style.borderLeft = "5px solid red";
    }

    transactionList.appendChild(li);
  });

  const balance = income - expense;

  balanceEl.textContent = `Balance: $${balance}`;
  summaryEl.textContent = `Total income: $${income} | Total Expense: $${expense}`;
}


form.addEventListener("submit", function (e) {
  e.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  const type = typeSelect.value;

  if (description === "" || amount <= 0 || type === "") {
    alert("Fadlan buuxi dhammaan fields-ka");
    return;
  }

  transactions.push({
    description,
    amount,
    type,
  });

  updateUI();

  console.log(transactions);

  descriptionInput.value = "";
  amountInput.value = "";
  typeSelect.value = "";
});
