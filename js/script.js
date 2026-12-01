"use strict";

const inputName = document.querySelector(".transition-form__name");
const inputSumm = document.querySelector(".transition-form__summ");
const select = document.querySelector(".transition-form__select");
const button = document.querySelector(".transition-form__submit");
const balanceBox = document.querySelector(".balance");
const historyBox = document.querySelector(".history");
const balanceSumm = document.querySelector('.balance__summ')
const transactionsArr = [];
let totalSumm = 0;

function renderSumm(totalSumm, balanceSumm, transaction) {
  let amount = Number(inputSumm.value);
  totalSumm = 0; 

  if(transaction.transactionType == 'income'){
    totalSumm += amount
    balanceSumm.textContent = totalSumm + 'p'
  }else {
      totalSumm -= amount
    balanceSumm.textContent = totalSumm + 'p'
  }

}
