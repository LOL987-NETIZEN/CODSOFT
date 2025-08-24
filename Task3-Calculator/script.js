function appendValue(val) {
  document.getElementById("result").value += val;
}
function clearScreen() {
  document.getElementById("result").value = "";
}
function calculate() {
  let exp = document.getElementById("result").value;
  try {
    document.getElementById("result").value = eval(exp);
  } catch {
    alert("Invalid Expression");
  }
}