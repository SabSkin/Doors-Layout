document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".slider-track-doorSlider");

  if (!track) {
    console.error("Не удалось найти .slider-track-doorSlider");
    return;
  }

  const cards = Array.from(track.children).filter((el) =>
    el.classList.contains("product-card-doorSlider")
  );
  const nextButton = document.querySelector(".nav-button-doorSlider.next");
  const prevButton = document.querySelector(".nav-button-doorSlider.prev");
  const dotsNav = document.querySelector(".slider-dots-doorSlider");

  if (!nextButton || !prevButton || !dotsNav || cards.length === 0) {
    console.error(
      "Не удалось найти элементы управления слайдером или карточки."
    );
    return;
  }

  let slidesToShow = 4;
  let totalCards = cards.length;
  let currentDotIndex = 0;
  let currentIndex = 0;
  let maxIndex = totalCards - slidesToShow;
  let numDots = totalCards;

  function updateSlidesToShow() {
    if (window.innerWidth <= 500) {
      slidesToShow = 1;
    } else if (window.innerWidth <= 768) {
      slidesToShow = 2;
    } else if (window.innerWidth <= 1024) {
      slidesToShow = 3;
    } else {
      slidesToShow = 4;
    }
    numDots = Math.ceil(totalCards / slidesToShow);
  }

  function createDots() {
    dotsNav.innerHTML = "";
    for (let i = 0; i < numDots; i++) {
      const dotButton = document.createElement("button");
      dotButton.classList.add("dot-doorSlider");
      if (i === 0) dotButton.classList.add("dot-active");
      dotButton.addEventListener("click", () => {
        goToSlide(i);
      });
      dotsNav.appendChild(dotButton);
    }
  }

  function goToSlide(dotIndex) {
    if (dotIndex < 0) dotIndex = 0;
    if (dotIndex >= numDots) dotIndex = numDots - 1;

    currentDotIndex = dotIndex;

    let targetVisualIndex = dotIndex;
    if (targetVisualIndex > maxIndex) {
      targetVisualIndex = maxIndex;
    }
    currentIndex = targetVisualIndex;

    let offsetExpression;
    const isMobile = window.innerWidth <= 450;

    if (isMobile) {
      offsetExpression = `-${currentIndex * 105}%`;
    } else {
      if (slidesToShow === 1) {
        offsetExpression = `-${currentIndex * 100}%`;
      } else {
        const slideAndGapWidth = `calc((100% + 10px) / ${slidesToShow})`;
        offsetExpression = `calc(-${currentIndex} * ${slideAndGapWidth})`;
      }
    }

    track.style.transform = `translateX(${offsetExpression})`;

    updateDots();
    updateButtons();
  }

  function updateDots() {
    const allDots = dotsNav.querySelectorAll(".dot-doorSlider");
    allDots.forEach((dot) => dot.classList.remove("dot-active"));
    if (allDots[currentDotIndex]) {
      allDots[currentDotIndex].classList.add("dot-active");
    }
  }

  function updateButtons() {
    prevButton.disabled = currentDotIndex === 0;
    nextButton.disabled =
      currentDotIndex === numDots - 1 || currentIndex >= maxIndex;
  }

  function resizeHandler() {
    updateSlidesToShow();

    const totalGaps = slidesToShow - 1;
    const gapPx = 15;
    const gapCss = `${totalGaps * gapPx}px`;

    cards.forEach((card) => {
      card.style.flexBasis = `calc((100% - ${gapCss}) / ${slidesToShow})`;
    });

    createDots();
    goToSlide(currentDotIndex);
  }

  nextButton.addEventListener("click", () => {
    goToSlide(currentDotIndex + 1);
  });

  prevButton.addEventListener("click", () => {
    goToSlide(currentDotIndex - 1);
  });

  window.addEventListener("resize", resizeHandler);
  resizeHandler();
});

const openBtn = document.querySelector(".nav__mobile-btn");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileNavRight = document.querySelector(".nav__mobile-right");

const closeBtn = document.createElement("button");
closeBtn.innerHTML = "&times;";
closeBtn.setAttribute("aria-label", "Закрыть меню");

closeBtn.style.cssText =
  "background:transparent; border:none; font-size: 2.5rem; cursor:pointer; color: #4c4e54; line-height: 1; padding: 0;";

closeBtn.style.width = openBtn ? openBtn.offsetWidth + "px" : "34px";
closeBtn.style.height = openBtn ? openBtn.offsetHeight + "px" : "34px";
closeBtn.style.display = "none";
closeBtn.style.justifyContent = "center";
closeBtn.style.alignItems = "center";

if (mobileNavRight) {
  mobileNavRight.appendChild(closeBtn);
}

const toggleMenu = () => {
  if (mobileMenu) {
    mobileMenu.classList.toggle("menu-open");
    mobileMenu.classList.toggle("menu-closed");
    const isOpen = mobileMenu.classList.contains("menu-open");

    if (isOpen) {
      document.body.classList.add("noscroll");
      openBtn.style.display = "none";
      closeBtn.style.display = "flex";
    } else {
      document.body.classList.remove("noscroll");
      openBtn.style.display = "block";
      closeBtn.style.display = "none";
    }
  }
};

if (openBtn) {
  openBtn.addEventListener("click", toggleMenu);
}

if (closeBtn) {
  closeBtn.addEventListener("click", toggleMenu);
}
