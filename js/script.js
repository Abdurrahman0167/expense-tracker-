"use strict";

const inputName = document.querySelector(".transition-form__name");
const inputSumm = document.querySelector(".transition-form__summ");
const select = document.querySelector(".transition-form__select");
const button = document.querySelector(".transition-form__submit");
const balanceBox = document.querySelector(".balance");
const historyBox = document.querySelector(".history");
const balanceSumm = document.querySelector(".balance__summ");
const transactions = [];
let totalSumm = 0;
let income = 0;
let expense = 0;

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

button.addEventListener("click", () => {
  createTransaction(inputName, inputSumm, select);

  console.log(transactions);
});
