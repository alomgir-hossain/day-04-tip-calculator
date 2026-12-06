// Select the elements
const billInput = document.querySelector("#bill");
const peopleInput = document.querySelector("#people");
const customTipInput = document.querySelector("#custom-tip");
const tipButtons = document.querySelectorAll(".tip-btn");
const tipAmountEl = document.querySelector("#tip-amount");
const totalAmountEl = document.querySelector("#total-amount");
const perPersonEl = document.querySelector("#per-person");
const errorEl = document.querySelector("#error");
const resetBtn = document.querySelector("#reset");

[peopleInput].forEach((input) => {
    input.addEventListener("focus", () => {
        input.select();
    })
})

let tipPercent = 0;

const formatMoney = (amount) => {
    return `$${amount.toFixed(2)}`;
}

const validation = (bill, tip, people) => {
    if (Number.isNaN(bill) || bill < 0) {
        return "Bill cannot be negative.";
    }

    if (Number.isNaN(tip) || tip < 0 || tip > 100) {
        return "Tip must be between 0 and 100.";
    }

    if (!Number.isInteger(people) || people < 1) {
        return "People must be a whole number, 1 or more.";
    }
    return "";
}

const calculate = () => {
    const bill = Number(billInput.value);
    const people = Number(peopleInput.value);

    const message = validation(bill, tipPercent, people);
    errorEl.textContent = message;

    if (message != "") {
        tipAmountEl.textContent = formatMoney(0);
        totalAmountEl.textContent = formatMoney(0);
        perPersonEl.textContent = formatMoney(0);

        return;
    }

    const tipAmount = bill * (tipPercent / 100);
    const total = bill + tipAmount;
    const perPerson = total / people;

    tipAmountEl.textContent = formatMoney(tipAmount);
    totalAmountEl.textContent = formatMoney(total);
    perPersonEl.textContent = formatMoney(perPerson);

    if (people <= 0 || people == null) {
        perPersonEl.textContent = "$0.00";
    }


    console.log("bill:", bill, "tip:", tipPercent, "people:", people);
}

tipButtons.forEach((button) => {
    button.addEventListener("click", () => {
        tipPercent = Number(button.dataset.tip);

        tipButtons.forEach((btn) => {
            btn.classList.remove("active");
        })
        button.classList.add("active");

        customTipInput.value = "";
        calculate();
    })
})

customTipInput.addEventListener("input", () => {
    tipPercent = Number(customTipInput.value);

    tipButtons.forEach((btn) => {
        btn.classList.remove("active");
    })

    calculate();
})

billInput.addEventListener("input", calculate);
peopleInput.addEventListener("input", calculate);

resetBtn.addEventListener("click", () => {
    billInput.value = "";
    customTipInput.value = "";
    peopleInput.value = 1;
    tipPercent = 0;

    tipButtons.forEach((btn) => {
        btn.classList.remove("active");
    })

    calculate();
    billInput.focus();
})

calculate();