import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {templates,defaults} from "./js/templates.js";
import {assigned,checkChallenge,meets} from "./js/challenges.js";
import {lesson} from "./js/lessons.js";
import {quizBank} from "./js/quiz-bank.js";
const template=templates.find(t=>t.id==="placa");
const ctx={s:{id:template.id,values:defaults(template)},t:template,code:"STI-07"};
assert.deepEqual(lesson("plano",ctx).items.slice(2).map(q=>q.value),[45,2]);
ctx.s.values.cols=4;assert.equal(lesson("plano",ctx).items[2].value,60);
assert.deepEqual(Object.keys(quizBank).sort(),templates.map(t=>t.id).sort());
for(const t of templates)for(const q of quizBank[t.id])assert.ok(q.why&&q.options[q.answer]);
for(const name of ["nano","viga"]){
 const data=JSON.parse(readFileSync(new URL("./ejemplos/reto-"+name+".json",import.meta.url)));
 checkChallenge(data);
 assert.deepEqual(assigned(data,"STI-07"),assigned(structuredClone(data),"STI-07"));
 const variants=new Set(Array.from({length:30},(_,i)=>JSON.stringify(assigned(data,"A"+i))));assert.ok(variants.size>1);
 assert.throws(()=>checkChallenge({...data,rules:[{op:"=",metric:"inexistente",target:1,variation:0}]}));
}
assert.equal(meets(20,"<",20),false);assert.equal(meets(20,"<=",20),true);assert.equal(meets(undefined,">=",0),false);
const fab=lesson("fabricación",{...ctx,a:{risk:{X:12,Y:1,Z:1.001}}});assert.deepEqual(fab.items[0].correct,[1,2]);
console.log("Datos CAD, cuestionarios, variantes, empates y fronteras comprobados.");
