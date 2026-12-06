// Select the elements
const billInput = document.querySelector("#bill");
const peopleInput = document.querySelector("#people");
const customTipInput = document.querySelector("#custom-tip");
const tipButtons = document.querySelector(".tip-btn");
const tipAmountEl = document.querySelector("#tip-amount");
const totalAmountEl = document.querySelector("#total-amount");
const perPersonEl = document.querySelector("#per-person");
const resetBtn = document.querySelector("#reset");

let tipPercent = 0;

const readInputs = () => {
    const bill = Number(billInput.value);
    const people = Number(peopleInput.value);
    console.log("bill:", bill, "tip:", tipPercent, "people:", people);
}

billInput.addEventListener("input", readInputs);
peopleInput.addEventListener("input", readInputs);