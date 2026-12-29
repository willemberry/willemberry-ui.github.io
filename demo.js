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

// Hangers follow the three quadratic spans of the main cable.
for (const [a,b,c,d,e,f] of [[0,213,86,179,141,38],[141,38,270,313,405,144],[405,144,456,225,500,229]]){
  for(let i=1,n=Math.ceil((e-a)/9);i<n;i++){
    const t=i/n,u=1-t,x=u*u*a+2*u*t*c+t*t*e,y=u*u*b+2*u*t*d+t*t*f;
    const line=document.createElementNS("http://www.w3.org/2000/svg","path");
    line.setAttribute("d","M"+x+" "+y+"V"+(222+.072*x));
    el("cables").appendChild(line);
  }
}
