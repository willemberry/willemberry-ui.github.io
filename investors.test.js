import test from "node:test";
import assert from "node:assert/strict";
import {rank} from "./investors.js";

test("at $8M the endowment only touches the range and receives no check credit",()=>{
  assert.deepEqual(rank("Buyout",8).map(r=>r.score), [85,75,55]);
});
test("the endowment overtakes the family office at $12M",()=>{
  assert.equal(rank("Buyout",11)[0].lp.name,"Family office");
  assert.equal(rank("Buyout",12)[0].lp.name,"Endowment");
});
test("all slider settings preserve the score bounds and descending order",()=>{
  for (const strategy of ["Growth","Buyout"]) for(let max=4;max<=20;max++){
    const list=rank(strategy,max);
    assert.equal(list.length,3);
    assert.ok(list.every(({score},i)=>score>=0 && score<=100 && (!i || score<=list[i-1].score)));
    if(strategy==="Growth") assert.equal(list[0].lp.name,"Foundation");
  }
});
