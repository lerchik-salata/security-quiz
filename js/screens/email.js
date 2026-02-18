import { state, saveState } from '../state.js';
import { el, isValidEmail } from '../utils.js';

export function makeEmailScreen(rerender) {
  const errorSpan = el('span', { class: 'form-error' });

  const input = el('input', {
    class: 'form-input',
    type: 'email',
    id: 'email-input',
    placeholder: 'you@example.com',
    value: state.email,
    autocomplete: 'email',
  });

  const submitBtn = el('button', { class: 'btn btn-primary' }, 'See my results →');

  function validate() {
    const val = input.value.trim();
    if (!val) {
      input.classList.add('input-error');
      errorSpan.textContent = 'Please enter your email address.';
      return false;
    }
    if (!isValidEmail(val)) {
      input.classList.add('input-error');
      errorSpan.textContent = 'Invalid email address. Please check the format.';
      return false;
    }
    input.classList.remove('input-error');
    errorSpan.textContent = '';
    return true;
  }

  input.addEventListener('input', () => {
    state.email = input.value;
    saveState();
    if (errorSpan.textContent) validate();
  });

  submitBtn.addEventListener('click', () => {
    if (!validate()) return;
    state.email = input.value.trim();
    state.step = 3;
    saveState();
    rerender();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submitBtn.click();
  });

  requestAnimationFrame(() => input.focus());

  return el('div', { class: 'slide-in screen-card' },
    el('h2', { class: 'screen-title' }, 'Enter your email'),
    el('div', { class: 'form-group' },
      el('label', { class: 'form-label', for: 'email-input' }, 'Email address'),
      input,
      errorSpan,
    ),
    submitBtn,
  );
}
