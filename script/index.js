document.addEventListener("DOMContentLoaded", () => {
  const sliderTrack = document.querySelector(".reviews-grid-main");
  const cardElements = Array.from(sliderTrack.children).filter((el) =>
    el.classList.contains("review-card-main")
  );

  const nextBtn = document.querySelector(".pagination-arrow-main.pa-next-main");
  const prevBtn = document.querySelector(".pagination-arrow-main.pa-prev-main");
  const dotsContainerFb = document.querySelector(".pagination-dots-main");

  if (
    !sliderTrack ||
    !nextBtn ||
    !prevBtn ||
    !dotsContainerFb ||
    cardElements.length === 0
  ) {
    console.error("Не удалось найти один или несколько элементов слайдера.");
    return;
  }

  const totalCardCount = cardElements.length;
  let currentSlideIndex = 0;
  let slidesCountVisible = 3;
  let totalDots = 0;

  function updateSliderConfig() {
    if (window.innerWidth <= 600) {
      slidesCountVisible = 1;
    } else if (window.innerWidth <= 900) {
      slidesCountVisible = 2;
    } else {
      slidesCountVisible = 3;
    }

    if (totalCardCount <= slidesCountVisible) {
      totalDots = 1;
    } else {
      totalDots = totalCardCount - slidesCountVisible + 1;
    }
  }

  function setCardWidths() {
    const gapRem = 1;
    const totalGaps = slidesCountVisible - 1;
    const gapCss = `${totalGaps * gapRem}rem`;
    cardElements.forEach((card) => {
      if (window.innerWidth <= 450) {
        card.style.width = `calc((75% - ${gapCss}))`;
      } else {
        card.style.width = `calc((100% - ${gapCss}) / ${slidesCountVisible})`;
      }
    });
  }

  function setupDots() {
    dotsContainerFb.innerHTML = "";
    for (let dotIndex = 0; dotIndex < totalDots; dotIndex++) {
      const dotBtn = document.createElement("button");
      dotBtn.classList.add("tr-dot-main");
      if (dotIndex === 0) dotBtn.classList.add("tr-active-main");
      dotBtn.addEventListener("click", () => moveToSlide(dotIndex));
      dotsContainerFb.appendChild(dotBtn);
    }
  }

  function moveToSlide(newIndex) {
    if (newIndex < 0) newIndex = 0;
    if (newIndex >= totalDots) newIndex = totalDots - 1;

    currentSlideIndex = newIndex;
    let targetCardIndex = currentSlideIndex;

    if (totalCardCount <= slidesCountVisible) {
      targetCardIndex = 0;
    }

    let offsetExpression;

    if (window.innerWidth <= 450) {
      const slideAndGapWidth = `calc((75% + 1rem) )`;
      offsetExpression = `calc(-${targetCardIndex} * ${slideAndGapWidth})`;
    } else {
      if (slidesCountVisible === 1) {
        offsetExpression = `-${targetCardIndex * 100}%`;
      } else {
        const slideAndGapWidth = `calc((100% + 1rem) / ${slidesCountVisible})`;
        offsetExpression = `calc(-${targetCardIndex} * ${slideAndGapWidth})`;
      }
    }

    sliderTrack.style.transform = `translateX(${offsetExpression})`;
    syncDots();
    syncNavButtons();
  }

  function syncDots() {
    const allDotButtons = dotsContainerFb.querySelectorAll(".tr-dot-main");
    allDotButtons.forEach((dot) => dot.classList.remove("tr-active-main"));
    if (allDotButtons[currentSlideIndex]) {
      allDotButtons[currentSlideIndex].classList.add("tr-active-main");
    }
  }

  function syncNavButtons() {
    if (totalDots <= 1) {
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      return;
    }
    prevBtn.disabled = currentSlideIndex === 0;
    nextBtn.disabled = currentSlideIndex === totalDots - 1;
  }

  function handleResize() {
    const oldSlidesCount = slidesCountVisible;

    updateSliderConfig();

    if (slidesCountVisible !== oldSlidesCount) {
      setCardWidths();
      setupDots();

      if (currentSlideIndex >= totalDots) {
        currentSlideIndex = totalDots - 1;
      }
      moveToSlide(currentSlideIndex);
    }
  }

  nextBtn.addEventListener("click", () => moveToSlide(currentSlideIndex + 1));
  prevBtn.addEventListener("click", () => moveToSlide(currentSlideIndex - 1));
  window.addEventListener("resize", handleResize);

  updateSliderConfig();
  setCardWidths();
  setupDots();
  moveToSlide(0);
});

const articlesGrid = document.querySelector(".articles-grid");
const prevArrow = document.querySelector(".slider-arrow.prev");
const nextArrow = document.querySelector(".slider-arrow.next");

if (articlesGrid && prevArrow && nextArrow) {
  prevArrow.addEventListener("click", () => {
    articlesGrid.scrollBy({
      left: -500,
      behavior: "smooth",
    });
  });

  nextArrow.addEventListener("click", () => {
    articlesGrid.scrollBy({
      left: 500,
      behavior: "smooth",
    });
  });
}

//
const galleryGrid = document.querySelector(".gallery-grid");
const prevGallery = document.querySelector(".pa-prev-calculate");
const nextGallery = document.querySelector(".pa-next-calculate");

if (galleryGrid && prevGallery && nextGallery) {
  prevGallery.addEventListener("click", () => {
    galleryGrid.scrollBy({
      left: -330,
      behavior: "smooth",
    });
  });

  nextGallery.addEventListener("click", () => {
    galleryGrid.scrollBy({
      left: 330,
      behavior: "smooth",
    });
  });
}

//
document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".nav__section");
  const prevBtn = document.querySelectorAll(".bnt-header")[0];
  const nextBtn = document.querySelectorAll(".bnt-header")[1];
  const dotsContainer = document.querySelector(".dot-header-btn");
  const dots = dotsContainer.querySelectorAll(
    ".dot-header, .dot-header-active"
  );

  const backgrounds = [
    "../img/Fon.svg",
    "../img/FonDoor.jpg",
    "../img/Fon.svg",
    "../img/FonDoor.jpg",
    "../img/Fon.svg",
    "../img/FonDoor.jpg",
    "../img/Fon.svg",
    "../img/FonDoor.jpg",
  ];

  if (!section || !prevBtn || !nextBtn || dots.length !== backgrounds.length) {
    console.error(
      "Ошибка: не найдены элементы или кол-во точек/фонов не совпадает."
    );
    return;
  }

  let currentIndex = 0;
  let activeLayer = 1;

  function updateDots() {
    dots.forEach((dot, index) => {
      dot.classList.remove("dot-header-active");
      dot.classList.add("dot-header");
      if (index === currentIndex) {
        dot.classList.add("dot-header-active");
        dot.classList.remove("dot-header");
      }
    });
  }

  function updateBackground() {
    const newImageUrl = `url('${backgrounds[currentIndex]}')`;

    if (activeLayer === 1) {
      section.style.setProperty("--bg-image-2", newImageUrl);
      section.style.setProperty("--bg-opacity-1", "0");
      section.style.setProperty("--bg-opacity-2", "1");

      activeLayer = 2;
    } else {
      section.style.setProperty("--bg-image-1", newImageUrl);

      section.style.setProperty("--bg-opacity-2", "0");
      section.style.setProperty("--bg-opacity-1", "1");

      activeLayer = 1;
    }
  }

  function changeSlide(newIndex) {
    currentIndex = (newIndex + backgrounds.length) % backgrounds.length;
    updateBackground();
    updateDots();
  }

  prevBtn.addEventListener("click", () => {
    changeSlide(currentIndex - 1);
  });

  nextBtn.addEventListener("click", () => {
    changeSlide(currentIndex + 1);
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      changeSlide(index);
    });
  });

  const initialImage = `url('${backgrounds[currentIndex]}')`;
  section.style.setProperty("--bg-image-1", initialImage);
  section.style.setProperty("--bg-image-2", initialImage);
  updateDots();
});

//

const openBtn = document.querySelector(".nav__mobile-btn");
const mobileMenu = document.querySelector(".mobile-menu");
const burgerIconHTML = openBtn ? openBtn.innerHTML : "";
const closeIconHTML =
  '<span style="font-size: 2.5rem; color: #4c4e54; line-height: 1;">&times;</span>';

const closeBtn = document.createElement("button");
closeBtn.innerHTML = "&times;";
closeBtn.setAttribute("aria-label", "Закрыть меню");
closeBtn.style.cssText =
  "background:transparent; border:none; font-size: 2.5rem; cursor:pointer; color: #4c4e54; line-height: 1; padding: 0;";

const toggleMenu = () => {
  if (mobileMenu) {
    mobileMenu.classList.toggle("menu-open");
    mobileMenu.classList.toggle("menu-closed");

    const isOpen = mobileMenu.classList.contains("menu-open");

    if (isOpen) {
      document.body.classList.add("noscroll");
      if (openBtn) {
        openBtn.innerHTML = closeIconHTML;
        openBtn.setAttribute("aria-label", "Закрыть меню");
      }
    } else {
      document.body.classList.remove("noscroll");
      if (openBtn) {
        openBtn.innerHTML = burgerIconHTML;
        openBtn.setAttribute("aria-label", "Открыть меню");
      }
    }
  }
};

if (openBtn) {
  openBtn.addEventListener("click", toggleMenu);
}

if (closeBtn) {
  closeBtn.addEventListener("click", toggleMenu);
}

//
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".custom-select").forEach((selectWrapper) => {
    const header = selectWrapper.querySelector(".select-header");
    const headerText = header.querySelector("span");
    const optionsList = selectWrapper.querySelector(".option-list");
    const options = optionsList.querySelectorAll(".option");

    header.addEventListener("click", (e) => {
      e.stopPropagation();
      closeAllSelects(selectWrapper);
      selectWrapper.classList.toggle("open");
    });

    options.forEach((option) => {
      option.addEventListener("click", () => {
        headerText.textContent = option.textContent;
        options.forEach((o) => o.classList.remove("selected"));
        option.classList.add("selected");
        selectWrapper.classList.remove("open");
      });
    });
  });

  function closeAllSelects(exceptThisOne = null) {
    document.querySelectorAll(".custom-select").forEach((select) => {
      if (select !== exceptThisOne) {
        select.classList.remove("open");
      }
    });
  }

  document.addEventListener("click", () => {
    closeAllSelects();
  });
});
//

(function () {
  const navLinkServices = document.getElementById("nav-services");
  const servicesMenu = document.getElementById("services-menu-list");
  if (!navLinkServices || !servicesMenu) return;

  navLinkServices.addEventListener("click", (e) => {
    e.preventDefault();
    servicesMenu.classList.toggle("show");
  });
  document.addEventListener("click", (e) => {
    if (
      !navLinkServices.contains(e.target) &&
      !servicesMenu.contains(e.target)
    ) {
      servicesMenu.classList.remove("show");
    }
  });
})(); // <-- Конец "коробки" для #nav-services

(function () {
  const navLinkCooperation = document.getElementById("nav-cooperation");
  const cooperationMenu = document.getElementById("cooperation-menu-list");
  if (!navLinkCooperation || !cooperationMenu) return;

  navLinkCooperation.addEventListener("click", (e) => {
    e.preventDefault();
    cooperationMenu.classList.toggle("show");
  });
  document.addEventListener("click", (e) => {
    if (
      !navLinkCooperation.contains(e.target) &&
      !cooperationMenu.contains(e.target)
    ) {
      cooperationMenu.classList.remove("show");
    }
  });
})();
(function () {
  const navLinkInfo = document.getElementById("nav-info");
  const infoMenu = document.getElementById("info-menu-list");
  if (!navLinkInfo || !infoMenu) return;

  navLinkInfo.addEventListener("click", (e) => {
    e.preventDefault();
    infoMenu.classList.toggle("show");
  });
  document.addEventListener("click", (e) => {
    if (!navLinkInfo.contains(e.target) && !infoMenu.contains(e.target)) {
      infoMenu.classList.remove("show");
    }
  });
})();

//
