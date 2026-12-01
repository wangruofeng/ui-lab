import { t } from './stage.js';

export function bindDirectionPad(onChange, extraKeys = {}) {
  const held = new Map();
  const keys = {
    w: 'w', a: 'a', s: 's', d: 'd',
    arrowup: 'w', arrowleft: 'a', arrowdown: 's', arrowright: 'd',
    ...extraKeys,
  };
  const sync = () => onChange(new Set(held.values()));
  window.addEventListener('keydown', event => {
    const key = event.key.toLowerCase();
    const button = event.target.closest?.('button');
    const action = button && (key === ' ' || key === 'enter') ? button.dataset.key : keys[key];
    if (!action) return;
    event.preventDefault();
    held.set(key, action);
    sync();
  });
  window.addEventListener('keyup', event => {
    if (held.delete(event.key.toLowerCase())) {
      event.preventDefault();
      sync();
    }
  });
  window.addEventListener('blur', () => { held.clear(); sync(); });

  const labels = { w: t('前进', 'Forward'), a: t('向左', 'Left'), s: t('后退', 'Back'), d: t('向右', 'Right') };
  for (const button of document.querySelectorAll('.touch-tools button[data-key]')) {
    const action = button.dataset.key;
    if (labels[action]) button.setAttribute('aria-label', labels[action]);
    button.addEventListener('pointerdown', event => {
      button.setPointerCapture(event.pointerId);
      held.set(event.pointerId, action);
      sync();
    });
    button.addEventListener('lostpointercapture', event => { held.delete(event.pointerId); sync(); });
  }
}
