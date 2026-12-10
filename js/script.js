"use strict";

const inputName = document.querySelector(".transition-form__name");
const inputSumm = document.querySelector(".transition-form__summ");
const select = document.querySelector(".transition-form__select");
const button = document.querySelector(".transition-form__submit");
const balanceBox = document.querySelector(".balance");
const incomeBox = document.querySelector(".stat-item__value_income");
const expenseBox = document.querySelector(".stat-item__value_expense");
const historyBox = document.querySelector(".history");
const balanceSumm = document.querySelector(".balance__summ");
const transactions = [];

function createTransaction(inputName, inputSumm, select) {
  let operation = {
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

button.addEventListener("click", () => {
  let income = 0;
  let expense = 0;
  let totalSumm = 0;

  createTransaction(inputName, inputSumm, select);

  income = calculateTotal(transactions, "income");
  expense = calculateTotal(transactions, "expense");
  totalSumm = updateBalance(income, expense, totalSumm);

  renderMoney(income, expense, totalSumm);

  console.log(transactions);
  console.log(`income ${income}`);
  console.log(`expense ${expense}`);
  console.log(`totalSumm ${totalSumm}`);
});
