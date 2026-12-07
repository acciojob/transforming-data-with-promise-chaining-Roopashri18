//your JS code here. If required.
const input = document.getElementById("ip");
const btn = document.getElementById("btn");
const output = document.getElementById("output");

// Resolves with `value` after `ms` milliseconds
function delay(value, ms) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

btn.onclick = function () {
  const number = Number(input.value);

  output.textContent = ""; // empty before any transformation

  delay(number, 2000)
    .then((result) => {
      output.textContent = `Result: ${result}`;
      return delay(result * 2, 2000);
    })
    .then((result) => {
      output.textContent = `Result: ${result}`;
      return delay(result - 3, 1000);
    })
    .then((result) => {
      output.textContent = `Result: ${result}`;
      return delay(result / 2, 1000);
    })
    .then((result) => {
      output.textContent = `Result: ${result}`;
      return delay(result + 10, 1000);
    })
    .then((result) => {
      output.textContent = `Final Result: ${result}`;
    });
};