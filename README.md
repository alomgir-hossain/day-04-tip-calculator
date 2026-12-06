# Tip Calculator

A tip calculator built with plain HTML, CSS, and JavaScript. Enter a bill, choose a tip percentage, and split the total between any number of people.

**Live demo:** https://alomgir-hossain.github.io/day-04-tip-calculator/

**Code:** https://github.com/alomgir-hossain/day-04-tip-calculator

![Tip calculator](screenshots/calculator.png)

## Features
- Live results as you type
- Preset tip buttons (10%, 15%, 20%) and a custom tip field
- Splits the bill between any number of people
- Input validation with a clear error message
- Reset button that restores the starting state
- Keyboard accessible, with visible focus styles

## How it works
1. Read the bill, tip, and number of people from the inputs.
2. Validate them in a separate `validate` function.
3. Calculate the tip, total, and per-person amount.
4. Update the page with `textContent`.

## Project structure
```
day-04-tip-calculator/
├── index.html
├── style.css
├── script.js
└── screenshots/
```

## Challenges and fixes

**1. `tipButtons.forEach is not a function`**
- Problem: the tip buttons did nothing, and the console showed a TypeError.
- Fix: I used `querySelectorAll` instead of `querySelector`. `querySelector` returns one element, and only a list has `forEach`.
- Lesson: read the error message first. It usually names the exact problem.

**2. Cursor jumped before the number in the people box**
- Problem: clicking the box often placed the cursor before the digit.
- Fix: a `focus` listener that selects the value, so typing replaces it.
- Lesson: some browser behavior is normal, and the fix is small code that improves the experience.

**3. Division by zero and negative values**
- Problem: zero people produced `Infinity`, and negative bills produced strange totals.
- Fix: a `validate` function that returns an error message, and an early `return` in `calculate`.
- Lesson: never trust user input.

## What I learned
- Selecting elements with `querySelector` and `querySelectorAll`
- Events: `input`, `click`, and `focus`
- Converting input text to numbers
- Writing small functions that do one job
- Keeping state (`tipPercent`) in sync with the display
- Validating input
- Basic accessibility: labels, and `:focus-visible`

## Built with
HTML, CSS, JavaScript