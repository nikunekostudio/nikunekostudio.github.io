export const ROUND_SIZE = 20;
export const GAME_URL = 'https://nikuneko.com/games/oniku-quiz/';
export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
export class QuizSession {
  constructor(bank, random = Math.random) {
    if (bank.length < ROUND_SIZE) throw new Error('Not enough questions');
    this.round = shuffle(bank, random).slice(0, ROUND_SIZE).map(q => ({...q, choices: shuffle(q.choices, random)}));
    this.index = 0;
    this.correct = 0;
    this.answered = false;
    this.finished = false;
  }
  get current() { return this.round[this.index]; }
  get score() { return this.correct * 5; }
  answer(choiceIndex) {
    if (this.answered || this.finished || !Number.isInteger(choiceIndex) || choiceIndex < 0 || choiceIndex > 3) return null;
    this.answered = true;
    const correct = this.current.choices[choiceIndex] === this.current.answer;
    if (correct) this.correct++;
    return {correct, answer: this.current.answer, fact: this.current.fact};
  }
  next() {
    if (!this.answered || this.finished) return false;
    if (this.index === ROUND_SIZE - 1) this.finished = true;
    else { this.index++; this.answered = false; }
    return true;
  }
}
export function resultMessage(score) {
  if (score === 100) return 'もう出す側に来てほしい';
  if (score >= 85) return '次の焼肉、メニューの解説をお願い';
  if (score >= 65) return 'その知識、注文するときにちょっと自慢できる';
  if (score >= 40) return 'おいしい名前、いくつか覚えて帰ろう';
  return '伸びしろは、まだまだ大盛りです';
}
export function shareText(correct) {
  return `🥩 一般おにくクイズで${correct * 5}点！【20問中${correct}問正解】\nあなたは何点とれる？\n#一般おにくクイズ\n${GAME_URL}`;
}
export function shareUrl(correct) { return `https://twitter.com/intent/tweet?${new URLSearchParams({text: shareText(correct)})}`; }
export function reaction(correct, previous, random = Math.random) {
  const lines = correct
    ? ['正解。焼肉屋で使える知識が増えたね', '正解。メニューを見るのが少し楽しくなるね', 'そのとおり。今のはいい一口でした', '正解です。司会、ちょっと感心しています']
    : ['おしい。これは名前だけだと難しい', 'なるほど。正しい答えも、ここで覚えていこう', 'これは紛らわしいね。次の注文で思い出そう', '大丈夫。おいしい知識を一つ持ち帰ろう'];
  const available = lines.filter(line => line !== previous);
  return available[Math.floor(random() * available.length)];
}
