// ^ Write your JavaScript code here

//scroll
var header = document.getElementById("header");
var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

var sections = [];

for (var i = 0; i < navLinks.length; i++) {
  var section = document.querySelector(navLinks[i].getAttribute("href"));

  if (section) {
    sections.push(section);
  }
}

function setActiveLink(activeId) {
  for (var i = 0; i < navLinks.length; i++) { 
    navLinks[i].classList.toggle("active", navLinks[i].getAttribute("href") === "#" + activeId);
  }
}

function updateActiveLink() {
  if (!sections.length) {
    return;
  }

  var headerHeight = header ? header.offsetHeight : 85;
  var currentId = sections[0].id;

  for (var i = 0; i < sections.length; i++) {
    if (window.scrollY + headerHeight >= sections[i].offsetTop) {
      currentId = sections[i].id;
    }
  }

  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20) {
    currentId = sections[sections.length - 1].id;
  }

  setActiveLink(currentId);
}

window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);
updateActiveLink();


//them mode
var themeStorageKey = "themeMode";
var themeToggleButton = document.getElementById("theme-toggle-button");

function applyTheme(mode) {
  var htmlElement = document.documentElement;

  if (mode === "dark") {
    htmlElement.classList.add("dark");
  } else {
    htmlElement.classList.remove("dark");
  }

  if (themeToggleButton) {
    themeToggleButton.setAttribute(
      "aria-pressed",
      mode === "dark" ? "true" : "false"
    );
  }
}

function getSavedTheme() {
  var savedTheme = localStorage.getItem(themeStorageKey);

  if (savedTheme === "dark" || savedTheme === "light") {
    return savedTheme;
  }

  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function toggleTheme() {
  var isDarkNow = document.documentElement.classList.contains("dark");
  var nextMode = isDarkNow ? "light" : "dark";

  applyTheme(nextMode);
  localStorage.setItem(themeStorageKey, nextMode);
}

applyTheme(getSavedTheme());


if (themeToggleButton) {
  themeToggleButton.addEventListener("click", toggleTheme);
}

//nav and taps
var buttons = document.querySelectorAll("#portfolio-filters .portfolio-filter");
var items = document.querySelectorAll("#portfolio-grid .portfolio-item");

function setActiveFilterButton(selectedButton) {
  for (var i = 0; i < buttons.length; i++ ) {
    var button = buttons[i];
    var isSelected = button === selectedButton;

    button.classList.toggle("active", isSelected);
    button.setAttribute("aria-pressed", isSelected ? "true" : "false");
  }
}

function filterPortfolioItems(selectedCategory) {
  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    var itemCategory = item.getAttribute("data-category");
    var shouldShow = selectedCategory === "all" || itemCategory === selectedCategory;

    item.hidden = !shouldShow;
  }
}

function handleFilterClick() {
  var selectedCategory = this.getAttribute("data-filter");

  setActiveFilterButton(this);
  filterPortfolioItems(selectedCategory);
}

for (var i = 0; i < buttons.length; i = i + 1) {
  buttons[i].addEventListener("click", handleFilterClick);}
  


//carousel


var carousel = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll("#testimonials-carousel .testimonial-card");
var nextButton = document.getElementById("next-testimonial");
var prevButton = document.getElementById("prev-testimonial");
var firstDot = document.querySelector(".carousel-indicator");
var indicatorsBox = document.getElementById("carousel-indicators") ||
  (firstDot ? firstDot.parentElement : null);

var currentIndex = 0;

function getCardsPerView() {
  if (window.innerWidth >= 1024) {
    return 3;
  }

  if (window.innerWidth >= 640) {
    return 2;
  }

  return 1;
}

function getMaxIndex() {
  return Math.max(cards.length - getCardsPerView(), 0);
}

function renderIndicators() {
  if (!indicatorsBox) {
    return;
  }

  indicatorsBox.innerHTML = "";

  for (var i = 0; i <= getMaxIndex(); i++) {
    var dot = document.createElement("button");
    dot.type = "button";
    dot.className =
      "carousel-indicator w-3 h-3 rounded-full bg-slate-400 dark:bg-slate-600 transition-all duration-300 hover:scale-125 cursor-pointer";
    dot.setAttribute("data-index", i);
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", "التوصية " + (i + 1));
    dot.addEventListener("click", handleIndicatorClick);
    indicatorsBox.appendChild(dot);
  }
}

function updateIndicators() {
  if (!indicatorsBox) {
    return;
  }

  var dots = indicatorsBox.children;

  for (var i = 0; i < dots.length; i++) {
    dots[i].setAttribute("aria-selected", i === currentIndex ? "true" : "false");
  }
}

function updateCarouselPosition() {
  var maxIndex = getMaxIndex();

  if (currentIndex < 0) {
    currentIndex = maxIndex;
  }

  if (currentIndex > maxIndex) {
    currentIndex = 0;
  }

  if (carousel && cards.length) {
    var stepPx = cards[0].getBoundingClientRect().width;
    carousel.style.transform = "translateX(" + currentIndex * stepPx + "px)";
  }

  updateIndicators();
}

function showNextTestimonial() {
  currentIndex++;
  updateCarouselPosition();
}

function showPrevTestimonial() {
  currentIndex--;
  updateCarouselPosition();
}

function handleIndicatorClick() {
  currentIndex = Number(this.getAttribute("data-index"));
  updateCarouselPosition();
}

function handleResize() {
  currentIndex = Math.min(currentIndex, getMaxIndex());
  renderIndicators();
  updateCarouselPosition();
}

if (nextButton) {
  nextButton.addEventListener("click", showNextTestimonial);
}

if (prevButton) {
  prevButton.addEventListener("click", showPrevTestimonial);
}

window.addEventListener("resize", handleResize);
handleResize();

//Sidebar
var settingsToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettingsButton = document.getElementById("close-settings");
var resetSettingsButton = document.getElementById("reset-settings");
var fontButtons = document.querySelectorAll(".font-option");
var colorsGrid = document.getElementById("theme-colors-grid");

var fontStorageKey = "selectedFont";
var colorStorageKey = "selectedColor";
var defaultFont = "tajawal";

var rootStyles = getComputedStyle(document.documentElement);

function getDefaultColor(name, fallback) {
  return rootStyles.getPropertyValue(name).trim() || fallback;
}

var colorThemes = [
  {
    name: "Purple Blue",colors: [
      getDefaultColor("--color-primary", "#6366f1"),
      getDefaultColor("--color-secondary", "#8b5cf6"),
      getDefaultColor("--color-accent", "#ec4899")
    ]
  },
  { name: "Pink Orange", colors: ["#f97316", "#ffaf24", "#ab1717"] },
  { name: "Grean Empareld", colors: ["#10b981", "#14b8a6", "#84cc16"] },
  { name: "Blue Cyan", colors: ["#3b82f6", "#06b6d4", "#6366f1"] },
  { name: "Red Rose", colors: ["#ef4444", "#f43f5e", "#f97316"] },
  { name: "Turquoise", colors: ["#0d9488", "#0891b2", "#22c55e"] }
];
var colorVariables = ["--color-primary", "--color-secondary", "--color-accent"];

function setSidebarOpen(isOpen) {
  if (!settingsSidebar || !settingsToggle) {
    return;
  }

  settingsSidebar.classList.toggle("translate-x-full", !isOpen);
  settingsSidebar.setAttribute("aria-hidden", isOpen ? "false" : "true");
  settingsSidebar.inert = !isOpen;
  settingsToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  settingsToggle.style.right = isOpen ? settingsSidebar.offsetWidth + "px" : "";
}

function isSidebarOpen() {
  return settingsSidebar && !settingsSidebar.classList.contains("translate-x-full");
}

function applyFont(font) {
  for (var i = 0; i < fontButtons.length; i++) {
    var button = fontButtons[i];
    var buttonFont = button.getAttribute("data-font");
    var isSelected = buttonFont === font;

    document.body.classList.toggle("font-" + buttonFont, isSelected);
    button.classList.toggle("active", isSelected);
    button.setAttribute("aria-checked", isSelected ? "true" : "false");
  }
}

function applyColor(index) {
  if (!colorThemes[index]) {
    index = 0;
  }

  for (var i = 0; i < colorVariables.length; i++) {
    if (index === 0) {
      document.documentElement.style.removeProperty(colorVariables[i]);
    } else {
      document.documentElement.style.setProperty(colorVariables[i], colorThemes[index].colors[i]);
    }
  }

  if (colorsGrid) {
    for (var j = 0; j < colorsGrid.children.length; j++) {
      colorsGrid.children[j].setAttribute("aria-pressed", j === index ? "true" : "false");
    }
  }
}

function createColorButton(theme, index) {
  var button = document.createElement("button");
  button.type = "button";
  button.className = "color-option";
  button.title = theme.name;
  button.setAttribute("aria-label", theme.name);
  button.style.background =
    "linear-gradient(135deg, " + theme.colors[0] + ", " + theme.colors[1] + ")";

  button.addEventListener("click", function () {
    applyColor(index);
    localStorage.setItem(colorStorageKey, index);
  });

  colorsGrid.appendChild(button);
}

if (colorsGrid) {
  for (var i = 0; i < colorThemes.length; i++) {
    createColorButton(colorThemes[i], i);
  }
}

for (var i = 0; i < fontButtons.length; i++) {
  fontButtons[i].addEventListener("click", function () {
    var font = this.getAttribute("data-font");
    applyFont(font);
    localStorage.setItem(fontStorageKey, font);
  });
}

if (settingsToggle) {
  settingsToggle.addEventListener("click", function () {
    setSidebarOpen(!isSidebarOpen());
  });
}

if (closeSettingsButton) {
  closeSettingsButton.addEventListener("click", function () {
    setSidebarOpen(false);
  });
}
document.addEventListener("click", function (event) {
  if (
    isSidebarOpen() &&
    !settingsSidebar.contains(event.target) &&
    !settingsToggle.contains(event.target)
  ) {
    setSidebarOpen(false);
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    setSidebarOpen(false);
  }
});

if (resetSettingsButton) {
  resetSettingsButton.addEventListener("click", function () {
    localStorage.removeItem(fontStorageKey);
    localStorage.removeItem(colorStorageKey);
    applyFont(defaultFont);
    applyColor(0);
  });
}

setSidebarOpen(false);
applyFont(localStorage.getItem(fontStorageKey) || defaultFont);
applyColor(Number(localStorage.getItem(colorStorageKey)));

//top
var scrollTopButton = document.getElementById("scroll-to-top");

function updateScrollTopButton() {
  var shouldShow = window.scrollY > 300;

  scrollTopButton.classList.toggle("opacity-0", !shouldShow);
  scrollTopButton.classList.toggle("invisible", !shouldShow);
}

if (scrollTopButton) {
  scrollTopButton.addEventListener("click", function () {
    window.scrollTo({ top: 0});
  });

  window.addEventListener("scroll", updateScrollTopButton);
  updateScrollTopButton();
}