import { loadState, resetState } from './state.js';
import { render } from './render.js';

loadState();
render();

document.querySelector('.logo').addEventListener('click', () => {
  resetState();
  render();
});
