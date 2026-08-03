const slides = [
  { src: "image/Image.jpg", message: "Dans ma main, tout mon monde : toi." },
  { src: "image/Image 1.jpg", message: "Ton sourire illumine mes journées les plus grises." },
  { src: "image/Image2.jpg", message: "Chaque instant avec toi est un cadeau du ciel." },
  { src: "image/Image 3.jpg", message: "Même tes moues me font fondre d'amour." }
];

const tickerMessages = [
  "Je t'aime plus que hier et moins que demain",
  "Tu es ma plus belle histoire",
  "Mon coeur t'appartient",
  "Toi et moi, pour toujours",
  "Tu es mon rêve devenu réalité",
  "À tes côtés, la vie est douce"
];

const img = document.querySelector('.slideshow__img');
const messageEl = document.querySelector('.slideshow__message');
const dotsContainer = document.querySelector('.slideshow__dots');
const prevBtn = document.querySelector('.slideshow__arrow--prev');
const nextBtn = document.querySelector('.slideshow__arrow--next');

let current = 0;
let timer = null;

slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'slideshow__dot';
  dot.setAttribute('aria-label', 'Photo ' + (i + 1));
  dot.addEventListener('click', () => goTo(i));
  dotsContainer.appendChild(dot);
});

const dots = [...dotsContainer.children];

function render() {
  img.classList.remove('is-active');
  messageEl.classList.remove('fade-in');
  setTimeout(() => {
    img.src = slides[current].src;
    messageEl.textContent = '« ' + slides[current].message + ' »';
    img.classList.add('is-active');
    messageEl.classList.add('fade-in');
  }, 250);
  dots.forEach((d, i) => d.classList.toggle('is-active', i === current));
}

function goTo(index) {
  current = (index + slides.length) % slides.length;
  render();
  restartTimer();
}

function restartTimer() {
  clearInterval(timer);
  timer = setInterval(() => goTo(current + 1), 5000);
}

prevBtn.addEventListener('click', () => goTo(current - 1));
nextBtn.addEventListener('click', () => goTo(current + 1));

render();
restartTimer();

const track = document.querySelector('.love-notes__track');
const doubled = [...tickerMessages, ...tickerMessages];
doubled.forEach((msg) => {
  const item = document.createElement('span');
  item.className = 'love-notes__item';
  item.textContent = '♥ ' + msg;
  track.appendChild(item);
});

const heartsBg = document.querySelector('.hearts-bg');
for (let i = 0; i < 14; i++) {
  const heart = document.createElement('span');
  heart.className = 'heart';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = 9 + Math.random() * 10 + 's';
  heart.style.animationDelay = Math.random() * 12 + 's';
  heart.style.setProperty('--scale', (0.5 + Math.random() * 1.1).toFixed(2));
  heartsBg.appendChild(heart);
}
