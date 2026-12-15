// Mirror Harbor — game logic: levels, timer, score, combo, hints, sound, confetti.
'use strict';
const $ = id => document.getElementById(id);
const cvL = $('cvL'), cvR = $('cvR');
let level = 0, found = new Set(), score = 0, misses = 0, hints = 3, combo = 0;
let timeLeft = 0, timer = null, playing = false, soundOn = true, audio = null;
let hintPulse = null, shakeUntil = 0, confetti = [], marks = [];

function beep(freq, dur, type, vol, when) {
  if (!soundOn) return;
  audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  const t = audio.currentTime + (when || 0);
  const o = audio.createOscillator(), g = audio.createGain();
  o.type = type || 'sine'; o.frequency.value = freq;
  g.gain.setValueAtTime(vol || .12, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dur);
}
const sfx = {
  good() { beep(880, .14, 'sine', .14); beep(1318, .2, 'sine', .12, .09); },
  bad() { beep(180, .22, 'sawtooth', .07); },
  hint() { beep(660, .15, 'triangle', .12); beep(990, .18, 'triangle', .1, .1); },
  win() { [523, 659, 784, 1046, 1318].forEach((f, i) => beep(f, .3, 'triangle', .13, i * .12)); },
  lose() { [392, 330, 262].forEach((f, i) => beep(f, .3, 'triangle', .11, i * .16)); }
};

function fmt(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
function cur() { return LEVELS[level]; }

function render() {
  const shake = Date.now() < shakeUntil ? (Math.random() - .5) * 8 : 0;
  [[cvL, 0], [cvR, 1]].forEach(([cv, v]) => {
    const c = cv.getContext('2d');
    c.save(); c.translate(shake, 0);
    cur().draw(c, v);
    found.forEach(i => {
      const d = cur().diffs[i];
      c.strokeStyle = '#7ee08a'; c.lineWidth = 4;
      c.beginPath(); c.arc(d.x, d.y, d.r, 0, 7); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.6;
      c.beginPath(); c.arc(d.x, d.y, d.r + 4, 0, 7); c.stroke();
      c.fillStyle = '#7ee08a'; c.font = 'bold 17px Georgia';
      c.fillText('✓', d.x + d.r - 6, d.y - d.r + 4);
    });
    if (hintPulse && Date.now() < hintPulse.until) {
      const d = cur().diffs[hintPulse.i];
      const p = 1 + Math.sin(Date.now() / 90) * .25;
      c.strokeStyle = '#ffd23e'; c.lineWidth = 4; c.setLineDash([8, 6]);
      c.beginPath(); c.arc(d.x, d.y, d.r * p + 8, 0, 7); c.stroke(); c.setLineDash([]);
    }
    marks = marks.filter(m => Date.now() - m.t < 700);
    marks.forEach(m => {
      c.strokeStyle = '#ff5a5a'; c.lineWidth = 4;
      const s = 11;
      line(c, m.x - s, m.y - s, m.x + s, m.y + s, '#ff5a5a', 4);
      line(c, m.x + s, m.y - s, m.x - s, m.y + s, '#ff5a5a', 4);
    });
    confetti.forEach(p => { c.fillStyle = p.col; c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.fillRect(-4, -2, 8, 4); c.restore(); });
    c.restore();
  });
  $('remainN').textContent = cur().diffs.length - found.size;
  $('score').textContent = score;
  $('miss').textContent = misses;
  $('hints').textContent = hints;
  $('time').textContent = fmt(Math.max(0, timeLeft));
  $('levelPill').innerHTML = 'Level <b>' + (level + 1) + ' · ' + cur().name + '</b>';
  $('dots').innerHTML = cur().diffs.map((_, i) => '<span class="dot' + (found.has(i) ? ' on' : '') + '"></span>').join('');
  $('hintBtn').disabled = !playing || hints <= 0;
}
function loop() {
  confetti = confetti.filter(p => p.y < 420);
  confetti.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .12; p.rot += p.vr; });
  render();
  if (confetti.length || (hintPulse && Date.now() < hintPulse.until) || marks.length || Date.now() < shakeUntil)
    requestAnimationFrame(loop);
}
function burst() {
  const cols = ['#ffd23e', '#e2543e', '#3ec6e2', '#7ee08a', '#f28bb4'];
  for (let i = 0; i < 130; i++) confetti.push({
    x: Math.random() * 560, y: -10 - Math.random() * 90,
    vx: (Math.random() - .5) * 2.4, vy: 1 + Math.random() * 2.6,
    rot: Math.random() * 7, vr: (Math.random() - .5) * .3, col: cols[i % 5] });
  requestAnimationFrame(loop);
}
function say(t) { $('msg').textContent = t; }

function startLevel(n, keepScore) {
  level = n; found = new Set(); misses = 0; combo = 0; marks = []; confetti = []; hintPulse = null;
  if (!keepScore) { score = 0; hints = 3; }
  timeLeft = cur().time; playing = true;
  $('nextBtn').disabled = true;
  $('nextBtn').textContent = level === LEVELS.length - 1 ? '🏆 Finish' : 'Next level ▶';
  clearInterval(timer);
  timer = setInterval(() => {
    if (!playing) return;
    timeLeft--; render();
    if (timeLeft <= 0) endLevel(false, '⏰ Time up! ' + (cur().diffs.length - found.size) + ' differences stayed hidden.');
  }, 1000);
  say('Level ' + (level + 1) + ': ' + cur().name + ' — find all ' + cur().diffs.length + ' differences!');
  render();
}
function endLevel(won, text) {
  playing = false; clearInterval(timer);
  if (won) {
    const bonus = timeLeft * 2 + (misses === 0 ? 150 : 0);
    score += bonus; sfx.win(); burst();
    say('🎉 ' + text + ' Time bonus +' + bonus + (misses === 0 ? ' (flawless!)' : '') + '. Score ' + score + '.');
    $('nextBtn').disabled = false;
  } else { sfx.lose(); say(text + ' Press Restart to try again.'); }
  render();
}
function clickAt(x, y) {
  if (!playing) return;
  const i = cur().diffs.findIndex((d, idx) => !found.has(idx) && Math.hypot(x - d.x, y - d.y) <= d.r + 6);
  if (i >= 0) {
    found.add(i); combo++;
    const gain = 100 + (combo - 1) * 25;
    score += gain; sfx.good();
    say('✓ ' + cur().diffs[i].label + '! +' + gain + (combo > 1 ? ' (combo x' + combo + ')' : '') +
        ' — ' + (cur().diffs.length - found.size) + ' to go.');
    if (found.size === cur().diffs.length)
      endLevel(true, level === LEVELS.length - 1 ? 'You cleared Mirror Harbor!' : cur().name + ' complete!');
  } else {
    misses++; combo = 0; score = Math.max(0, score - 30);
    marks.push({ x, y, t: Date.now() }); shakeUntil = Date.now() + 260; sfx.bad();
    say('✗ Not a difference. −30 points, ' + (5 - misses) + ' misses left.');
    if (misses >= 5) endLevel(false, '💥 Five misses — the painter wins this round.');
  }
  render(); requestAnimationFrame(loop);
}
function useHint() {
  if (!playing || hints <= 0) return;
  const left = cur().diffs.map((_, i) => i).filter(i => !found.has(i));
  if (!left.length) return;
  hints--; score = Math.max(0, score - 50);
  hintPulse = { i: left[Math.floor(Math.random() * left.length)], until: Date.now() + 2400 };
  sfx.hint(); say('💡 Look inside the dashed circle… (−50)');
  render(); requestAnimationFrame(loop);
}
[cvL, cvR].forEach(cv => cv.addEventListener('click', e => {
  const r = cv.getBoundingClientRect();
  clickAt((e.clientX - r.left) * 560 / r.width, (e.clientY - r.top) * 400 / r.height);
}));
$('hintBtn').onclick = useHint;
$('restartBtn').onclick = () => startLevel(level, true);
$('nextBtn').onclick = () => {
  if (level < LEVELS.length - 1) startLevel(level + 1, true);
  else { say('🏆 Final score ' + score + ' — thanks for playing Mirror Harbor! Restarting…'); startLevel(0, false); }
};
$('soundBtn').onclick = () => { soundOn = !soundOn; $('soundBtn').textContent = soundOn ? '🔊 Sound on' : '🔇 Sound off'; };
document.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (k === 'h') useHint();
  else if (k === 'r') startLevel(level, true);
  else if (k === 'n' && !$('nextBtn').disabled) $('nextBtn').click();
  else if (k === 'm') $('soundBtn').click();
});

// Screenshot / demo states: ?shot=play|market|garden|win pre-finds some differences.
const q = new URLSearchParams(location.search);
startLevel(0, false);
const shot = q.get('shot');
if (shot) {
  const plan = { play: [0, [0, 2, 5]], market: [1, [0, 1, 4, 6]], garden: [2, [1, 3, 5, 7, 8]], win: [0, 'all'] }[shot];
  if (plan) {
    startLevel(plan[0], false);
    const idx = plan[1] === 'all' ? cur().diffs.map((_, i) => i) : plan[1];
    idx.forEach(i => found.add(i));
    score = idx.length * 125; timeLeft = cur().time - 64;
    if (shot === 'win') { playing = false; clearInterval(timer); $('nextBtn').disabled = false;
      say('🎉 Harbor Dawn complete! Time bonus +382 (flawless!). Score ' + (score + 382) + '.'); burst(); }
    else say('✓ ' + cur().diffs[idx[idx.length - 1]].label + '! — ' + (cur().diffs.length - found.size) + ' to go.');
    render();
  }
}
