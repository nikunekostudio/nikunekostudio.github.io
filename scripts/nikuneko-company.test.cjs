const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const housing = fs.readFileSync('games/nikuneko-company/housing.js', 'utf8').split('let selectedHome=null;')[0];
function game(money=100000) {
  const elements = new Map();
  const state = { money, homes: [], ownedFurniture: [], officeFurniture: Array(6).fill(0) };
  const context = vm.createContext({state, console, document:{querySelectorAll:()=>[]},
    $:selector=>{if(!elements.has(selector))elements.set(selector,{});return elements.get(selector)},
    showModal:()=>{}, closeModal:()=>{}, save:()=>{}, render:()=>{}, toast:message=>{context.message=message}, money:n=>String(n)});
  vm.runInContext(housing, context);
  return {context,state,elements,run:expression=>vm.runInContext(expression,context)};
}
test('all furniture has a finite price in the intended price band',()=>{
  const {run} = game();
  const prices = run('FURNITURE.map((item,i)=>({name:item.name,tier:item.tier,price:furniturePrice(i)}))');
  for(const item of prices){assert.ok(Number.isFinite(item.price),item.name);if(item.tier==='food')assert.ok(item.price>=2000&&item.price<=5000,item.name);if(item.tier==='luxury')assert.ok(item.price>=10000&&item.price<=50000,item.name)}
});
test('food purchase deducts the shown price and records ownership',()=>{
  const {context,state,elements,run}=game(6000);
  run('showFurniturePicker(23, choice=>{state.placed=choice}, ()=>{})');
  const price=run('furniturePrice(23)');
  elements.get('#confirm-furniture').onclick();
  assert.equal(state.money,6000-price);assert.equal(state.placed,23);assert.ok(state.ownedFurniture.includes(23));
});
test('insufficient funds leave balance and ownership unchanged',()=>{
  const {state,elements,run}=game(100);
  run('showFurniturePicker(23, choice=>{state.placed=choice}, ()=>{})');
  elements.get('#confirm-furniture').onclick();
  assert.equal(state.money,100);assert.equal(state.placed,undefined);assert.equal(state.ownedFurniture.length,0);
});
test('invalid furniture price cannot damage player funds',()=>{
  const {state,elements,run}=game(6000);
  run('FURNITURE_BASE_PRICES[23]=undefined; showFurniturePicker(23, choice=>{state.placed=choice}, ()=>{})');
  elements.get('#confirm-furniture').onclick();
  assert.equal(state.money,6000);assert.equal(state.placed,undefined);assert.equal(state.ownedFurniture.length,0);
});
test('legacy non-original rare flag does not create an unlabelled rare appearance',()=>{
  const source=fs.readFileSync('games/nikuneko-company/app.js','utf8');
  const original=source.match(/function usesOriginal\(c\)\{[^\n]+/)[0];
  const palette=source.match(/const colors=\[[^\n]+/)[0];
  const render=source.slice(source.indexOf('function cat(c){'),source.indexOf('function officeBackground('));
  const context=vm.createContext({});vm.runInContext(original+'\n'+palette+'\n'+render,context);
  const normal=vm.runInContext('cat({type:1,color:0,rare:false})',context);
  const legacy=vm.runInContext('cat({type:1,color:0,rare:true})',context);
  const rare=vm.runInContext('cat({type:0,color:0,rare:true})',context);
  assert.equal(legacy,normal);assert.match(rare,/original-aura/);
});
