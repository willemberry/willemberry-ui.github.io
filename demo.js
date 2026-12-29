import { computeFitScore } from "./score.js";
const el = id => document.getElementById(id);
const fund = {strategy:"Buyout", sectors:["Software","Health"], geography:"Europe", checkMin:2, checkMax:8};
function render(){
  const max = Number(el("max").value);
  const investor = {
    strategies: el("strategy").checked ? ["Buyout"] : ["Growth"],
    geographies: el("geo").checked ? ["Europe"] : ["Asia"],
    sectors: el("health").checked ? fund.sectors : ["Software"],
    checkMin:2, checkMax:max
  };
  const {score} = computeFitScore(fund, investor);
  el("bar").style.width = score + "%";
  el("score").textContent = score + "/100";
  el("amount").textContent = "$2–" + max + "M";
  el("breakdown").textContent = [
    "Strategy " + (el("strategy").checked ? 30 : 0),
    "Sectors " + (el("health").checked ? 30 : 15),
    "Checks " + Number((25*Math.min(1,6/(max-2))).toFixed(2)),
    "Region " + (el("geo").checked ? 15 : 0)
  ].join(" · ");
}
document.querySelector("form").addEventListener("input",render);
render();

