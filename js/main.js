var htmlElement = document.documentElement;
var bodyElement = document.body;

var navLinks = document.querySelectorAll(".nav-links a");
var themeToggleBtn = document.getElementById("theme-toggle-button");

var filterButtons = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");

var carousel = document.getElementById("testimonials-carousel");
var testimonialCards = document.querySelectorAll(".testimonial-card");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var indicatorsBox = document.querySelector("[aria-label='مؤشرات التوصيات']");

var settingsToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettingsBtn = document.getElementById("close-settings");
var resetSettingsBtn = document.getElementById("reset-settings");
var fontOptions = document.querySelectorAll(".font-option");
var colorsGrid = document.getElementById("theme-colors-grid");

var scrollTopBtn = document.getElementById("scroll-to-top");

var customSelects = document.querySelectorAll(".custom-select-wrapper");

var currentSlide = 0;
var themeColors = [
  { name: "Indigo", primary: "#6366f1", secondary: "#8b5cf6", accent: "#ec4899" },
  { name: "Blue", primary: "#3b82f6", secondary: "#06b6d4", accent: "#8b5cf6" },
  { name: "Emerald", primary: "#10b981", secondary: "#14b8a6", accent: "#84cc16" },
  { name: "Rose", primary: "#f43f5e", secondary: "#ec4899", accent: "#f97316" },
  { name: "Orange", primary: "#f97316", secondary: "#f59e0b", accent: "#ef4444" },
  { name: "Violet", primary: "#8b5cf6", secondary: "#a855f7", accent: "#ec4899" },
  { name: "Teal", primary: "#0d9488", secondary: "#0ea5e9", accent: "#6366f1" },
  { name: "Pink", primary: "#ec4899", secondary: "#d946ef", accent: "#f43f5e" },
];

var activeFilterClasses = "bg-linear-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/50";
var inactiveFilterClasses = "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700";

var normalLinkClasses = "text-slate-600 dark:text-slate-300";
var activeLinkClasses = "text-primary font-bold";

var activeDotClasses = "bg-accent";
var inactiveDotClasses = "bg-slate-400 dark:bg-slate-600";

displayColors();
displayIndicators();
loadSavedSettings();
changeActiveLink();
toggleScrollTopBtn();

window.addEventListener("scroll", function () {
  changeActiveLink();
  toggleScrollTopBtn();
});

window.addEventListener("resize", function () {
  if (currentSlide > getMaxSlide()) {
    currentSlide = getMaxSlide();
  }

  displayIndicators();
  moveCarousel();
});

themeToggleBtn.addEventListener("click", toggleTheme);

for (var i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    filterPortfolio(this);
  });
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

settingsToggle.addEventListener("click", function () {
  if (settingsSidebar.classList.contains("translate-x-full")) {
    openSettings();
  } else {
    closeSettings();
  }
});

closeSettingsBtn.addEventListener("click", closeSettings);
resetSettingsBtn.addEventListener("click", resetSettings);

for (var i = 0; i < fontOptions.length; i++) {
  fontOptions[i].addEventListener("click", function () {
    changeFont(this.getAttribute("data-font"));
  });
}

scrollTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeSettings();
    closeAllSelects();
  }
});

document.addEventListener("click", function (e) {
  if (!settingsSidebar.contains(e.target) && !settingsToggle.contains(e.target)) {
    closeSettings();
  }

  if (!e.target.closest(".custom-select-wrapper")) {
    closeAllSelects();
  }
});

function changeActiveLink() {
  var scrollPosition = window.scrollY + 150;
  var currentId = "#hero-section";

  for (var i = 0; i < navLinks.length; i++) {
    var section = document.querySelector(navLinks[i].getAttribute("href"));

    if (section && scrollPosition >= section.offsetTop) {
      currentId = navLinks[i].getAttribute("href");
    }
  }

  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) {
    currentId = navLinks[navLinks.length - 1].getAttribute("href");
  }

  for (var i = 0; i < navLinks.length; i++) {
    var classesToAdd, classesToRemove;

    if (navLinks[i].getAttribute("href") === currentId) {
      classesToAdd = activeLinkClasses;
      classesToRemove = normalLinkClasses;
    } else {
      classesToAdd = normalLinkClasses;
      classesToRemove = activeLinkClasses;
    }

    changeClasses(navLinks[i], classesToRemove, false);
    changeClasses(navLinks[i], classesToAdd, true);
  }
}

function changeClasses(element, classesString, isAdd) {
  var classes = classesString.split(" ");

  for (var i = 0; i < classes.length; i++) {
    if (isAdd) {
      element.classList.add(classes[i]);
    } else {
      element.classList.remove(classes[i]);
    }
  }
}

function toggleTheme() {
  htmlElement.classList.toggle("dark");

  var isDark = htmlElement.classList.contains("dark");

  themeToggleBtn.setAttribute("aria-pressed", isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

function filterPortfolio(clickedBtn) {
  var filter = clickedBtn.getAttribute("data-filter");

  for (var i = 0; i < filterButtons.length; i++) {
    changeClasses(filterButtons[i], activeFilterClasses, false);
    changeClasses(filterButtons[i], inactiveFilterClasses, true);
    filterButtons[i].classList.remove("active");
    filterButtons[i].setAttribute("aria-pressed", "false");
  }

  changeClasses(clickedBtn, inactiveFilterClasses, false);
  changeClasses(clickedBtn, activeFilterClasses, true);
  clickedBtn.classList.add("active");
  clickedBtn.setAttribute("aria-pressed", "true");

  for (var i = 0; i < portfolioItems.length; i++) {
    var category = portfolioItems[i].getAttribute("data-category");

    if (filter === "all" || filter === category) {
      portfolioItems[i].classList.remove("hidden");
    } else {
      portfolioItems[i].classList.add("hidden");
    }
  }
}

function getCardsPerView() {
  if (window.innerWidth >= 1024) {
    return 3;
  } else if (window.innerWidth >= 640) {
    return 2;
  }

  return 1;
}

function getMaxSlide() {
  return testimonialCards.length - getCardsPerView();
}

function moveCarousel() {
  var move = currentSlide * (100 / getCardsPerView());

  carousel.style.transform = "translateX(" + move + "%)";

  var dots = document.querySelectorAll(".carousel-indicator");

  for (var i = 0; i < dots.length; i++) {
    if (i === currentSlide) {
      changeClasses(dots[i], inactiveDotClasses, false);
      changeClasses(dots[i], activeDotClasses, true);
      dots[i].setAttribute("aria-selected", "true");
    } else {
      changeClasses(dots[i], activeDotClasses, false);
      changeClasses(dots[i], inactiveDotClasses, true);
      dots[i].setAttribute("aria-selected", "false");
    }
  }
}

function nextSlide() {
  if (currentSlide >= getMaxSlide()) {
    currentSlide = 0;
  } else {
    currentSlide++;
  }

  moveCarousel();
}

function prevSlide() {
  if (currentSlide <= 0) {
    currentSlide = getMaxSlide();
  } else {
    currentSlide--;
  }

  moveCarousel();
}

function displayIndicators() {
  indicatorsBox.innerHTML = "";

  for (var i = 0; i <= getMaxSlide(); i++) {
    var dot = document.createElement("button");

    dot.className = "carousel-indicator w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 cursor-pointer";
    changeClasses(dot, i === currentSlide ? activeDotClasses : inactiveDotClasses, true);

    dot.setAttribute("data-index", i);
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", "التوصية " + (i + 1));
    dot.setAttribute("aria-selected", i === currentSlide);
    dot.setAttribute("type", "button");

    dot.addEventListener("click", function () {
      currentSlide = Number(this.getAttribute("data-index"));
      moveCarousel();
    });

    indicatorsBox.appendChild(dot);
  }
}

function openSettings() {
  settingsSidebar.classList.remove("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "false");
  settingsToggle.setAttribute("aria-expanded", "true");
}

function closeSettings() {
  settingsSidebar.classList.add("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "true");
  settingsToggle.setAttribute("aria-expanded", "false");
}

function changeFont(fontName) {
  bodyElement.classList.remove("font-alexandria");
  bodyElement.classList.remove("font-tajawal");
  bodyElement.classList.remove("font-cairo");
  bodyElement.classList.add("font-" + fontName);

  for (var i = 0; i < fontOptions.length; i++) {
    if (fontOptions[i].getAttribute("data-font") === fontName) {
      fontOptions[i].classList.add("active");
      fontOptions[i].setAttribute("aria-checked", "true");
    } else {
      fontOptions[i].classList.remove("active");
      fontOptions[i].setAttribute("aria-checked", "false");
    }
  }

  localStorage.setItem("font", fontName);
}

function displayColors() {
  colorsGrid.innerHTML = "";

  for (var i = 0; i < themeColors.length; i++) {
    var colorBtn = document.createElement("button");

    colorBtn.className = "color-option w-full h-12 rounded-xl transition-all duration-300 hover:scale-110";
    colorBtn.style.background = "linear-gradient(135deg, " + themeColors[i].primary + ", " + themeColors[i].secondary + ", " + themeColors[i].accent + ")";
    colorBtn.style.border = "3px solid transparent";

    colorBtn.setAttribute("data-index", i);
    colorBtn.setAttribute("title", themeColors[i].name);
    colorBtn.setAttribute("aria-label", themeColors[i].name);
    colorBtn.setAttribute("type", "button");

    colorBtn.addEventListener("click", function () {
      changeColor(Number(this.getAttribute("data-index")));
    });

    colorsGrid.appendChild(colorBtn);
  }
}

function changeColor(index) {
  htmlElement.style.setProperty("--color-primary", themeColors[index].primary);
  htmlElement.style.setProperty("--color-secondary", themeColors[index].secondary);
  htmlElement.style.setProperty("--color-accent", themeColors[index].accent);

  var colorBtns = document.querySelectorAll(".color-option");

  for (var i = 0; i < colorBtns.length; i++) {
    colorBtns[i].style.border = i === index ? "3px solid currentColor" : "3px solid transparent";
  }

  localStorage.setItem("colorIndex", index);
}

function resetSettings() {
  localStorage.removeItem("theme");
  localStorage.removeItem("font");
  localStorage.removeItem("colorIndex");

  htmlElement.classList.add("dark");
  themeToggleBtn.setAttribute("aria-pressed", "true");

  changeFont("tajawal");
  localStorage.removeItem("font");

  htmlElement.style.removeProperty("--color-primary");
  htmlElement.style.removeProperty("--color-secondary");
  htmlElement.style.removeProperty("--color-accent");

  var colorBtns = document.querySelectorAll(".color-option");

  for (var i = 0; i < colorBtns.length; i++) {
    colorBtns[i].style.border = "3px solid transparent";
  }
}

function loadSavedSettings() {
  var savedTheme = localStorage.getItem("theme");
  var savedFont = localStorage.getItem("font");
  var savedColor = localStorage.getItem("colorIndex");

  if (savedTheme === "light") {
    htmlElement.classList.remove("dark");
  } else {
    htmlElement.classList.add("dark");
  }

  themeToggleBtn.setAttribute("aria-pressed", htmlElement.classList.contains("dark"));

  changeFont(savedFont !== null ? savedFont : "tajawal");

  if (savedColor !== null) {
    changeColor(Number(savedColor));
  }
}

function toggleScrollTopBtn() {
  if (window.scrollY > 400) {
    scrollTopBtn.style.opacity = "1";
    scrollTopBtn.style.visibility = "visible";
  } else {
    scrollTopBtn.style.opacity = "0";
    scrollTopBtn.style.visibility = "hidden";
  }
}

for (var i = 0; i < customSelects.length; i++) {
  setUpSelect(customSelects[i]);
}

function setUpSelect(wrapper) {
  var select = wrapper.querySelector(".custom-select");
  var options = wrapper.querySelector(".custom-options");
  var selectedText = wrapper.querySelector(".selected-text");
  var arrow = wrapper.querySelector("i");
  var optionItems = wrapper.querySelectorAll(".custom-option");

  select.addEventListener("click", function () {
    var isHidden = options.classList.contains("hidden");

    closeAllSelects();

    if (isHidden) {
      options.classList.remove("hidden");
      select.setAttribute("aria-expanded", "true");
      arrow.style.transform = "rotate(180deg)";
    }
  });

  select.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      select.click();
    }
  });

  for (var i = 0; i < optionItems.length; i++) {
    optionItems[i].addEventListener("click", function () {
      selectedText.innerHTML = this.getAttribute("data-value");
      selectedText.classList.remove("text-slate-500");
      selectedText.classList.remove("dark:text-slate-400");
      select.setAttribute("data-value", this.getAttribute("data-value"));

      closeAllSelects();
    });
  }
}

function closeAllSelects() {
  var allOptions = document.querySelectorAll(".custom-options");
  var allSelects = document.querySelectorAll(".custom-select");

  for (var i = 0; i < allOptions.length; i++) {
    allOptions[i].classList.add("hidden");
    allSelects[i].setAttribute("aria-expanded", "false");
    allSelects[i].querySelector("i").style.transform = "rotate(0deg)";
  }
}