import { rank } from "./investors.js";
const get = id => document.getElementById(id);
const limit = get("limit");
const strategy = get("strategy");

function render() {
  const max = Number(limit.value);
  const results = rank(strategy.value, max);
  get("cap").textContent = "$" + max + "M";
  limit.setAttribute("aria-valuetext", max + " million dollars");
  const rows = results.map(({lp,score}) => {
    const row = document.createElement("li");
    row.className = "line";
    const name = document.createElement("span");
    name.textContent = lp.name;
    const range = document.createElement("span");
    range.textContent = "$" + lp.checkMin + "–" + lp.checkMax + "M";
    const value = document.createElement("strong");
    value.textContent = score;
    value.style.setProperty("--fill",score+"%");
    row.append(name,range,value);
    return row;
  });
  get("ranks").replaceChildren(...rows);
  const [first,second] = results;
  const explanation = {
    "Family office":"The family office leads on check size, even though it covers only software.",
    "Endowment":"The endowment covers both sectors. Once the fund can accept enough of its larger checks, it overtakes the family office.",
    "Foundation":"The foundation is the only investor targeting growth funds. That strategy match adds 30 points."
  };
  get("reason").textContent = first.score === second.score
    ? "The two top scores are tied after rounding. Try a different check size."
    : explanation[first.lp.name];
}
limit.addEventListener("input",render);
strategy.addEventListener("change",render);
get("reset").addEventListener("click",() => {
  limit.value = 8;
  strategy.value = "Buyout";
  render();
});
render();
document.querySelector(".lab").hidden = false;
