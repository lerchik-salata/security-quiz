import { QUESTIONS } from '../data.js';
import { state, resetState } from '../state.js';
import { el } from '../utils.js';

export function makeResultsScreen(rerender) {
  const correctCount = state.answers.filter(
    (ans, i) => ans === QUESTIONS[i].correct,
  ).length;

  const titles = ['Keep learning — try again!', 'Not bad!', 'Perfect score! 🎉'];
  const title = titles[correctCount] ?? titles[0];

  const resultItems = QUESTIONS.map((q, i) => {
    const ans = state.answers[i];
    const isCorrect = ans === q.correct;

    return el('div', { class: `result-item ${isCorrect ? 'correct' : 'incorrect'}` },
      el('div', { class: 'result-q' }, q.text),
      el('div', { class: 'result-a' },
        el('span', { class: 'result-icon' }, isCorrect ? '✓' : '✗'),
        `Your answer: `,
        el('strong', {}, q.options[ans]),
        isCorrect ? null : el('span', { class: 'correct-hint' },
          `Correct answer: `, el('strong', {}, q.options[q.correct]),
        ),
      ),
    );
  });

  const resetBtn = el('button', { class: 'btn btn-ghost' }, 'Retake the quiz');
  resetBtn.addEventListener('click', () => {
    resetState();
    rerender();
  });

  return el('div', { class: 'slide-in screen-card' },
    el('div', { class: 'results-hero' },
      el('div', { class: 'score-ring' },
        el('span', { class: 'score-num' }, String(correctCount)),
        el('span', { class: 'score-denom' }, `/${QUESTIONS.length}`),
      ),
      el('h2', { class: 'results-heading' }, title),
    ),
    el('div', { class: 'results-email-row' },
      el('span', { class: 'results-email-label' }, 'Email'),
      el('span', { class: 'results-email-val' }, state.email),
    ),
    el('div', { class: 'results-list' }, ...resultItems),
    resetBtn,
  );
}
