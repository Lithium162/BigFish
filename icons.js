// 桌面及任务栏的矢量图标，使用本地路径，断网也能显示。
const glyphs = {
  minus: '<path d="M5 12h14"/>',
  max: '<rect x="5" y="5" width="14" height="14" rx="1.5"/>',
  restore: '<rect x="4" y="8" width="12" height="12" rx="1"/><path d="M8 8V4h12v12h-4"/>',
  wifi: '<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M8.5 15.5a5.5 5.5 0 0 1 7 0"/><circle cx="12" cy="19" r=".8" fill="currentColor"/>',
  volume: '<path d="M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q6 7 0 14"/>',
  start: '<g fill="currentColor" stroke="none"><rect x="2" y="2" width="9" height="9" rx="2"/><rect x="13" y="2" width="9" height="9" rx="2"/><rect x="2" y="13" width="9" height="9" rx="2"/><rect x="13" y="13" width="9" height="9" rx="2"/></g>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  date: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 14h2m4 0h2m-8 3h2"/>',
  bolt: '<path d="M14 2 4 14h7l-1 8 10-13h-7Z" fill="currentColor"/>',
  wallet: '<path d="M20 8V7H5a2 2 0 0 1 0-4h12v4M3 5v13q0 2 2 2h15v-4"/><path d="M21 11h-5a2 2 0 0 0 0 5h5Z"/>',
  tech: '<path d="m7 6-6 6 6 6M17 6l6 6-6 6m-3-14-4 16"/>',
  book: '<path d="M12 6Q8 3 2 4v14q6-1 10 2 4-3 10-2V4q-6-1-10 2v14"/>',
  mood: '<path d="M12 21 3.6 12C-2 5 7 0 12 7c5-7 14-2 8.4 5Z" fill="currentColor"/>',
  left: '<path d="m15 6-6 6 6 6"/>', right: '<path d="m9 6 6 6-6 6"/>',
  next: '<path d="m5 6 6 6-6 6m8-12 6 6-6 6"/>',
  back: '<path d="M9 4 3 10l6 6M3 10h12a6 6 0 0 1 0 12" transform="translate(0 -1)"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  tick: '<path d="m4 12 5 5L20 6"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>'
};
function svg(body, size, line) {
  return '<svg viewBox="0 0 '+size+' '+size+'" fill="none" stroke="currentColor" stroke-width="'+line+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+body+'</svg>';
}
function icon(name) { return svg(glyphs[name],24,1.9); }

const linear = [
  '<path d="M31 9C16 9 6 18 6 31q0 10 9 16l-3 10 14-6c17 3 31-6 31-20C57 18 46 9 31 9Z"/><path d="M20 27h23M20 35h14"/>',
  '<circle cx="32" cy="32" r="25"/><ellipse cx="32" cy="32" rx="11" ry="25"/><path d="M7 32h50M12 17q20 9 40 0M12 47q20-9 40 0"/>',
  '<path d="M14 10h36l-4 6c14 11 14 28 0 38H18C4 44 4 27 18 16Z"/><path d="M10 27c16-8 26 8 44 0"/><path d="M36 39q-9 10-17 0 8-10 17 0l7-5v10Z"/>',
  '<rect x="8" y="12" width="48" height="44" rx="6"/><path d="M8 25h48M20 7v10M44 7v10M20 36h4m6 0h4m6 0h4M20 45h4m6 0h4"/>'
];
const paper = [
  `<g transform="rotate(-7 32 32)">
   <path fill="#e7d9bb" d="M6 15h52v37H6Z"/><path fill="#faf0d9" d="m6 50 24-21h4l24 21Z"/>
   <path fill="#fff4d9" d="m6 15 26 22 26-22Z"/><path stroke="#ac754d" stroke-dasharray="2 2" d="m9 15 23 19 23-19M9 48h46"/>
   <circle cx="32" cy="35" r="8.5" fill="#b43c27"/><circle cx="32" cy="35" r="6" stroke="#ed9b68"/>
   <path fill="#ffdfaf" stroke="none" d="M35 35q-4-5-8 0 4 5 8 0l3 2v-4Z"/></g>`,
  `<path fill="#997445" d="M29 46h5v9l11 3H18l11-3Z"/>
   <g transform="rotate(25 32 30)"><circle cx="32" cy="28" r="20.5" fill="#85aaa3"/>
   <path fill="#f0deb0" stroke-width=".9" d="m14 18 5-6 10-4 11 2-7 3 2 3-6 5-2 6-5-1 1 4 7 3 3 5-5 9-4-4v-7l-4-5-2-9Z M52 25l-7-3-6 6 2 6 4 1 1 6 5-8Z"/>
   <path stroke-width=".65" d="M12 28h40M15 18q18 5 34 0M15 38q18-5 34 0"/><ellipse cx="32" cy="28" rx="10" ry="20" stroke-width=".65"/>
   <path d="M32 3a25 25 0 0 0 0 50M32 2v5m0 42v5" stroke-width="2.5"/></g>`,
  `<path d="M16 13h32C65 32 56 49 46 55H18C7 49-1 32 16 13Z" fill="#f8f0d9"/>
   <path d="M9 27c16-6 31 7 46-1 4 10-2 23-10 27H19Q6 44 9 27Z" stroke="#527975" fill="#aac7bc"/>
   <path d="M16 16q16 4 32 0M18 55h28v3H18Z"/><rect x="12" y="9" width="40" height="5" rx="2.5" fill="#e6cf9e"/>
   <path fill="#ca4e2d" stroke="#9a3a24" d="M35 38Q24 24 17 39q8 10 18 1 6 8 13 5l-6-6 6-9q-9 0-13 8Z"/><circle cx="22" cy="37" r="1" fill="currentColor"/><path d="M12 34q-1 6 4 11" stroke="#fff7dd" stroke-width="2.5"/>
   <circle cx="24" cy="26" r="2" stroke="#517873"/>`,
  `<path fill="#cdad7b" d="M8 12h48v45H8Z"/>
   <path fill="#fff4d9" d="M8 12h48v33L45 54H8Z"/><path fill="#cfb690" d="M45 54v-9h11Z"/>
   <path fill="#ba4732" d="M8 12h48v12H8Z"/><path stroke-width="3" d="M19 7v9M45 7v9"/>
   <text x="32" y="47" fill="#403932" stroke="none" text-anchor="middle" font-family="Georgia" font-size="25" font-weight="bold">15</text>`
];

// 晴空云朵的快捷方式。聊天气泡、行星、鱼缸和台历各自保留识别色。
const cute = [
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
   <text x="32" y="48" fill="#254361" text-anchor="middle" font-family="Arial" font-size="25" font-weight="bold">15</text>`
];

// 低分辨率像素图标
const pixels = [
  ['....########....','..##wwwwwwww##..','.#wwwwwwwwwwww#.','.#wwwwwwwwwwww#.','#wwwwwwwwwwwwww#','#www##wwww##www#','#www##wwww##www#','#wwppwwwwwwppww#','#wwwww####wwwww#','.#wwwwwwwwwwww#.','.#wbbbbbbbbbbw#.','..##bbbbbbbb##..','...#bbb#####....','...#bb#.........','...#b#..........','...##...........'],
  ['.....######.....','...##wggggg##...','..#wwwwggbbbb#..','.#wgwgggbbbbbg#.','.#wggbbbbbgggg#.','#bwgggbbbgggggg#','#bbgggbbbbggggg#','#bbbgggbbbbbbgg#','#bbbggggbbbbbgg#','#dbbbgggbbbbbbb#','#ddbbggbbbbbbbg#','.#dbbggbbbbbbg#.','.#ddbbbbbbbbbg#.','..#dddbbbbbb#...','...##dddddd##...','.....######.....'],
  ['..############..','..#wwbbbbbbbb#..','...##########...','..#wwwwwwwwww#..','.#wwwbbbbbbbbw#.','.#wbbbbbbbbbbb#.','#bwbbbbrrrrbbbr#','#bwbbbryyyyrryr#','#bwbbry#yyyrbyr#','#bbbbryyyyyrryr#','#bbbbbrrrrrbbbr#','.#bbbbbbbbbbbb#.','.#dbbbbbbbbbbd#.','..#ddbbbbbbdd#..','...##########...','................'],
  ['...##......##...','..#ww#....#ww#..','###ww######ww###','#rr##rrrrrr##rr#','#rrrrrrrrrrrrrr#','################','#wwwwwwwwwwwwww#','#www##ww####www#','#ww###ww#wwwwww#','#www##ww####www#','#www##wwwww#www#','#www##wwwww#www#','#www##ww####www#','#wwwwwwwwwwwwww#','#bbbbbbbbbbbbbb#','################']
];
function appArt(index, theme) {
  if (theme === 'paper') return svg(paper[index],64,1.6);
  if (theme === 'cute') return svg(cute[index],64,0);
  if (theme === 'pixel') {
    const palette = {'#':'#271f49',w:'#fff4df',r:'#fc7865',g:'#64eac4',y:'#ffca65',b:'#80c6ff',d:'#7673e1',p:'#ffb0aa'};
    let cells = '';
    pixels[index].forEach((row,y) => [...row].forEach((c,x) => {
      if (c !== '.') cells += '<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+palette[c]+'"/>';
    }));
    return svg(cells,16,0);
  }
  return svg(linear[index],64,theme === 'minimal' ? 3.4 : 2.5);
}
