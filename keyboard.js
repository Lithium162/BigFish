// 保留大键宽度和行错位，不绘制键帽字符。
const rows = [
  'Backquote Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Equal Backspace:2',
  'Tab:1.5 KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight Backslash:1.5',
  'CapsLock:1.8 KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote Enter:2.2',
  'ShiftLeft:2.35 KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period Slash ShiftRight:2.65',
  'ControlLeft:1.2 Fn MetaLeft AltLeft Space:5.6 AltRight ControlRight ArrowLeft ArrowUp ArrowDown ArrowRight'
];
const caps = new Map();
const keyboard = document.querySelector('.keyboard');
for (const line of rows) {
  const row = document.createElement('div');
  row.className = 'key-row';
  for (const token of line.split(' ')) {
    const [code, size] = token.split(':');
    const cap = document.createElement('i');
    if (size) cap.style.setProperty('--size',size);
    row.append(cap);
    caps.set(code,cap);
  }
  keyboard.append(row);
}

// 只显示实体键盘的按压反馈，输入和快捷键仍由原有应用处理。
window.addEventListener('keydown', e => caps.get(e.code)?.classList.add('pressed'));
window.addEventListener('keyup', e => caps.get(e.code)?.classList.remove('pressed'));
window.addEventListener('blur', () => caps.forEach(cap => cap.classList.remove('pressed')));
