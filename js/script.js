"use strict";

const inputName = document.querySelector(".transition-form__name");
const inputSumm = document.querySelector(".transition-form__summ");
const select = document.querySelector(".transition-form__select");
const button = document.querySelector(".transition-form__submit");
const incomeBox = document.querySelector(".stat-item__value_income");
const expenseBox = document.querySelector(".stat-item__value_expense");
const historyBox = document.querySelector(".history");
const balanceSumm = document.querySelector(".balance__summ");
const transactions = [];
let test = "hello";

function createTransaction(inputName, inputSumm, select) {
  let operation = {
    id: Date.now(),
    name: inputName.value,
    summ: inputSumm.value,
    type: select.value,
  };

  if (inputName.value == "" || inputSumm.value == "") {
    alert("заполните форму");
    return;
  }
  transactions.push(operation);

  inputName.value = "";
  inputSumm.value = "";
}

function calculateTotal(transactions, type) {
  return transactions.reduce((acc, item) => {
    if (item.type === type) {
      return acc + Number(item.summ);
    }
    return acc;
  }, 0);
}

function updateBalance(income, expense) {
  let result = income - expense;
  return result;
}

function renderMoney(income, expense, totalSumm) {
  balanceSumm.innerHTML = totalSumm;
  incomeBox.innerHTML = income;
  expenseBox.innerHTML = expense;
}

function renderHistory(historyBox, transactions) {
  historyBox.innerHTML = "";

  transactions.forEach((item) => {
    let historyItem = document.createElement("div");

    let historyName = document.createElement("p");
    let historySumm = document.createElement("p");
    let historyType = document.createElement("p");
    let deliteHistory = document.createElement("button");
    let buttonText = document.createElement("p");

    historyName.textContent = item.name;
    historySumm.textContent = item.summ;
    buttonText.textContent = "-";

    deliteHistory.classList.add("transition-form__submit");
    historyItem.classList.add("history-item");
    buttonText.classList.add("sumbmit-text");

    deliteHistory.dataset.id = item.id;

    deliteHistory.append(buttonText);

    if (item.type == "income") {
      historyType.textContent = "получено";
      historyItem.classList.add("green");
    } else {
      historyType.textContent = "потрачено";
      historyItem.classList.add("red");
    }

    historyItem.append(historyName, historySumm, historyType, deliteHistory);
    historyBox.append(historyItem);
  });
}

// function deleteHistory(){

// }

button.addEventListener("click", () => {
  let income = 0;
  let expense = 0;
  let totalSumm = 0;

  createTransaction(inputName, inputSumm, select);

  income = calculateTotal(transactions, "income");
  expense = calculateTotal(transactions, "expense");
  totalSumm = updateBalance(income, expense, totalSumm);

  renderMoney(income, expense, totalSumm);
  renderHistory(historyBox, transactions);

  console.log(transactions);
  console.log(`income ${income}`);
  console.log(`expense ${expense}`);
  console.log(`totalSumm ${totalSumm}`);
});
