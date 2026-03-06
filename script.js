const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let current = 0;

function updateSlides() {
  slides.forEach(slide => {
    slide.classList.remove("active", "left", "right");
  });

  const prev = (current - 1 + slides.length) % slides.length;
  const next = (current + 1) % slides.length;

  slides[current].classList.add("active");
  slides[prev].classList.add("left");
  slides[next].classList.add("right");
}

nextBtn.addEventListener("click", () => {
  current = (current + 1) % slides.length;
  updateSlides();
});

prevBtn.addEventListener("click", () => {
  current = (current - 1 + slides.length) % slides.length;
  updateSlides();
});

updateSlides();

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.addEventListener("load", function () {
  window.scrollTo(0, 0);
});


document.addEventListener("DOMContentLoaded", () => {

  // eleciona apenas elementos visuais
  const elementsToReveal = document.querySelectorAll(
    'li a, .hero-text, .card, .hero-character, .section01, .cont-card, .Eidolons'
  );

  // diciona a classe reveal
  elementsToReveal.forEach(el => el.classList.add('reveal'));

  // ntersectionObserver
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target); // anima só uma vez
      }
    });
  }, { threshold: 0.15 });

  // bserva todos
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

});