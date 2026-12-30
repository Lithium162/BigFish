async function startDesktopPet() {
  const button = document.querySelector('.surface > .pet');
  const desktop = button.closest('#desktop');
  const view = new MochiView(button.querySelector('canvas'), {
    look:'off', autoStart:false, fit:1.12, maxPixelRatio:2
  });
  const bytes = Uint8Array.fromBase64
    ? Uint8Array.fromBase64(desktopPetArchive)
    : Uint8Array.from(atob(desktopPetArchive), c => c.charCodeAt(0));
  const fish = await view.load(new Blob([bytes], {type:'application/zip'}));
  button.disabled = false;

  // 画布始终留在桌面。窗口覆盖桌面后暂停，返回时接着播放。
  let last = 0, frameId;
  function frame(now) {
    frameId = requestAnimationFrame(frame);
    if (now-last < 32) return;
    view.advance(Math.min((now-last)/1000, .1));
    last = now;
  }
  const visibility = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frameId);
    if (entry.isIntersecting) {
      last = 0;
      frameId = requestAnimationFrame(frame);
    } else {
      fish.stopLooking();
    }
  });
  visibility.observe(button);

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
}

startDesktopPet().catch(error => console.warn('桌面小肥鱼加载失败', error));
