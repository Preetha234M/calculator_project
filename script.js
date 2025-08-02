let displayExpr = "";
let internalExpr = "";
let scientificMode = false;
let isDegree = true;

function degToRad(deg) {
  return deg * (Math.PI / 180);
}

function applyTrig(fn, value) {
  return isDegree ? fn(degToRad(value)) : fn(value);
}

function toggleAngleMode() {
  isDegree = !isDegree;
  const btn = document.getElementById("toggleAngleBtn");
  btn.innerText = isDegree ? "DEG" : "RAD";
  btn.classList.toggle("active", isDegree);
}

function appendNumber(num) {
  displayExpr += num;
  internalExpr += num;
  updateDisplay();
}

function appendDot() {
  if (!displayExpr.endsWith(".")) {
    displayExpr += ".";
    internalExpr += ".";
    updateDisplay();
  }
}

function appendOperator(op) {
  displayExpr += op;
  internalExpr += op;
  updateDisplay();
}

function appendFunction(displayFunc, internalFunc) {
  displayExpr += displayFunc;
  if (["Math.sin", "Math.cos", "Math.tan"].includes(internalFunc)) {
    internalExpr += `applyTrig(${internalFunc},`;
  } else {
    internalExpr += internalFunc + "(";
  }
  updateDisplay();
}

function appendOpenParen() {
  displayExpr += "(";
  internalExpr += "(";
  updateDisplay();
}

function appendCloseParen() {
  displayExpr += ")";
  internalExpr += ")";
  updateDisplay();
}

function clearDisplay() {
  displayExpr = "";
  internalExpr = "";
  updateDisplay();
  document.getElementById("lastAnswer").innerText = "";
}

function backspace() {
  displayExpr = displayExpr.slice(0, -1);
  internalExpr = internalExpr.slice(0, -1);
  updateDisplay();
}

function square() {
  try {
    let result = eval(balanceParentheses(internalExpr));
    result = result ** 2;

    // Round tiny or overly precise results
    if (typeof result === "number") {
      result = Math.abs(result) < 1e-10 ? 0 : parseFloat(result.toFixed(4));
    }

    document.getElementById("lastAnswer").innerText = "Ans = " + result + (isDegree ? "  (DEG)" : "  (RAD)");
    displayExpr = result.toString();
    internalExpr = result.toString();
    updateDisplay();
  } catch {
    displayExpr = "Error";
    internalExpr = "";
    updateDisplay();
  }
}

function calculate() {
  try {
    let result = eval(balanceParentheses(internalExpr));
    
    // Round tiny numbers close to 0
    if (typeof result === "number") {
      result = Math.abs(result) < 1e-10 ? 0 : parseFloat(result.toFixed(4));
    }

    document.getElementById("lastAnswer").innerText = "Ans = " + result + (isDegree ? "  (DEG)" : "  (RAD)");
    displayExpr = result.toString();
    internalExpr = result.toString();
    updateDisplay();
  } catch {
    displayExpr = "Error";
    internalExpr = "";
    updateDisplay();
  }
}


function balanceParentheses(expr) {
  let open = (expr.match(/\(/g) || []).length;
  let close = (expr.match(/\)/g) || []).length;
  return expr + ")".repeat(open - close);
}

function updateDisplay() {
  document.getElementById("displayExpression").value = displayExpr;
}

function toggleScientific() {
  scientificMode = !scientificMode;
  document.getElementById("scientificPanel").style.display = scientificMode ? "grid" : "none";
  document.getElementById("toggleScientificBtn").classList.toggle("active", scientificMode);
}

function changeTheme(value) {
  document.body.className = value;
}

function appendConstant(displayConst, value) {
  displayExpr += displayConst;
  internalExpr += value;
  updateDisplay();
}


window.onload = function () {
  document.getElementById("displayExpression").addEventListener("dblclick", function () {
    navigator.clipboard.writeText(this.value);
    alert("Copied to clipboard!");
  });
};
