import { computeFitScore } from "./score.js";

// Synthetic examples. The fund's region and sectors stay fixed.
const investors = [
  {name:"Family office", strategies:["Buyout"], sectors:["Software"], checkMin:2, checkMax:8},
  {name:"Endowment", strategies:["Buyout"], sectors:["Software","Health"], checkMin:8, checkMax:16},
  {name:"Foundation", strategies:["Growth"], sectors:["Software","Health"], checkMin:4, checkMax:14}
].map(lp => ({...lp, geographies:["Europe"]}));

export function rank(strategy, checkMax) {
  const fund = {strategy, checkMin:2, checkMax, geography:"Europe", sectors:["Software","Health"]};
  return investors.map(lp => computeFitScore(fund,lp)).sort((a,b) => b.score-a.score);
}
