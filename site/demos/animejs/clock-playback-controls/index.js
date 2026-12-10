import { connectPlaybackTimeline } from "../../../app/playback-timeline.js";
import { connectRangeControl } from "../../../app/range-control.js";
import '../example-locale.js';
import { createTimeline, utils, cubicBezier } from '../anime.esm.min.js';

const [ $digitalClock ] = utils.$('#digital');

const s = 1000;
const m = 60*s;
const h = 60*m;
const oneday = h * 24;

const masterTL = createTimeline({ defaults: { ease: 'linear' }, autoplay: false });

[h * 10, h, 0, m * 10, m, 0, s * 10, s, 0, 100, 10].forEach(d => {
  const $el = document.createElement('div');
  $digitalClock.appendChild($el);
  $el.classList.add('slot');
  if (!d) {
    $el.classList.add('colon');
    $el.textContent = ':';
  } else {
    $el.classList.add('numbers');
    for (let i = 0; i < 10; i++) {
      const $num = document.createElement('div');
      $num.textContent = `${i}`;
      const angle = i * 36;
      const a = utils.degToRad(angle);
      utils.set($num, {
        translateY: -3 * Math.sin(a) + 'ch',
        z: 3 * Math.cos(a) + 'ch',
        rotateX: angle,
      });
      $el.appendChild($num);
    }
    const canStop = d > 100;
    const ease = canStop ? cubicBezier(1,0,.6,1.2) : 'linear';
    const duration = canStop ? 650 : d;
    const position = `+=${canStop ? d - 650 : 0}`;
    const numTL = createTimeline({ defaults: { ease }, loop: true });
    const t = d === h*10 ? 4 : d === h ? 25 : d === m*10 || d === s*10 ? 7 : 11;
    for (let i = 1; i < t; i++) {
      const rotateX = -((i * 36) + (i === t - 1 ? (360 - i * 36) : 0));
      numTL.add($el, { rotateX, duration }, d === h*10 && i === t - 1 ? '+=' + ((h * 4) - 650) : position);
    }
    masterTL.sync(numTL, 0);
  }
});

masterTL.duration = oneday;
masterTL.iterationDuration = oneday;

const getNow = () => new Date().getTime() % oneday;

const timeRange = document.querySelector('#currentTime-range');
const speedRange = document.querySelector('#speed-range');
const play = document.querySelector('#play');
const english = document.documentElement.lang === 'en';
const syncProgress = connectPlaybackTimeline(timeRange);
const syncSpeed = connectRangeControl(speedRange);

function updateClock() {
  const time = Math.round(masterTL.currentTime);
  const parts = [Math.floor(time / h), Math.floor(time / m) % 60, Math.floor(time / s) % 60];
  syncProgress(time, parts.map(part => String(part).padStart(2, '0')).join(':'));
}

function updatePlayback() {
  play.textContent = masterTL.paused ? (english ? 'Play' : '播放') : (english ? 'Pause' : '暂停');
}

function setSpeed(value) {
  masterTL.speed = value;
  speedRange.value = value;
  syncSpeed();
  document.querySelector('#speed-value').value = value + '×';
  for (const button of document.querySelectorAll('[data-speed]')) {
    button.setAttribute('aria-pressed', String(Number(button.dataset.speed) === value));
  }
}

masterTL.onUpdate = updateClock;
masterTL.onComplete = updatePlayback;
masterTL.seek(getNow());
updateClock();
setSpeed(1);
play.onclick = () => {
  if (masterTL.paused) masterTL.resume();
  else masterTL.pause();
  updatePlayback();
};

for (const button of document.querySelectorAll('.actions button')) {
  button.onclick = () => {
    if (button.dataset.speed) setSpeed(Number(button.dataset.speed));
    else if (button.id === 'seek') masterTL.seek(getNow());
    else if (button.id === 'forward') masterTL.play();
    else masterTL[button.id]();
    updateClock();
    updatePlayback();
  };
}
speedRange.oninput = () => setSpeed(speedRange.valueAsNumber);
timeRange.oninput = () => {
  masterTL.seek(timeRange.valueAsNumber);
  updateClock();
  updatePlayback();
};
