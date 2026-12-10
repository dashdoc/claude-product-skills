// Headless render check for a prototype built from template.html. Usage: node check.js path/to/prototype.html
// No browser needed (node vm + DOM stubs). Renders every language, the intro, and every "Show on screen" state; flags undefined/NaN/[object.
const fs=require("fs"),vm=require("vm");
const html=fs.readFileSync(process.argv[2],"utf8");
const js=html.match(/<script>([\s\S]*)<\/script>/)[1];
const els={};
const el=id=>els[id]||(els[id]={_h:"",set innerHTML(v){this._h=v},get innerHTML(){return this._h},set textContent(v){this._h=v},classList:{toggle(){},add(){},remove(){}},hidden:false,dataset:{}});
const ctx={document:{querySelector:s=>el(s),querySelectorAll:()=>[],body:{addEventListener(){}},documentElement:{},title:""},navigator:{},setTimeout,location:{search:""},URLSearchParams};
vm.createContext(ctx);
vm.runInContext(js+";this.st=st;this.render=render;this.Q=Q;this.UI=UI;",ctx);
const bad=/undefined|NaN|\[object/;
let problems=0;
const chk=(label)=>{for(const k of ["#intro","#view","#notes","#journey"]) if(els[k]&&bad.test(els[k].innerHTML)){console.log("BAD",label,k);problems++}};
const init=JSON.stringify(ctx.st);
for(const l of Object.keys(ctx.UI)){
  Object.assign(ctx.st,JSON.parse(init),{lang:l,intro:true}); ctx.render(); chk(l+" intro");
  ctx.Q.forEach((q,i)=>{ Object.assign(ctx.st,JSON.parse(init),{lang:l,intro:false});
    if(q.go){const {hl,...s}=q.go; Object.assign(ctx.st,s);} ctx.render(); chk(`${l} Q${i} ${q.h}`);
    if(!q.q[l]) {console.log("MISSING translation",l,"Q"+i,q.h);problems++} });
}
console.log("languages:",Object.keys(ctx.UI).join(","),"· questions:",ctx.Q.length,"· problems:",problems);
process.exit(problems?1:0);
