import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {questions} from '../games/oniku-quiz/questions.mjs';
import {QuizSession, reaction, resultMessage, shareUrl, GAME_URL} from '../games/oniku-quiz/core.mjs';
function rng(seed) { return () => { seed = (Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296; }; }
test('200 unique questions, four distinct choices, exactly one answer and a fact', () => {
  assert.equal(questions.length,200);
  assert.equal(new Set(questions.map(q=>q.id)).size,200);
  assert.equal(new Set(questions.map(q=>q.prompt.replace(/[\s「」『』？?]/g,''))).size,200);
  for (const q of questions) {
    assert.equal(q.choices.length,4,q.id);
    assert.equal(new Set(q.choices).size,4,q.id);
    assert.equal(q.choices.filter(c=>c===q.answer).length,1,q.id);
    assert.ok(q.prompt && q.category && q.fact,q.id);
    assert.ok(q.fact.length>20,q.id+' substantive fact');
    assert.ok(q.fact.split('。').filter(Boolean).length<=2,q.id+' short explanation');
  }
});
test('1000 rounds select 20 unique questions and shuffle answers without changing the bank', () => {
  const original=JSON.stringify(questions), positions=new Set(), seen=new Set();
  for(let seed=0;seed<1000;seed++) {
    const s=new QuizSession(questions,rng(seed));
    assert.equal(s.round.length,20);
    assert.equal(new Set(s.round.map(q=>q.id)).size,20);
    for(const q of s.round){positions.add(q.choices.indexOf(q.answer));seen.add(q.id);}
  }
  assert.equal(positions.size,4);assert.equal(seen.size,200);assert.equal(JSON.stringify(questions),original);
});
test('complete 20 questions: locks answers and next, scores mixed round exactly, shares score and URL', () => {
  const s=new QuizSession(questions,rng(1));
  assert.equal(s.next(),false);
  assert.equal(s.answer(-1),null);
  for(let i=0;i<20;i++) {
    const q=s.current, right=q.choices.indexOf(q.answer),chosen=i<17?right:(right+1)%4;
    const v=s.answer(chosen);assert.equal(v.correct,i<17);
    assert.equal(s.answer(right),null);assert.equal(s.score,Math.min(i+1,17)*5);
    assert.equal(s.next(),true);
    if(i<19)assert.equal(s.next(),false);
  }
  assert.equal(s.score,85);assert.equal(s.correct,17);assert.equal(s.finished,true);
  assert.equal(s.answer(0),null);assert.equal(s.next(),false);
  const u=new URL(shareUrl(s.correct)),text=u.searchParams.get('text');
  assert.equal(u.origin,'https://twitter.com');assert.match(text,/85点！【20問中17問正解】/);
  assert.ok(text.includes('#一般おにくクイズ'));assert.ok(text.includes(GAME_URL));
});
test('perfect and zero rounds, retry draws anew and reactions never repeat consecutively', () => {
  for(const perfect of [true,false]){
    const s=new QuizSession(questions,rng(42));
    for(let i=0;i<20;i++){const a=s.current.choices.indexOf(s.current.answer);s.answer(perfect?a:(a+1)%4);s.next();}
    assert.equal(s.score,perfect?100:0);
    assert.ok(resultMessage(s.score));
  }
  assert.match(resultMessage(100),/出す側/);
  assert.notDeepEqual(new QuizSession(questions,rng(1)).round.map(q=>q.id),new QuizSession(questions,rng(2)).round.map(q=>q.id));
  let previous='';for(let i=0;i<100;i++){const next=reaction(i%3!==0,previous,rng(i));assert.notEqual(previous,next);previous=next;}
});
test('catalog entrance, assets, metadata and share target use the published route', () => {
  const html=fs.readFileSync(new URL('../games/index.html',import.meta.url),'utf8');
  assert.match(html,/class="button" href="oniku-quiz\/"/);
  assert.ok(fs.existsSync(new URL('../games/oniku-quiz/thumbnail.png',import.meta.url)));
  assert.ok(fs.existsSync(new URL('../assets/oniku.png',import.meta.url)));
  assert.ok(fs.readFileSync(new URL('../games/oniku-quiz/index.html',import.meta.url),'utf8').includes(GAME_URL));
});
