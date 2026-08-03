const quotes = [
  "Ton sourire est la plus belle mélodie de ma vie.",
  "Chaque moment avec toi est un rêve éveillé que je n'échangerais jamais.",
  "Tu es mon étoile la plus brillante, mon refuge et ma joie.",
  "Aimer, c'est vivre avec le coeur grand ouvert et le tien en écho.",
  "Ton rire danse dans mon âme, ton regard peint mon avenir.",
  "Avec toi, tous les instants deviennent des souvenirs précieux et infinis."
];

const quoteElement = document.querySelector('.love-quote__text');
const button = document.querySelector('.love-quote__button');
let currentIndex = 0;

function showQuote(index) {
  quoteElement.classList.remove('fade-in');
  void quoteElement.offsetWidth;
  quoteElement.textContent = quotes[index];
  quoteElement.classList.add('fade-in');
}

function nextQuote() {
  currentIndex = (currentIndex + 1) % quotes.length;
  showQuote(currentIndex);
}

button.addEventListener('click', nextQuote);
showQuote(currentIndex);
setInterval(nextQuote, 6000);

const heartsBg = document.querySelector('.hearts-bg');
const HEART_COUNT = 14;

for (let i = 0; i < HEART_COUNT; i++) {
  const heart = document.createElement('span');
  heart.className = 'heart';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = 9 + Math.random() * 10 + 's';
  heart.style.animationDelay = Math.random() * 12 + 's';
  heart.style.setProperty('--scale', (0.5 + Math.random() * 1.1).toFixed(2));
  heartsBg.appendChild(heart);
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
