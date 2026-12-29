import { MochiView } from './vendor/mochi2d/mochi2d.js';

const button = document.querySelector('.pet');
const desktop = button.closest('#desktop');
const view = new MochiView(button.querySelector('canvas'), {
  look:'off', autoStart:false, fit:1.12, maxPixelRatio:2
});
const fish = await view.load('./assets/live2d/small/small.model3.json');

// 使用运行库的待机呼吸和眨眼，让物理演算跟随头部。点击时由模型动作接管。
let last = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (now-last < 32) return;
  view.advance(Math.min((now-last)/1000, .1));
  last = now;
}
requestAnimationFrame(frame);
button.disabled = false;

desktop.addEventListener('pointermove', e => {
  const box = button.getBoundingClientRect();
  if (!box.width) return;
  const x = (e.clientX-box.left)/box.width - .5;
  const y = .36 - (e.clientY-box.top)/box.height;
  fish.lookAt(.62*Math.tanh(x), .55*Math.tanh(y*1.5));
});
desktop.addEventListener('pointerleave', () => fish.stopLooking());

let action = 0;
button.onclick = async () => {
  if (button.ariaBusy === 'true') return;
  button.ariaBusy = 'true';
  try {
    const motion = await fish.startMotion('Touch', action, {fadeIn:.12, fadeOut:.12});
    await motion.ended;
    action = 1-action;
  } finally {
    fish.resetParameters();
    button.ariaBusy = 'false';
  }
};
