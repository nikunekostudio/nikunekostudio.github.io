import {questions} from './questions.mjs';
import {QuizSession, reaction, resultMessage, shareUrl, ROUND_SIZE} from './core.mjs';
import {celebrateCorrect, clearPetals, setSoundEnabled} from './effects.mjs';
const app = document.querySelector('#app');
let session, lastReaction = '';
const host = (className='mini') => `<img class="oniku ${className}" src="../../assets/oniku.png" alt="司会のおにく" width="190" height="190">`;
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function top() { window.scrollTo({top: 0, behavior: 'instant'}); }
function focusHeading() { app.querySelector('[data-heading]')?.focus({preventScroll:true}); }
function begin() {
  session = new QuizSession(questions);
  lastReaction = '';
  showQuestion();
}
function showQuestion() {
  clearPetals();
  const q = session.current;
  app.innerHTML = `<section aria-labelledby="question-title"><div class="quiz-heading"><span>第<strong>${session.index + 1}</strong>問／全${ROUND_SIZE}問</span><span>現在 <strong>${session.score}</strong> 点</span></div><div class="progress" aria-hidden="true"><span style="width:${session.index / ROUND_SIZE * 100}%"></span></div><div class="question-head">${host()}<div><p class="category">${escape(q.category)}</p><h2 id="question-title" data-heading tabindex="-1">${escape(q.prompt)}</h2></div></div><div class="answers" aria-label="4つの選択肢">${q.choices.map((c,i)=>`<button type="button" class="answer" data-choice="${i}"><b aria-hidden="true">${'ABCD'[i]}</b><span>${escape(c)}</span></button>`).join('')}</div><div id="feedback" class="feedback" hidden role="status" aria-live="polite"></div><p id="question-hint" class="fine">正しいと思う答えを一つ選んでください。<br>回答後、正解と豆知識を表示します。</p></section>`;
  app.querySelectorAll('[data-choice]').forEach(button => button.addEventListener('click', () => answer(Number(button.dataset.choice))));
  top(); focusHeading();
}
function answer(index) {
  const verdict = session.answer(index);
  if (!verdict) return;
  app.querySelector('.quiz-heading').lastElementChild.innerHTML = `現在 <strong>${session.score}</strong> 点`;
  const buttons = [...app.querySelectorAll('[data-choice]')];
  buttons.forEach((button,i) => {
    button.disabled = true;
    if (session.current.choices[i] === verdict.answer) {
      button.classList.add('correct');
      button.insertAdjacentHTML('beforeend','<span class="choice-result">○ 正解</span>');
    } else if (i === index) {
      button.classList.add('incorrect');
      button.insertAdjacentHTML('beforeend','<span class="choice-result">× 回答</span>');
    }
  });
  const feedback = app.querySelector('#feedback');
  lastReaction = reaction(verdict.correct, lastReaction);
  feedback.hidden = false;
  feedback.classList.toggle('good',verdict.correct);
  feedback.innerHTML = `<h3>${verdict.correct ? '○ 正解です' : '× 不正解です'}</h3><p class="correct-answer">正しい答え：${escape(verdict.answer)}</p><div class="fact"><small>お肉の豆知識</small>${escape(verdict.fact)}</div><div class="host-line">${host()}<p>${lastReaction}</p></div><button id="next" class="primary" type="button">${session.index === ROUND_SIZE - 1 ? '結果発表へ' : '次の問題へ'} →</button>`;
  app.querySelector('#question-hint').hidden = true;
  app.querySelector('#next').addEventListener('click', () => {
    if (!session.next()) return;
    if (session.finished) showResult(); else showQuestion();
  });
  feedback.scrollIntoView({block:'nearest',behavior:'instant'});
  if (verdict.correct) void celebrateCorrect();
}
function showResult() {
  clearPetals();
  app.innerHTML = `<section class="result-screen" aria-labelledby="result-title"><p class="eyebrow">一般おにくクイズ</p><h1 id="result-title" data-heading tabindex="-1">結果発表</h1><p class="score">${session.score}<span>点</span></p><p class="breakdown">20問中<strong>${session.correct}問正解</strong> ／ 100点満点</p>${host('result-host')}<p class="result-comment">「${resultMessage(session.score)}」</p><div class="result-actions"><a class="link-button share" href="${escape(shareUrl(session.correct))}" target="_blank" rel="noopener noreferrer">Xで結果をシェア ↗</a><button id="retry" class="primary secondary" type="button">もう一度あそぶ →</button></div><p class="fine">もう一度あそぶと、200問から新たに20問を抽選します。</p><a class="back-link" href="../">← ゲーム一覧へ戻る</a></section>`;
  app.querySelector('#retry').addEventListener('click', begin);
  top(); focusHeading();
}
document.querySelector('#start').addEventListener('click', begin);
const soundButton = document.querySelector('#sound-toggle');
soundButton.addEventListener('click', () => {
  const enabled = soundButton.getAttribute('aria-pressed') !== 'true';
  soundButton.setAttribute('aria-pressed', String(enabled));
  soundButton.textContent = enabled ? '音：オン' : '音：オフ';
  setSoundEnabled(enabled);
});
