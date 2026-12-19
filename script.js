let slides = [];
let currentIndex = 0;

const counterEl = document.getElementById('counter');
const titleEl = document.getElementById('title');
const textEl = document.getElementById('text');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

async function loadSlides() {
  try {
    // ?t=... предотвратява кеширането на стария slides.json след обновяване в GitHub
    const response = await fetch(`slides.json?t=${Date.now()}`);
    if (!response.ok) throw new Error('Файлът slides.json не е намерен.');

    slides = await response.json();

    if (!Array.isArray(slides) || slides.length === 0) {
      titleEl.textContent = 'Няма добавени слайдове';
      textEl.textContent = 'Използвайте editor.html, за да генерирате slides.json.';
      return;
    }

    currentIndex = 0;
    renderSlide();
  } catch (err) {
    titleEl.textContent = 'Грешка при зареждане';
    textEl.textContent = err.message;
  }
}

function renderSlide() {
  const slide = slides[currentIndex];
  counterEl.textContent = `${currentIndex + 1} / ${slides.length}`;
  titleEl.textContent = slide.title || '';
  textEl.textContent = slide.text || '';

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === slides.length - 1;
}

function nextSlide() {
  if (currentIndex < slides.length - 1) {
    currentIndex++;
    renderSlide();
  }
}

function prevSlide() {
  if (currentIndex > 0) {
    currentIndex--;
    renderSlide();
  }
}

prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

// Управление със стрелки от клавиатура или презентер
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === ' ') {
    nextSlide();
  } else if (e.key === 'ArrowLeft') {
    prevSlide();
  }
});

loadSlides();
