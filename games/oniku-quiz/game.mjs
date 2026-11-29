import {questions} from './questions.mjs';
import {QuizSession, reaction, resultMessage, shareUrl, ROUND_SIZE} from './core.mjs';
import {celebrateCorrect, clearPetals, setSoundEnabled} from './effects.mjs';

const app = document.querySelector('#app');
const gamesLink = document.querySelector('.header-actions a');
const soundButton = document.querySelector('#sound-toggle');
const soundPreference = 'oniku-quiz:sound';
let session, lastReaction;

const host = (className = 'mini') => `<img class="oniku ${className}" src="../../assets/oniku.png" alt="司会のおにく" width="190" height="190">`;
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));

function enterScreen(headingId) {
  window.scrollTo({top: 0, behavior: 'instant'});
  document.getElementById(headingId).focus({preventScroll: true});
}

function begin() {
  gamesLink.hidden = false;
  document.querySelector('.game-info').hidden = true;
  session = new QuizSession(questions);
  lastReaction = '';
  showQuestion();
}

function showQuestion() {
  clearPetals();
  const q = session.current;
  const choices = q.choices.map((choice, index) => `
    <button type="button" class="answer" data-choice="${index}">
      <b aria-hidden="true">${'ABCD'[index]}</b><span>${escape(choice)}</span>
    </button>`).join('');

  app.innerHTML = `
    <section aria-labelledby="question-title">
      <div class="quiz-heading">
        <span id="question-number">第<strong>${session.index + 1}</strong>問／全${ROUND_SIZE}問</span>
        <span>現在 <strong id="current-score">${session.score}</strong> 点</span>
      </div>
      <div class="progress" aria-hidden="true"><span style="width:${session.index / ROUND_SIZE * 100}%"></span></div>
      <div class="question-head">
        ${host()}
        <div>
          <p class="category">${escape(q.category)}</p>
          <h2 id="question-title" tabindex="-1" aria-describedby="question-number">${escape(q.prompt)}</h2>
        </div>
      </div>
      <div class="answers">${choices}</div>
      <div id="feedback" class="feedback" hidden></div>
    </section>`;

  for (const button of app.querySelectorAll('[data-choice]')) {
    button.addEventListener('click', () => answer(Number(button.dataset.choice)));
  }
  enterScreen('question-title');
}

function answer(index) {
  const verdict = session.answer(index);
  if (!verdict) return;

  app.querySelector('#current-score').textContent = session.score;
  app.querySelector('.progress span').style.width = `${(session.index + 1) / ROUND_SIZE * 100}%`;
  app.querySelector('.answers').hidden = true;

  lastReaction = reaction(verdict.correct, lastReaction);
  const feedback = app.querySelector('#feedback');
  feedback.classList.toggle('good', verdict.correct);
  feedback.innerHTML = `
    <h3 tabindex="-1"><span aria-hidden="true">${verdict.correct ? '○' : '×'}</span> ${verdict.correct ? '正解です' : '不正解です'}</h3>
    <p class="correct-answer">答え：${escape(verdict.answer)}</p>
    ${verdict.correct ? '' : `<p class="your-answer">あなたの回答：${escape(session.current.choices[index])}</p>`}
    <div class="fact"><small>お肉の豆知識</small>${escape(verdict.fact)}</div>
    <p class="host-comment">「${escape(lastReaction)}」</p>
    <button id="next" class="primary" type="button">${session.index === ROUND_SIZE - 1 ? '結果発表へ' : '次の問題へ'} <span aria-hidden="true">→</span></button>`;
  feedback.hidden = false;
  app.querySelector('#next').addEventListener('click', () => {
    if (!session.next()) return;
    if (session.finished) showResult(); else showQuestion();
  });

  const heading = feedback.querySelector('h3');
  heading.focus({preventScroll: true});
  heading.scrollIntoView({block: 'nearest', behavior: 'instant'});
  if (verdict.correct) void celebrateCorrect();
}

function showResult() {
  clearPetals();
  gamesLink.hidden = true;
  app.innerHTML = `
    <section class="result-screen" aria-labelledby="result-title">
      <p class="eyebrow">一般おにくクイズ</p>
      <h1 id="result-title" tabindex="-1">結果発表</h1>
      <p class="score">${session.score}<span>点</span></p>
      <p class="breakdown">${ROUND_SIZE}問中<strong>${session.correct}問正解</strong></p>
      ${host('result-host')}
      <p class="result-comment">「${escape(resultMessage(session.score))}」</p>
      <div class="result-actions">
        <a class="link-button share" href="${escape(shareUrl(session.correct))}" target="_blank" rel="noopener noreferrer">Xで結果をシェア ↗</a>
        <button id="retry" class="primary secondary" type="button">もう一度あそぶ →</button>
      </div>
      <a class="back-link" href="../">← ゲーム一覧へ戻る</a>
    </section>`;
  app.querySelector('#retry').addEventListener('click', begin);
  enterScreen('result-title');
}

function applySoundPreference(enabled) {
  soundButton.setAttribute('aria-pressed', String(enabled));
  soundButton.textContent = enabled ? '音：オン' : '音：オフ';
  setSoundEnabled(enabled);
}

document.querySelector('#start').addEventListener('click', begin);
try {
  applySoundPreference(localStorage.getItem(soundPreference) !== 'off');
} catch {
  // Embedded browsers may restrict storage. The toggle still works for this play.
}
soundButton.addEventListener('click', () => {
  const enabled = soundButton.getAttribute('aria-pressed') !== 'true';
  applySoundPreference(enabled);
  try {
    localStorage.setItem(soundPreference, enabled ? 'on' : 'off');
  } catch {
    // The active setting has already been applied.
  }
});
