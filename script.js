// // document.getElementById("button").value = display;

let currentInput = "";
let currentOperation = "";
let previousInput = "";
let currentValue = "";

function appendNumer(number) {
  currentInput += number;
  document.getElementById(
    "display"
  ).value = `${previousInput} ${currentOperation} ${currentInput}`;
}

function appendOperation(operation) {
  if (currentInput === "" && previousInput !== "") {
    currentOperation = operation;
    document.getElementById(
      "display"
    ).value = `${previousInput} ${currentOperation}`;
    return;
  }
  if (currentInput !== "" && previousInput !== "") {
    calculate();
    previousInput = currentInput;
  } else if (currentInput !== "") {
    previousInput = currentInput;
  }
  currentOperation = operation;
  currentInput = "";

  document.getElementById("display").value =
    `${previousInput} ${currentOperation} ${currentInput}`.trim();
}

function calculate() {
  if (previousInput === "" || currentInput === "") return;
  if (previousInput !== "" || currentInput !== "") {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    switch (currentOperation) {
      case "+":
        result = prev + current;
        break;
      case "-":
        result = prev - current;
        break;
      case "*":
        result = prev * current;
        break;
      case "/":
        if (current === 0) {
          alert("plesae Provide number no use 0");
          clearDisplay();
          return false;
        }
        result = prev / current;
        break;
      default:
        break;
    }
    currentInput = result.toString();
    currentOperation = "";
    previousInput = "";
    document.getElementById(
      "display"
    ).value = `${previousInput} ${currentOperation} ${currentInput}`;
  }
}

function deleteNumber(number) {
  currentInput = currentInput.slice(0, -1);
  document.getElementById(
    "display"
  ).value = `${previousInput} ${currentOperation} ${currentInput}`;
}

function clearDisplay() {
  currentInput = "";
  previousInput = "";
  currentOperation = "";
  document.getElementById("display").value = "";
}
