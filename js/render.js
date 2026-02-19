import { QUESTIONS } from './data.js';
import { state } from './state.js';
import { makeQuestionScreen } from './screens/question.js';
import { makeEmailScreen } from './screens/email.js';
import { makeResultsScreen } from './screens/results.js';

const appEl = document.getElementById('app');
const stepCounterEl = document.getElementById('step-counter');
const progressFillEl = document.getElementById('progress-top-fill');

function updateHeader() {
  const onQuestionStep = state.step === 0 || state.step === 1;
  stepCounterEl.textContent = onQuestionStep
    ? `${state.step + 1} / ${QUESTIONS.length}`
    : '';
  stepCounterEl.hidden = !onQuestionStep;
  progressFillEl.style.width = `${Math.round((state.step / 3) * 100)}%`;
}

export function render() {
  updateHeader();

  let screen;
  if (state.step === 0 || state.step === 1) {
    screen = makeQuestionScreen(state.step, render);
  } else if (state.step === 2) {
    screen = makeEmailScreen(render);
  } else {
    screen = makeResultsScreen(render);
  }

  appEl.replaceChildren(screen);
}
