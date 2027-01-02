// 桌面及任务栏的矢量图标，使用本地路径，断网也能显示。
const glyphs = {
  music:'<path d="M9 17V5l12-2v12M9 9l12-2"/><ellipse cx="6" cy="17" rx="3" ry="2.5"/><ellipse cx="18" cy="15" rx="3" ry="2.5"/>',
  pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',
  startMusic:'<path fill="currentColor" d="M6 4v16l14-8Z"/>',
  nextSong:'<path fill="currentColor" d="M5 5v14l11-7Z"/><path d="M19 5v14"/>',
  repeat:'<path d="M3 11V9q0-4 4-4h13l-3-3m3 3-3 3M21 13v2q0 4-4 4H4l3 3m-3-3 3-3"/>' ,
  gamepad: '<path d="M8 6h8q4 0 5 6l1 6q-1 4-6-2H8q-5 6-6 2l1-6q1-6 5-6ZM6 11h4M8 9v4m7-2h.1m2.5 2h.1"/>',
  tune: '<path d="M3 6h4m4 0h10M3 12h11m4 0h3M3 18h3m4 0h11"/><circle cx="9" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
  plugin: '<path d="M4 4h6a3 3 0 1 1 6 0h4v6a3 3 0 1 1 0 6v4H4v-6a3 3 0 1 0 0-6Z"/>',
  wifi: '<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M8.5 15.5a5.5 5.5 0 0 1 7 0"/><circle cx="12" cy="19" r=".8" fill="currentColor"/>',
  volume: '<path d="M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q6 7 0 14"/>',
  start: '<g fill="currentColor" stroke="none"><rect x="2" y="2" width="9" height="9" rx="2"/><rect x="13" y="2" width="9" height="9" rx="2"/><rect x="2" y="13" width="9" height="9" rx="2"/><rect x="13" y="13" width="9" height="9" rx="2"/></g>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  date: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 14h2m4 0h2m-8 3h2"/>',
  bolt: '<path d="M14 2 4 14h7l-1 8 10-13h-7Z" fill="currentColor"/>',
  tech: '<path d="m7 6-6 6 6 6M17 6l6 6-6 6m-3-14-4 16"/>',
  book: '<path d="M12 6Q8 3 2 4v14q6-1 10 2 4-3 10-2V4q-6-1-10 2v14"/>',
  bulb: '<path d="M8 16c0-3-3-3-3-8a7 7 0 0 1 14 0c0 5-3 5-3 8Z M9 19h6m-5 3h4M12 16v-6l-2-2m2 2 2-2"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 9v1m8-1v1M7 14q5 7 10 0"/>',
  mood: '<path d="M12 21 3.6 12C-2 5 7 0 12 7c5-7 14-2 8.4 5Z" fill="currentColor"/>',
  back: '<path d="m9 5-6 6 6 6M3 11h12a5 5 0 0 1 0 10h-2"/>',
  next: '<path d="m5 6 6 6-6 6m8-12 6 6-6 6"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>'
};
function svg(body, size, line) {
  return '<svg viewBox="0 0 '+size+' '+size+'" fill="none" stroke="currentColor" stroke-width="'+line+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+body+'</svg>';
}
function icon(name) { return svg(glyphs[name],24,1.9); }

// 晴空云朵的快捷方式。聊天气泡、行星、鱼缸和台历各自保留识别色。
const appIcons = [
  `<path fill="#1865de" d="M33 7C-2 7-5 46 13 51l-3 9 15-5C68 61 72 7 33 7Z"/>
   <path fill="url(#chatBlue)" d="M32 5C0 4-6 40 14 48l-2 9 13-6C66 57 71 5 32 5Z"/>
   <path d="M11 20q8-13 23-12" stroke="#a0efff" stroke-width="2"/>
   <g fill="#fff"><ellipse cx="24" cy="27" rx="3" ry="5"/><ellipse cx="40" cy="27" rx="3" ry="5"/></g>
   <path d="M27 36q5 5 10 0" stroke="white" stroke-width="3"/>`,
  `<circle cx="32" cy="32" r="25" fill="url(#planet)"/>
   <path d="M10 30Q18 7 44 13Q20 1 10 30Z" fill="#c7ffff"/>
   <path d="M11 28C-12 58 31 43 49 30 65 19 59 16 52 17C83 11 48 48 11 51Q-8 52 11 28" fill="#fff"/>
   <path d="m45 6 2.5 6L54 15l-6.5 2.5L45 24l-3-6.5-6-2.5 6-3Z" fill="#ffe384"/>`,
  `<path fill="url(#bowl)" stroke="#efffff" stroke-width="2.3" d="M16 12h32c16 14 12 34-2 43H18C2 46 2 25 16 12Z"/>
   <path fill="#249bee" d="M8 31q10-6 23-2t25-1q1 16-11 25H19Q7 44 8 31Z"/>
   <rect x="12" y="7" width="40" height="7" rx="3.5" fill="white"/>
   <path fill="#ffaf52" d="M38 37q11-12 11-4v10q0 5-11-2c-4 12-21 8-21-2s17-16 21-2Z"/>
   <circle cx="24" cy="37" r="1.8" fill="#52332b"/><path d="M14 29l3-6" stroke="white" stroke-width="4"/>
   <circle cx="27" cy="25" r="2.2" fill="white"/><circle cx="33" cy="20" r="1.5" fill="white"/>`,
  `<rect x="6" y="10" width="52" height="48" rx="10" fill="#d3e1f2"/>
   <rect x="6" y="8" width="52" height="47" rx="10" fill="#fff"/>
   <path d="M6 23v-5q0-10 10-10h32q10 0 10 10v5Z" fill="#ff6c6c"/>
   <path d="M19 6v8M45 6v8" stroke="#fff" stroke-width="4"/>
   <text x="32" y="48" fill="#254361" text-anchor="middle" font-size="25" font-weight="bold">15</text>`,
  `<rect x="5" y="5" width="54" height="54" rx="15" fill="#7854d1"/><rect x="5" y="4" width="54" height="51" rx="15" fill="#aa8bff"/>
  <circle cx="32" cy="30" r="21" fill="#39366d"/><circle cx="32" cy="30" r="16" stroke="#655999" stroke-width="2"/>
  <path fill="white" d="M27 20l16-3v17a6 5 0 1 1-4-5v-6l-9 2v12a6 5 0 1 1-4-5Z"/>`
];

function appArt(index) { return svg(appIcons[index],64,0); }
