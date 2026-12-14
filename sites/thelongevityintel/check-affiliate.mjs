import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
import plugin from "./rehype-affiliates.mjs";
const read = p=>readFileSync(new URL(p,import.meta.url),"utf8");
const entries=JSON.parse(read("./src/data/affiliates.json"));
const aliases=JSON.parse(read("./src/data/affiliate-aliases.json"));
const transform=plugin();
const ids=new Set(entries.map(e=>e.id));
assert.equal(ids.size,entries.length);
let searches=0,short=0;
for(const a of entries){
  const u=new URL(a.url);
  if(a.network==="Amazon Associates"){
    if(u.hostname==="amzn.to")short++;
    else {
      assert.equal(u.hostname,"www.amazon.com");
      assert.deepEqual(u.searchParams.getAll("tag"),["thelongevityintel-20"]);
      assert.ok(u.searchParams.get("k"));
      searches++;
    }
  }
  const n={type:"element",tagName:"a",properties:{href:"/go/"+a.id},children:[{type:"text",value:"View product"}]};
  transform(n);
  assert.equal(n.children.some(x=>x.value.includes("Amazon")),a.network==="Amazon Associates");
  assert.equal(n.properties.href,a.status==="live"?"/go/"+a.id:a.url);
  assert.equal(n.properties.rel.includes("sponsored"),a.status==="live");
}
for(const id of Object.values(aliases)) assert(ids.has(id));
const code=read("./public/li-measure.js");
const nodes={},events={},scripts=[],store=new Map();
const document={getElementById:id=>nodes[id]??={focus(){}},createElement:()=>({}),head:{appendChild:e=>scripts.push(e)},addEventListener:(t,f)=>events[t]=f};
const ctx={document,location:new URL("https://thelongevityintel.com/sensitive?secret=test"),window:{addEventListener:(t,f)=>events[t]=f},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}};
vm.runInNewContext(code,ctx);
assert.equal(scripts.length,0);
nodes["li-no"].onclick();assert.equal(scripts.length,0);
nodes["li-settings"].onclick();nodes["li-yes"].onclick();
assert.equal(scripts.length,1);
assert(scripts[0].src.endsWith("G-N3N1DR4FM3"));
const send=(trusted,pathname,origin=ctx.location.origin)=>events.click({isTrusted:trusted,type:"click",button:0,target:{closest:()=>({origin,pathname})}});
const count=()=>ctx.window.dataLayer.filter(e=>e[1]==="affiliate_click").length;
send(false,"/go/test");send(true,"/article");send(true,"/go/test","https://example.com");assert.equal(count(),0);
send(true,"/go/test");assert.equal(count(),1);
assert(!JSON.stringify(ctx.window.dataLayer).includes("sensitive"));
nodes["li-no"].onclick();send(true,"/go/test");assert.equal(count(),1);
assert(ctx.window["ga-disable-G-N3N1DR4FM3"]);
console.log({entries:entries.length,searches,short,aliases:Object.keys(aliases).length,consent:"passed"});
