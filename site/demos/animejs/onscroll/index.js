import '../example-locale.js';
import { createScope, createLayout, $, stagger, random, onScroll } from '../anime.esm.min.js';

const keywordSet = /^(const|let|var|function|return|if|else|for|while|new|this|true|false|null|undefined|async|await|import|export|from|class|extends)$/;
const tokenRegex = /(['"`])(?:\\.|[^\\])*?\1|[a-zA-Z_$][a-zA-Z0-9_$]*|\s+|[^a-zA-Z_$'"`\s]+/g;

function highlightCode(el) {
  const code = el.textContent;
  const tokens = code.match(tokenRegex) || [];
  const counts = {};
  const content = document.createDocumentFragment();
  tokens.forEach((token, index) => {
    if (/^\s+$/.test(token)) {
      content.append(token);
      return;
    }
    counts[token] = (counts[token] || 0) + 1;
    const span = document.createElement('span');
    span.dataset.layoutId = `${token}-${counts[token]}`;
    span.textContent = token;
    if (/^['"`]/.test(token)) {
      span.className = 'str';
    } else if (/^[a-zA-Z_$]/.test(token)) {
      const isCall = tokens.slice(index + 1).join('').trimStart().startsWith('(');
      span.className = keywordSet.test(token) ? 'kw' : isCall ? 'fn' : 'var';
    } else {
      span.className = 'op';
    }
    content.append(span);
  });
  el.replaceChildren(content);
}

$('code').forEach(highlightCode);

const template = document.querySelector('.container').cloneNode(true);
const scope = createScope().add(() => {
  document.querySelector('.container').replaceWith(template.cloneNode(true));
  const layout = createLayout('.container', {
    duration: 1000,
    ease: 'inOutExpo',
    enterFrom: {
      opacity: 0,
      duration: 1250,
      delay: 300,
    },
    leaveTo: {
      opacity: 0,
      // color: 'var(--white-2)',
      transform: () => `translate(${random(-50, 50)}px, ${random(-200, 200)}px) rotate(${random(-30, 30)}deg)`,
      duration: 750,
      delay: stagger([0, 200], { from: 'random' }),
      ease: 'out(3)'
    }
  });

  layout.record()

  layout.root.classList.toggle('show-animejs')

  layout.animate({
    autoplay: onScroll({
      debug: true,
      sync: true,
      enter: 'top top',
    })
  })
});

let layoutWidth = innerWidth;
let refreshFrame;
window.addEventListener('resize', () => {
  if (innerWidth === layoutWidth) return;
  layoutWidth = innerWidth;
  cancelAnimationFrame(refreshFrame);
  refreshFrame = requestAnimationFrame(() => scope.refresh());
});
