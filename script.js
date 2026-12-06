// 1. Loading animation
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hide'), 800);
});

// 2. Typing line on home
const words = ['BCA Student', 'Hardware', 'Networking', 'Cybersecurity'];
const typed = document.getElementById('typed');
let w = 0, c = 0, del = false;
function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (!del && c < word.length) c++;
  else if (!del) { del = true; return setTimeout(type, 1200); }
  else if (c > 0) c--;
  else { del = false; w = (w + 1) % words.length; }
  setTimeout(type, del ? 50 : 100);
}
type();

// 3. Dark / Light mode (remembers choice)
const themeBtn = document.getElementById('themeBtn');
function setTheme(light) {
  document.body.classList.toggle('light', light);
  themeBtn.textContent = light ? '☀️' : '🌙';
  try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) {}
}
try { setTheme(localStorage.getItem('theme') === 'light'); } catch (e) {}
themeBtn.addEventListener('click', () => setTheme(!document.body.classList.contains('light')));

// 4. Mobile menu
const nav = document.getElementById('nav');
document.getElementById('menuBtn').addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// 5. Scroll reveal + progress bars
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('show');
    e.target.querySelectorAll('.bar i').forEach(b => b.style.width = b.dataset.w + '%');
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// 6. Active nav link + back-to-top button
const links = [...nav.querySelectorAll('a')];
const secs = links.map(a => document.querySelector(a.getAttribute('href')));
const topBtn = document.getElementById('topBtn');
window.addEventListener('scroll', () => {
  const y = window.scrollY + 120;
  secs.forEach((s, i) => links[i].classList.toggle('active', s.offsetTop <= y && s.offsetTop + s.offsetHeight > y));
  topBtn.classList.toggle('show', window.scrollY > 500);
});
topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// 7. Animated background (falling code)
const cv = document.getElementById('bg'), ctx = cv.getContext('2d');
let cols, drops;
function resize() {
  cv.width = innerWidth; cv.height = innerHeight;
  cols = Math.floor(cv.width / 18);
  drops = Array(cols).fill(0).map(() => Math.random() * cv.height / 18);
}
resize(); addEventListener('resize', resize);
const chars = '01ABCDEF<>/{}$#';
function draw() {
  const light = document.body.classList.contains('light');
  ctx.fillStyle = light ? 'rgba(242,247,251,.12)' : 'rgba(7,11,10,.12)';
  ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.fillStyle = light ? '#00935a' : '#00ff88';
  ctx.font = '14px monospace';
  drops.forEach((d, i) => {
    ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * 18, d * 18);
    if (d * 18 > cv.height && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  });
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(draw, 60);