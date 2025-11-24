const inc = document.getElementById("incbtn");
const dec = document.getElementById("decbtn");
const reset = document.getElementById("resbtn");
const countl = document.getElementById("count-label");
let count = 0;
inc.onclick = function () {
  count++;
  countl.textContent = count;
};
dec.onclick = function () {
  count--;
  countl.textContent = count;
};
reset.onclick = function () {
  count = 0;
  countl.textContent = count;
};
