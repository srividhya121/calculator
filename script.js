const output = document.getElementById("output");
const historyDisplay = document.getElementById("history");

let currentHistory = JSON.parse(localStorage.getItem("calcHistory")) || [];

// Update history on screen
function updateHistory() {
  historyDisplay.innerHTML = currentHistory.slice(-3).join("<br>");
}

// Append value to display
function append(value) {
  output.value += value;
}

// Delete last character
function delChar() {
  output.value = output.value.slice(0, -1);
}

// Clear all
function clearAll() {
  output.value = "";
  currentHistory = [];
  localStorage.removeItem("calcHistory");
  updateHistory();
}

// Calculate expression
function calculate() {
  try {
    const expression = output.value;
    const result = eval(expression);
    output.value = result;
    const entry = `${expression} = ${result}`;
    currentHistory.push(entry);
    localStorage.setItem("calcHistory", JSON.stringify(currentHistory));
    updateHistory();
  } catch (error) {
    output.value = "Error";
  }
}

// Calculate square root
function squareRoot() {
  try {
    const num = parseFloat(output.value);
    if (isNaN(num)) throw new Error();
    const result = Math.sqrt(num);
    const entry = `√${num} = ${result}`;
    output.value = result;
    currentHistory.push(entry);
    localStorage.setItem("calcHistory", JSON.stringify(currentHistory));
    updateHistory();
  } catch {
    output.value = "Error";
  }
}

// Load history on start
window.onload = updateHistory;

// Keyboard support
document.addEventListener("keydown", (e) => {
  const key = e.key;
  if (!isNaN(key) || "+-*/.%".includes(key)) {
    append(key);
  } else if (key === "Enter") {
    e.preventDefault();
    calculate();
  } else if (key === "Backspace") {
    delChar();
  } else if (key === "Escape") {
    clearAll();
  } else if (key === ".") {
    append(".");
  } else if (key.toLowerCase() === "r") {
    squareRoot();
  }
});
