
function showSection(id) {
  document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active');
  });
  document.getElementById(id).classList.add('active');
}

const slides = [
  "В тишине наших сердец играет нежная мелодия.",
  "Ты — как солнце с утра, согреваешь меня своим светом.",
  "Твои слова для меня — самый лучший комплимент.",
  "Когда я думаю о тебе, мир становится ярче.",
  "Каждый миг с тобой — это подарок, который я храню.",
  "Ты — вдохновение для моих самых прекрасных мечтаний."
];

const correctPassword = 'love';

let currentSlide = 0;
let sliderStarted = false;

function checkPassword() {
  const input = document.getElementById('passwordInput').value.trim().toLowerCase();
  if (input === correctPassword) {
    document.getElementById('passwordPrompt').style.display = 'none';
    document.getElementById('sliderArea').classList.remove('hidden');
    sliderStarted = true;
    currentSlide = 0;
    updateSlideText();
  } else {
    document.getElementById('errorMessage').innerText = 'Неправильный пароль 💔';
  }
}

function updateSlideText() {
  document.getElementById('sliderContent').textContent = slides[currentSlide];
}

function nextSlide() {
  if (!sliderStarted) return;
  currentSlide++;
  if (currentSlide >= slides.length) currentSlide = 0;
  updateSlideText();
}

function prevSlide() {
  if (!sliderStarted) return;
  currentSlide--;
  if (currentSlide < 0) currentSlide = slides.length - 1;
  updateSlideText();
}

const heartContainer = document.getElementById('heartContainer');

function createHeart(x, y) {
  const heart = document.createElement('div');
  heart.textContent = '💖';
  heart.style.position = 'absolute';
  heart.style.left = x + 'px';
  heart.style.top = y + 'px';
  heart.style.fontSize = '24px';
  heart.style.opacity = 1;
  heart.style.pointerEvents = 'none';
  heart.style.userSelect = 'none';
  heart.style.transition = 'transform 1s ease-out, opacity 1s ease-out';
  heartContainer.appendChild(heart);

  setTimeout(() => {
    heart.style.transform = 'translateY(-50px) scale(1.5)';
    heart.style.opacity = 0;
  }, 10);

  setTimeout(() => {
    heart.remove();
  }, 1000);
}

const homeSection = document.getElementById('home');
homeSection.addEventListener('mousemove', (e) => {
  const rect = heartContainer.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  createHeart(x, y);
});
