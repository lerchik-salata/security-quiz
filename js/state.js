import { STORAGE_KEY, QUESTIONS } from './data.js';

const DEFAULT_STATE = {
  step: 0,
  answers: new Array(QUESTIONS.length).fill(null),
  email: '',
};

export let state = structuredClone(DEFAULT_STATE);

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) state = JSON.parse(raw);
  } catch {
    state = structuredClone(DEFAULT_STATE);
  }
}

export function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetState() {
  state = structuredClone(DEFAULT_STATE);
  saveState();
}
