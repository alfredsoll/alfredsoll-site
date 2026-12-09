
// YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// NAVBAR SCROLL
const nav = document.querySelector(".nav");

if (nav) {
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  });
}

// COPY
function copyText(text, elementId) {
  navigator.clipboard.writeText(text);

  const el = document.getElementById(elementId);
  if (!el) return;

  const original = el.textContent;
  el.textContent = "Kopieret!";

  setTimeout(() => {
    el.textContent = original;
  }, 1500);
}

function copyDiscord() {
  copyText("alfred_soll", "discordName");
}

// SHUFFLE SLIDER
const sliderTrack = document.getElementById("sliderTrack");

function shuffleChildren(parent) {
  const nodes = Array.from(parent.children);

  for (let i = nodes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [nodes[i], nodes[j]] = [nodes[j], nodes[i]];
  }

  nodes.forEach(node => parent.appendChild(node));
}

if (sliderTrack) {
  shuffleChildren(sliderTrack);
}


 // REVIEW SLIDER
document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("track");
  const carousel = track?.closest(".carousel");

  if (!track || !carousel) return;

  const originalCards = Array.from(
    track.querySelectorAll(".review-card")
  );
  
  // BLAND ANMELDELSERNE TILFÆLDIGT
  for (let i = originalCards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
  
    [originalCards[i], originalCards[j]] =
      [originalCards[j], originalCards[i]];
  }
  
  // Opdater rækkefølgen i HTML'en
  originalCards.forEach(card => track.appendChild(card));

  if (originalCards.length < 2) return;

  let visible = 3;
  let index = 0;
  let isAnimating = false;
  let cardStep = 0;
  let autoplayTimer;
  
  function scheduleAutoplay() {
    clearTimeout(autoplayTimer);
  
    autoplayTimer = setTimeout(() => {
      move(1);
    }, 4500);
  }


  function getVisibleCount() {
    return window.innerWidth <= 900 ? 1 : 3;
  }
  
  function setupSlider() {
    visible = getVisibleCount();

    track.querySelectorAll(".clone").forEach(card => card.remove());

    const firstClones = originalCards
      .slice(0, visible)
      .map(card => {
        const clone = card.cloneNode(true);
        clone.classList.add("clone");
        return clone;
      });

    const lastClones = originalCards
      .slice(-visible)
      .map(card => {
        const clone = card.cloneNode(true);
        clone.classList.add("clone");
        return clone;
      });

    lastClones.forEach(card => track.prepend(card));
    firstClones.forEach(card => track.append(card));

    index = visible;

    const cards = track.querySelectorAll(".review-card");

    if (cards.length > 1) {
      cardStep =
        cards[1].getBoundingClientRect().left -
        cards[0].getBoundingClientRect().left;
    }

    setPosition(false);
  }

  function setPosition(animate = true) {
    track.style.transition = animate
      ? "transform 0.5s ease"
      : "none";

    track.style.transform =
      `translateX(-${index * cardStep}px)`;
  }

  function move(direction) {
    if (isAnimating || !cardStep) return;
  
    clearTimeout(autoplayTimer);
  
    isAnimating = true;
    index += direction;
  
    setPosition(true);
  }

  track.addEventListener("transitionend", () => {
  const totalCards = track.querySelectorAll(".review-card").length;

  if (index >= totalCards - visible) {
    index = visible;
    setPosition(false);
  }

  if (index < visible) {
    index = totalCards - visible * 2;
    setPosition(false);
  }

  isAnimating = false;
  scheduleAutoplay();
});

  window.move = move;

  setupSlider();
  scheduleAutoplay();

  let resizeTimer;

  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {
      setupSlider();
      scheduleAutoplay();
    }, 150);
  });

  // SWIPE PÅ MOBIL
  let touchStartX = 0;
  let touchStartY = 0;

  track.addEventListener("touchstart", e => {
    if (e.touches.length !== 1) return;

    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  track.addEventListener("touchend", e => {
    if (!e.changedTouches.length) return;

    const diffX = e.changedTouches[0].clientX - touchStartX;
    const diffY = e.changedTouches[0].clientY - touchStartY;

    if (
      Math.abs(diffX) > 45 &&
      Math.abs(diffX) > Math.abs(diffY) * 1.3
    ) {
      move(diffX < 0 ? 1 : -1);
    }
  }, { passive: true });
});

// STARS
// STARS
const starSVG = (type, id) => {
  const path = `
    <path d="M12 17.3l-6.18 3.7 1.64-7.03L2 9.24l7.19-.61L12 2l2.81 6.63 7.19.61-5.46 4.73 1.64 7.03z"/>
  `;

  if (type === "half") {
    return `
      <svg class="star half" viewBox="0 0 24 24">
        <defs>
          <clipPath id="half-${id}">
            <rect x="0" y="0" width="12" height="24"/>
          </clipPath>
        </defs>
        <path class="star-base" d="M12 17.3l-6.18 3.7 1.64-7.03L2 9.24l7.19-.61L12 2l2.81 6.63 7.19.61-5.46 4.73 1.64 7.03z"/>
        <path class="star-fill" clip-path="url(#half-${id})" d="M12 17.3l-6.18 3.7 1.64-7.03L2 9.24l7.19-.61L12 2l2.81 6.63 7.19.61-5.46 4.73 1.64 7.03z"/>
      </svg>
    `;
  }

  return `<svg class="star ${type === "full" ? "" : "empty"}" viewBox="0 0 24 24">${path}</svg>`;
};

document.querySelectorAll(".stars").forEach(el => {
  const rating = Number(el.dataset.rating);
  let html = "";

  for (let i = 1; i <= 5; i++) {
    const type =
      rating >= i ? "full" :
      rating >= i - 0.5 ? "half" : "empty";

    html += starSVG(type, `${i}-${Math.random().toString(36).slice(2)}`);
  }

  el.innerHTML = html;
});


// COUNTERS
const counters = document.querySelectorAll("[data-count]");
let hasAnimated = false;

function animateCounters() {
  if (hasAnimated) return;

  counters.forEach(counter => {
    const target = +counter.dataset.count;
    const hasPlus = counter.dataset.plus === "true";
    const suffix = counter.dataset.suffix || "";
    const hasStar = counter.dataset.star === "true";

    let current = 0;

    const duration = 1200;
    const stepTime = Math.max(10, duration / target);

    const update = () => {
      current++;

      counter.textContent = current;

      if (current < target) {
        setTimeout(update, stepTime);
      } else {
        counter.textContent =
          (hasPlus ? target + "+" : target) +
          suffix +
          (hasStar ? " ★" : "");
      }
    };

    update();
  });

  hasAnimated = true;
}

// COUNTER OBSERVER
const resultsSection = document.querySelector(".results");

if (resultsSection && counters.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
      }
    });
  }, {
    threshold: 0.4
  });

  observer.observe(resultsSection);
}
