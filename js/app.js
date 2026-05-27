(function () {
  const VARIANTS = ["raymond", "judy", "apple"];
  const SCENES = ["office", "cliff", "meadow"];
  const NEXT_STYLES = ["triangle", "heart", "triangle"];
  const THEME_KEY = "pocket-wisdom-theme";

  let currentId = null;

  function getRandomQuote(excludeId) {
    if (QUOTES.length === 0) return null;
    if (QUOTES.length === 1) return QUOTES[0];

    let quote;
    do {
      const index = Math.floor(Math.random() * QUOTES.length);
      quote = QUOTES[index];
    } while (quote.id === excludeId);

    return quote;
  }

  function getTheme() {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }

  function setTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");

    const btn = document.getElementById("btn-theme");
    btn.setAttribute(
      "aria-label",
      isDark ? "라이트 모드로 전환" : "다크 모드로 전환"
    );
    btn.setAttribute("title", isDark ? "낮 테마" : "밤 테마");
  }

  function toggleTheme() {
    setTheme(getTheme() === "dark" ? "light" : "dark");
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") {
      setTheme(saved);
    } else {
      setTheme("light");
    }
    document.getElementById("btn-theme").addEventListener("click", toggleTheme);
  }

  function applyStyle(quote) {
    const index = (quote.id - 1) % 3;
    const panel = document.getElementById("quote-panel");
    const island = document.getElementById("island");
    const btn = document.getElementById("btn-find");

    panel.dataset.variant = VARIANTS[index];
    island.dataset.scene = SCENES[index];
    btn.className = `dialogue__next dialogue__next--${NEXT_STYLES[index]}`;

    const mark = NEXT_STYLES[index] === "heart" ? "♥" : "▼";
    document.getElementById("dialogue-hint").textContent =
      `${mark} 을 눌러 다른 주민의 말을 들어보세요`;
  }

  function renderQuote(quote) {
    document.getElementById("quote-character").textContent =
      quote.character || "—";
    document.getElementById("quote-text").textContent = quote.text;

    const animationEl = document.getElementById("quote-animation");
    if (quote.animation && quote.animation !== "—") {
      animationEl.textContent = `《${quote.animation}》`;
      animationEl.hidden = false;
    } else {
      animationEl.textContent = "";
      animationEl.hidden = true;
    }

    applyStyle(quote);
  }

  function showNextQuote() {
    const panel = document.getElementById("quote-panel");
    const quote = getRandomQuote(currentId);
    if (!quote) return;

    panel.classList.add("is-fading");
    window.setTimeout(() => {
      currentId = quote.id;
      renderQuote(quote);
      panel.classList.remove("is-fading");
    }, 200);
  }

  function init() {
    initTheme();

    const quote = getRandomQuote(null);
    if (quote) {
      currentId = quote.id;
      renderQuote(quote);
    }

    document.getElementById("btn-find").addEventListener("click", showNextQuote);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
