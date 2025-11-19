// ЕДИНСТВЕННЫЙ 'DOMContentLoaded' ДЛЯ ВСЕХ СКРИПТОВ
document.addEventListener("DOMContentLoaded", () => {
  // --- (1) Скрипт Пагинации ---
  (function () {
    let currentPage = 1;
    let itemsPerPage = 30;
    let allProducts = [];
    let totalItems = 0;

    const productGrid = document.querySelector(".product-grid-page");
    if (!productGrid) return; // Защита, если мы не на той странице

    const viewCountContainer = document.querySelector(".view-count-page");
    const paginationContainer = document.querySelector(".pagination-list");
    const summaryElements = [
      document.querySelector(".pagination-nav .pagination-summary span"),
      document.querySelector(".pagination-info-page span"),
    ];
    const viewCountLinks = document.querySelectorAll(".view-count-page a");
    const paginationImg = "img/pagination.svg";
    const paginationImgLast = "img/pagination-last.svg";

    function generateProducts() {
      const totalToGenerate = 2591;
      const images = [
        "img/doors/Dors2.svg",
        "img/doors/Dors3.svg",
        "img/doors/Dors6.svg",
        "img/doors/Dors4.svg",
        "img/doors/Dors7.svg",
        "img/doors/Dors8.svg",
      ];
      const tagsConfig = {
        "img/doors/Dors2.svg": ["-10%", "Хит", "Новинка"],
        "img/doors/Dors3.svg": ["-10%"],
        "img/doors/Dors6.svg": ["Хит", "-10%"],
        "img/doors/Dors4.svg": ["-10%"],
        "img/doors/Dors7.svg": ["-10%"],
        "img/doors/Dors8.svg": ["-10%"],
      };
      for (let i = 0; i < totalToGenerate; i++) {
        const card = document.createElement("div");
        card.classList.add("product-card-page");
        const image = images[i % images.length];
        const tags = tagsConfig[image] || [];
        const tagsHTML = tags
          .map((tag) => {
            if (tag === "-10%")
              return '<span class="tag-sale-page">-10%</span>';
            if (tag === "Хит") return '<span class="tag-hit-page">Хит</span>';
            if (tag === "Новинка")
              return '<span class="tag-new-page">Новинка</span>';
            return "";
          })
          .join("");
        card.innerHTML = `
          <div class="product-image-wrapper-page">
            <img src="${image}" alt="Входная дверь ${i + 1}">
            <div class="product-tags-page">${tagsHTML}</div>
          </div>
          <div class="product-info-page">
            <h4 class="product-title-page">
              Входная дверь в квартиру коричневого порошкового окраса с ламинатом
            </h4>
            <div class="product-price-page">
              <span class="price-label-page">Цена от:</span>
              <span class="price-current-page">${(
                19220 + i
              ).toLocaleString()} ₽</span>
              <span class="price-old-page">${(
                21142 + i
              ).toLocaleString()} ₽</span>
            </div>
            <div class="product-actions-page">
              <a href="door-card.html">
                <button class="btn-buy-page">
                  Купить <img src="img/Cart.svg" class="icon-normal"/> <img src="img/CartWhite.svg" class="icon-hover"/>
                </button>
              </a>    
              <button class="btn-details-page">Подробнее</button>
            </div>
          </div>`;
        productGrid.appendChild(card);
      }
    }
    function init() {
      generateProducts();
      allProducts = Array.from(document.querySelectorAll(".product-card-page"));
      totalItems = allProducts.length;
      if (viewCountContainer)
        viewCountContainer.addEventListener("click", handleViewCountClick);
      if (paginationContainer)
        paginationContainer.addEventListener("click", handlePaginationClick);
      updateUI();
    }
    function handleViewCountClick(e) {
      e.preventDefault();
      const targetLink = e.target.closest("a");
      if (!targetLink || targetLink.classList.contains("active-page")) return;
      itemsPerPage = parseInt(targetLink.dataset.count, 10);
      currentPage = 1;
      viewCountLinks.forEach((link) => link.classList.remove("active-page"));
      targetLink.classList.add("active-page");
      updateUI();
    }
    function handlePaginationClick(e) {
      e.preventDefault();
      const targetLink = e.target.closest("a");
      if (
        !targetLink ||
        targetLink.classList.contains("active") ||
        targetLink.classList.contains("disabled")
      )
        return;
      const page = targetLink.dataset.page;
      const totalPages = Math.ceil(totalItems / itemsPerPage);
      if (page === "prev") currentPage = Math.max(1, currentPage - 1);
      else if (page === "next")
        currentPage = Math.min(totalPages, currentPage + 1);
      else if (page === "first") currentPage = 1;
      else if (page === "last") currentPage = totalPages;
      else currentPage = parseInt(page, 10);
      updateUI();
    }
    function updateUI() {
      displayProducts();
      updatePaginationSummary();
      updatePaginationControls();
      window.scrollTo(0, 0);
    }
    function displayProducts() {
      const startIndex = (currentPage - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      allProducts.forEach((product, index) => {
        product.style.display =
          index >= startIndex && index < endIndex ? "flex" : "none";
      });
    }
    function updatePaginationSummary() {
      const start = Math.min((currentPage - 1) * itemsPerPage + 1, totalItems);
      const end = Math.min(currentPage * itemsPerPage, totalItems);
      if (summaryElements[0])
        summaryElements[0].innerHTML = `Показано <span class="strong">${start}-${end}</span> из <span class="strong">${totalItems}</span>`;
      if (summaryElements[1])
        summaryElements[1].innerHTML = `Показано <span class="strong">${start}-${end}</span> из <span class="strong">${totalItems}</span>`;
    }
    function updatePaginationControls() {
      const totalPages = Math.ceil(totalItems / itemsPerPage);
      if (!paginationContainer) return;
      paginationContainer.innerHTML = "";
      if (totalPages <= 1) return;
      const pagesToShow = getPageNumbers(currentPage, totalPages);
      pagesToShow.forEach((page) => {
        if (page === "...") paginationContainer.appendChild(createEllipsis());
        else
          paginationContainer.appendChild(
            createPageLink(page, page, false, page === currentPage)
          );
      });
      paginationContainer.appendChild(
        createPageLink(
          "next",
          `<img src='${paginationImgLast}' alt='Вперёд' />`,
          currentPage === totalPages
        )
      );
      paginationContainer.appendChild(
        createPageLink(
          "last",
          `<img src='${paginationImg}' alt='В конец' />`,
          currentPage === totalPages
        )
      );
    }
    function createPageLink(page, text, isDisabled = false, isActive = false) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "#";
      a.innerHTML = text;
      a.dataset.page = page;
      if (isDisabled) a.classList.add("disabled");
      if (isActive) a.classList.add("active");
      li.appendChild(a);
      return li;
    }
    function createEllipsis() {
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.className = "ellipsis";
      span.innerHTML = "...";
      li.appendChild(span);
      return li;
    }
    function getPageNumbers(currentPage, totalPages) {
      const pages = [];
      const range = 2;
      if (totalPages <= 7) {
        for (let i = 1; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        let start = Math.max(2, currentPage - range);
        let end = Math.min(totalPages - 1, currentPage + range);
        if (currentPage - range > 2) pages.push("...");
        if (currentPage + range < totalPages - 1 && currentPage < 4) end = 5;
        if (currentPage - range > 2 && currentPage > totalPages - 4)
          start = totalPages - 4;
        for (let i = start; i <= end; i++) pages.push(i);
        if (currentPage + range < totalPages - 1) pages.push("...");
        pages.push(totalPages);
      }
      return pages.filter(
        (page, index) => page !== "..." || pages[index - 1] !== "..."
      );
    }
    init();
  })(); // <-- Конец "коробки" для пагинации

  // --- (2) Скрипт Слайдера (.slider-track) ---
  (function () {
    const track = document.querySelector(".slider-track");
    if (!track) return;

    const slides = Array.from(track.children);
    const nextButton = document.getElementById("nextBtn");
    const prevButton = document.getElementById("prevBtn");
    const dotsContainer = document.getElementById("dots-container");
    const viewport = document.querySelector(".slider-viewport");

    if (!nextButton || !prevButton || !dotsContainer || slides.length === 0)
      return;

    let currentIndex = 0;
    let totalSlides = slides.length;
    let slidesToShow = getSlidesToShow();
    let maxIndex = totalSlides - slidesToShow;
    let dots = [];

    function getSlidesToShow() {
      if (window.innerWidth <= 640) return 1;
      if (window.innerWidth <= 768) return 2;
      if (window.innerWidth <= 1024) return 3;
      return 4;
    }
    function updateSlideWidths() {
      slidesToShow = getSlidesToShow();
      maxIndex = totalSlides - slidesToShow;
      if (maxIndex < 0) maxIndex = 0;
      const slideWidthPercentage = 100 / slidesToShow;
      slides.forEach((slide) => {
        slide.style.flexBasis = `${slideWidthPercentage}%`;
      });
      if (currentIndex > maxIndex) {
        currentIndex = maxIndex;
      }
      goToSlide(currentIndex);
    }
    function createDots() {
      dotsContainer.innerHTML = "";
      dots = [];
      let numDots = totalSlides - slidesToShow + 1;
      if (numDots <= 1) numDots = 0;
      for (let i = 0; i < numDots; i++) {
        const dot = document.createElement("button");
        dot.classList.add("pagination-dot");
        dot.setAttribute("aria-label", `Перейти к слайду ${i + 1}`);
        dot.addEventListener("click", () => {
          goToSlide(i);
        });
        dotsContainer.appendChild(dot);
        dots.push(dot);
      }
    }
    function updateDots() {
      dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentIndex);
      });
    }
    function updateArrows() {
      prevButton.disabled = currentIndex === 0;
      nextButton.disabled = currentIndex === maxIndex;
    }
    function goToSlide(slideIndex) {
      if (slideIndex < 0) {
        slideIndex = 0;
      } else if (slideIndex > maxIndex) {
        slideIndex = maxIndex;
      }
      currentIndex = slideIndex;
      if (!slides[0]) return;
      const slideWidth = slides[0].getBoundingClientRect().width;
      track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
      updateDots();
      updateArrows();
    }
    function setupSlider() {
      updateSlideWidths();
      createDots();
      goToSlide(0);
    }
    nextButton.addEventListener("click", () => {
      goToSlide(currentIndex + 1);
    });
    prevButton.addEventListener("click", () => {
      goToSlide(currentIndex - 1);
    });
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        setupSlider();
      }, 200);
    });
    setupSlider();
  })(); // <-- Конец "коробки" для слайдера .slider-track

  // --- (3) Скрипт FAQ (Аккордеон) ---
  (function () {
    const allFaqItems = document.querySelectorAll(".faq-item");
    if (allFaqItems.length === 0) return;

    const allQuestions = document.querySelectorAll(".faq-question");
    allQuestions.forEach((question) => {
      question.addEventListener("click", () => {
        const currentItem = question.closest(".faq-item");
        const wasActive = currentItem.classList.contains("active");
        allFaqItems.forEach((item) => {
          item.classList.remove("active");
        });
        if (!wasActive) {
          currentItem.classList.add("active");
        }
      });
    });
  })(); // <-- Конец "коробки" для FAQ

  // --- (4) Скрипт Слайдера (.tr-track) ---
  (function () {
    const sliderTrack = document.querySelector(".tr-track");
    if (!sliderTrack) return;

    const cardElements = Array.from(sliderTrack.children);
    const nextBtn = document.querySelector(".tr-nav-button.tr-next");
    const prevBtn = document.querySelector(".tr-nav-button.tr-prev");
    const dotsContainerFb = document.querySelector(".tr-dots-container");
    if (!nextBtn || !prevBtn || !dotsContainerFb || cardElements.length === 0) {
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
    function setupDots() {
      dotsContainerFb.innerHTML = "";
      for (let dotIndex = 0; dotIndex < totalDots; dotIndex++) {
        const dotBtn = document.createElement("button");
        dotBtn.classList.add("tr-dot");
        if (dotIndex === 0) dotBtn.classList.add("tr-active");
        dotBtn.addEventListener("click", () => {
          moveToSlide(dotIndex);
        });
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
      const cardWidth = 100 / slidesCountVisible;
      const newOffset = -(targetCardIndex * cardWidth);
      sliderTrack.style.transform = `translateX(${newOffset}%)`;
      syncDots();
      syncNavButtons();
    }
    function syncDots() {
      const allDotButtons = dotsContainerFb.querySelectorAll(".tr-dot");
      allDotButtons.forEach((dot) => dot.classList.remove("tr-active"));
      if (allDotButtons[currentSlideIndex]) {
        allDotButtons[currentSlideIndex].classList.add("tr-active");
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
    setupDots();
    moveToSlide(0);
  })(); // <-- Конец "коробки" для .tr-track

  // --- (5) Скрипт Мобильного Меню ---
  (function () {
    const openBtn = document.querySelector(".nav__mobile-btn");
    if (!openBtn) return;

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
  })(); // <-- Конец "коробки" для мобильного меню

  // --- (6) Скрипт Меню Настроек (Фильтр) ---
  (function () {
    const opentSetingBtn = document.querySelector(".filter-toggle-page-btn");
    if (!opentSetingBtn) return;

    const mobileSettingMenu = document.querySelector(
      ".filter-toggle-page-mobile"
    );
    const closeBtnSetting = document.createElement("button");
    closeBtnSetting.innerHTML = "&times;";
    closeBtnSetting.setAttribute("aria-label", "Закрыть меню");
    closeBtnSetting.style.cssText =
      "background:transparent; border:none; font-size: 2.5rem; cursor:pointer; color: #4c4e54; line-height: 1; padding: 0;";
    if (mobileSettingMenu) {
      const topDiv = mobileSettingMenu.querySelector("div");
      if (topDiv) {
        topDiv.appendChild(closeBtnSetting);
      }
    }
    const toggleSettingMenu = () => {
      if (mobileSettingMenu) {
        mobileSettingMenu.classList.toggle("menu-open");
        mobileSettingMenu.classList.toggle("menu-close");
        const isOpen = mobileSettingMenu.classList.contains("menu-open");
        document.body.classList.toggle("noscroll", isOpen);
      }
    };
    if (opentSetingBtn) {
      opentSetingBtn.addEventListener("click", toggleSettingMenu);
    }
    if (closeBtnSetting) {
      closeBtnSetting.addEventListener("click", toggleSettingMenu);
    }
  })(); // <-- Конец "коробки" для меню настроек

  // --- (7) Скрипт Слайдера "Articles" ---
  (function () {
    const articlesGrid = document.querySelector(".articles-grid");
    if (!articlesGrid) return;

    const prevArrow = document.querySelector(".slider-arrow.prev");
    const nextArrow = document.querySelector(".slider-arrow.next");
    if (articlesGrid && prevArrow && nextArrow) {
      prevArrow.addEventListener("click", () => {
        articlesGrid.scrollBy({ left: -500, behavior: "smooth" });
      });
      nextArrow.addEventListener("click", () => {
        articlesGrid.scrollBy({ left: 500, behavior: "smooth" });
      });
    }
  })(); // <-- Конец "коробки" для "Articles"

  // --- (8) Скрипт Слайдера "Samples" (и другие) ---
  (function () {
    const samplesGridSlider = document.querySelector(".samples-grid");
    const GridSliderPrev = document.querySelector(".samples-grid-prev");
    const GridSliderNext = document.querySelector(".samples-grid-next");
    if (samplesGridSlider && GridSliderPrev && GridSliderNext) {
      GridSliderPrev.addEventListener("click", () => {
        samplesGridSlider.scrollBy({ left: -333, behavior: "smooth" });
      });
      GridSliderNext.addEventListener("click", () => {
        samplesGridSlider.scrollBy({ left: 333, behavior: "smooth" });
      });
    }
    const samplesGridSliderTwo = document.querySelector(".samples-grid-two");
    const GridSliderPrevTwo = document.querySelector(".samples-grid-prev-two");
    const GridSliderNextTwo = document.querySelector(".samples-grid-next-two");
    if (samplesGridSliderTwo && GridSliderNextTwo && GridSliderPrevTwo) {
      GridSliderPrevTwo.addEventListener("click", () => {
        samplesGridSliderTwo.scrollBy({ left: -333, behavior: "smooth" });
      });
      GridSliderNextTwo.addEventListener("click", () => {
        samplesGridSliderTwo.scrollBy({ left: 333, behavior: "smooth" });
      });
    }
    const hardwareGrid = document.querySelector(".hardware-grid");
    const hardwareGridPrev = document.querySelector(".hardware-grid-prev");
    const hardwareGridNext = document.querySelector(".hardware-grid-next");
    if (hardwareGrid && hardwareGridPrev && hardwareGridNext) {
      hardwareGridPrev.addEventListener("click", () => {
        hardwareGrid.scrollBy({ left: -300, behavior: "smooth" });
      });
      hardwareGridNext.addEventListener("click", () => {
        hardwareGrid.scrollBy({ left: 300, behavior: "smooth" });
      });
    }
    const hardwareGridTwo = document.querySelector(".grid-3");
    const hardwareGridPrevTwo = document.querySelector(
      ".hardware-grid-two-prev"
    );
    const hardwareGridNextTwo = document.querySelector(
      ".hardware-grid-two-next"
    );
    if (hardwareGridTwo && hardwareGridPrevTwo && hardwareGridNextTwo) {
      hardwareGridPrevTwo.addEventListener("click", () => {
        hardwareGridTwo.scrollBy({ left: -300, behavior: "smooth" });
      });
      hardwareGridNextTwo.addEventListener("click", () => {
        hardwareGridTwo.scrollBy({ left: 300, behavior: "smooth" });
      });
    }
    const modelsGrid = document.querySelector(".models-grid");
    const modelsGridPrev = document.querySelector(".models-grid-prev");
    const modelsGridNext = document.querySelector(".models-grid-next");
    if (modelsGrid && modelsGridPrev && modelsGridNext) {
      modelsGridPrev.addEventListener("click", () => {
        modelsGrid.scrollBy({ left: -157, behavior: "smooth" });
      });
      modelsGridNext.addEventListener("click", () => {
        modelsGrid.scrollBy({ left: 157, behavior: "smooth" });
      });
    }
  })(); // <-- Конец "коробки" для простых скроллеров

  // --- (9) Скрипт Custom Select (.custom-select) ---
  (function () {
    if (document.querySelectorAll(".custom-select").length === 0) return;

    function closeAllSelects(exceptThisOne = null) {
      document.querySelectorAll(".custom-select").forEach((select) => {
        if (select !== exceptThisOne) {
          select.classList.remove("open");
        }
      });
    }
    document.querySelectorAll(".custom-select").forEach((selectWrapper) => {
      const header = selectWrapper.querySelector(".select-header");
      const headerText = header.querySelector("span");
      const optionsList = selectWrapper.querySelector(".option-list");
      const options = optionsList.querySelectorAll(".option");
      if (!header || !optionsList || options.length === 0) return;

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
    document.addEventListener("click", () => {
      closeAllSelects();
    });
  })();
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
  })();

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

  // --- (12) Скрипт Filter Toggle ---
  (function () {
    const filterBtn = document.querySelector(".filter-toggle-page");
    if (!filterBtn) return;

    const filterInfo = document.querySelector(".filter-info");
    const filterClose = document.querySelector(".filter-close-btn");
    if (!filterInfo || !filterClose) return;

    filterBtn.addEventListener("click", () => {
      filterInfo.style.display = "block";
      filterBtn.style.display = "none";
    });
    filterClose.addEventListener("click", () => {
      filterInfo.style.display = "none";
      filterBtn.style.display = "flex";
    });
  })(); // <-- Конец "коробки" для Filter Toggle

  // --- (13) Скрипт Custom Select Sort Bar (ИСПРАВЛЕННЫЙ) ---
  (function () {
    if (document.querySelectorAll(".custom-select-sort-bar").length === 0)
      return;

    // Эта функция *теперь* видна всем в этой "коробке"
    function closeAllSelects(exceptElement) {
      document
        .querySelectorAll(".custom-select-sort-bar .select-items")
        .forEach((items) => {
          if (items !== exceptElement) {
            items.classList.add("select-hide");
          }
        });
      document
        .querySelectorAll(".custom-select-sort-bar .select-selected")
        .forEach((display) => {
          if (!exceptElement || display.nextElementSibling !== exceptElement) {
            display.classList.remove("select-arrow-active");
          }
        });
    }

    const customSelects = document.querySelectorAll(".custom-select-sort-bar");

    customSelects.forEach((selectWrapper) => {
      const realSelect = selectWrapper.querySelector("select");
      const selectedDisplay = selectWrapper.querySelector(".select-selected");
      const optionsContainer = selectWrapper.querySelector(".select-items");

      if (!realSelect || !selectedDisplay || !optionsContainer) return;

      selectedDisplay.addEventListener("click", function (e) {
        e.stopPropagation();
        closeAllSelects(optionsContainer); // OK
        optionsContainer.classList.toggle("select-hide");
        this.classList.toggle("select-arrow-active");
      });

      optionsContainer.innerHTML = "";
      Array.from(realSelect.options).forEach((option, index) => {
        const optionDiv = document.createElement("DIV");
        optionDiv.innerHTML = option.innerHTML;
        if (index === realSelect.selectedIndex) {
          optionDiv.classList.add("same-as-selected");
        }
        optionDiv.addEventListener("click", function () {
          realSelect.selectedIndex = index;
          selectedDisplay.innerHTML = this.innerHTML;
          const currentSelected =
            optionsContainer.querySelector(".same-as-selected");
          if (currentSelected) {
            currentSelected.classList.remove("same-as-selected");
          }
          this.classList.add("same-as-selected");
          optionsContainer.classList.add("select-hide");
          selectedDisplay.classList.remove("select-arrow-active");
          realSelect.dispatchEvent(new Event("change"));
        });
        optionsContainer.appendChild(optionDiv);
      });
    });

    document.addEventListener("click", () => closeAllSelects(null));
  })(); // <-- Конец "коробки" для Sort Bar
}); // <-- КОНЕЦ ЕДИНОГО DOMContentLoaded
