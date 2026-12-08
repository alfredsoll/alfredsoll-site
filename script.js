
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

  if (originalCards.length < 2) return;

  let visible = 3;
  let index = 0;
  let isAnimating = false;
  let cardStep = 0;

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
  });

  window.move = move;

  setupSlider();

  let resizeTimer;

  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {
      setupSlider();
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
const starSVG = (filled) => `
<svg class="star ${filled ? "" : "empty"}" viewBox="0 0 24 24">
  <path d="M12 17.3l-6.18 3.7 1.64-7.03L2 9.24l7.19-.61L12 2l2.81 6.63 7.19.61-5.46 4.73 1.64 7.03z"/>
</svg>
`;

document.querySelectorAll(".stars").forEach(el => {
  const rating = +el.dataset.rating;

  let html = "";

  for (let i = 1; i <= 5; i++) {
    html += starSVG(i <= rating);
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

// BIRTHDAY POPUP
document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("birthdayPopup");
  const card = document.getElementById("birthdayCard");
  const reopen = document.getElementById("birthdayReopen");

  const today = new Date();

  // Kun aktiv den 16. juni
  const isBirthday =
    today.getDate() === 16 &&
    today.getMonth() === 5;

  // Fjern popup uden for fødselsdagen
  if (!isBirthday) {
    if (popup) popup.remove();
    if (reopen) reopen.remove();
    return;
  }

  // CLOSE FUNCTION
  window.closeBirthdayPopup = function () {
    if (!popup) return;

    popup.style.opacity = "0";
    popup.style.pointerEvents = "none";

    setTimeout(() => {
      popup.style.display = "none";

      if (reopen) {
        reopen.style.display = "block";
      }
    }, 200);
  };

  // OPEN FUNCTION
  window.openBirthdayPopup = function () {
    if (!popup) return;

    popup.style.display = "flex";
    popup.style.opacity = "1";
    popup.style.pointerEvents = "auto";

    if (reopen) {
      reopen.style.display = "none";
    }
  };

  // CLICK OUTSIDE TO CLOSE
  if (popup && card) {
    popup.addEventListener("click", (e) => {
      if (!card.contains(e.target)) {
        window.closeBirthdayPopup();
      }
    });
  }

  // ESC TO CLOSE
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      window.closeBirthdayPopup();
    }
  });
});

// TOAST
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 10);

  setTimeout(() => {
    toast.classList.remove("show");

    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2500);
}

// COPY CODE
function copyCode(code) {
  navigator.clipboard.writeText(code);

  const el = document.getElementById("rewardBox");
  if (!el) return;

  const msg = document.createElement("div");
  msg.className = "copy-msg";
  msg.textContent = "📋 Du har kopieret koden – gå til Discord for at indløse den";

  el.appendChild(msg);

  setTimeout(() => {
    msg.classList.add("hide");

    setTimeout(() => {
      msg.remove();
    }, 300);
  }, 2500);
}

// SLOT MACHINE CODE
function slotMachineCode(finalCode, el) {
  if (!el) return;

  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  let iterations = 0;
  const maxIterations = 18;

  const interval = setInterval(() => {
    const random = Array.from({ length: finalCode.length })
      .map(() => chars[Math.floor(Math.random() * chars.length)])
      .join("");

    el.innerHTML = `
      <div class="code-result">
        <div class="slot" onclick="copyCode('${finalCode}')">
          ${random}
        </div>
      </div>
    `;

    iterations++;

    if (iterations >= maxIterations) {
      clearInterval(interval);

      el.innerHTML = `
        <div class="code-result done">
          <div class="slot" onclick="copyCode('${finalCode}')">
            ${finalCode}
          </div>
        </div>
      `;
    }
  }, 70);
}

// CHECK BIRTHDAY CODE
window.checkCode = function () {
  const inputs = document.querySelectorAll("#codeBoxes input");

  const input = Array.from(inputs)
    .map(i => i.value)
    .join("")
    .trim()
    .toUpperCase();

  const rewardBox = document.getElementById("rewardBox");

  if (!rewardBox) return;

  const correctCode = "HIPHURRA";

  if (input === correctCode) {
    const finalCode = "BDAY-" + Math.floor(1000 + Math.random() * 9000);

    slotMachineCode(finalCode, rewardBox);
  } else {
    rewardBox.innerHTML = "❌ Forkert kode. Prøv igen.";
  }
};

// BIRTHDAY CODE INPUTS
document.addEventListener("DOMContentLoaded", () => {
  const inputs = document.querySelectorAll("#codeBoxes input");

  inputs.forEach((input, index) => {
    input.addEventListener("input", () => {
      input.value = input.value.toUpperCase();

      if (input.value && index < inputs.length - 1) {
        inputs[index + 1].focus();
      }
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !input.value && index > 0) {
        inputs[index - 1].focus();
      }
    });
  });
});
