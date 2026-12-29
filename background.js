// A fixed pattern keeps the page still while reading.
let seed = 1740;
const next = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const backdrop = document.querySelector(".bits");
for (let i = 0; i < 52; i++) {
  const column = document.createElement("span");
  column.style.left = (i * 2 + next()) + "%";
  column.style.top = -Math.floor(next() * 250) + "px";
  column.style.opacity = 0.022 + next() * 0.085;
  column.textContent = Array.from({length: 90}, () =>
    next() < 0.62 ? " " : next() < 0.5 ? "0" : "1").join("\n");
  backdrop.append(column);
}
