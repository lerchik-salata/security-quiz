import { QUESTIONS } from '../data.js';
import { state, saveState } from '../state.js';
import { el } from '../utils.js';

const LETTERS = ['A', 'B', 'C', 'D'];

export function makeQuestionScreen(qi, rerender) {
  const q = QUESTIONS[qi];
  const selected = state.answers[qi];
  const answered = selected !== null;

  const optionBtns = q.options.map((opt, idx) => {
    let cls = 'option-btn';
    if (answered && idx === q.correct) cls += ' correct';
    if (answered && idx === selected && idx !== q.correct) cls += ' incorrect';

    const letter = el('span', { class: 'option-letter' }, LETTERS[idx]);
    const btn = el('button', { class: cls, disabled: answered }, letter, opt);

    if (!answered) {
      btn.addEventListener('click', () => {
        state.answers[qi] = idx;
        saveState();
        rerender();
      });
    }

    return btn;
  });

  const children = [
    el('div', { class: 'q-label' }, `Question ${qi + 1} of ${QUESTIONS.length}`),
    el('h2', { class: 'q-title' }, q.text),
    el('div', { class: 'options' }, ...optionBtns),
  ];

  if (answered) {
    const isCorrect = selected === q.correct;

    const feedback = el('div',
      { class: `feedback ${isCorrect ? 'feedback-correct' : 'feedback-incorrect'}` },
      isCorrect
        ? '✓ Correct!'
        : `✗ Incorrect! Right answer: ${q.options[q.correct]}`,
    );

    const nextBtn = el('button', { class: 'btn btn-primary' },
      qi < QUESTIONS.length - 1 ? 'Next question →' : 'Continue →',
    );
    nextBtn.addEventListener('click', () => {
      state.step++;
      saveState();
      rerender();
    });

    children.push(el('div', { class: 'q-footer' }, feedback, nextBtn));
  }

  return el('div', { class: 'slide-in screen-card' }, ...children);
}
