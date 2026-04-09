let display = document.getElementById("display");

function appendValue(value) {
  let lastChar = display.value.slice(-1);

  if (["+", "-", "*", "/"].includes(lastChar) &&
      ["+", "-", "*", "/"].includes(value)) {
    return;
  }

  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

document.addEventListener("keydown", function(event) {
  let key = event.key;

  if (!isNaN(key) || ["+", "-", "*", "/"].includes(key)) {
    appendValue(key);
  } 
  else if (key === "Enter") {
    calculate();
  } 
  else if (key === "Backspace") {
    backspace();
  } 
  else if (key === "Escape") {
    clearDisplay();
  }
});