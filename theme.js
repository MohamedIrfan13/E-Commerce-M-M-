// js/theme.js
(function () {
    const THEME_KEY = "mm_theme"; // localStorage key
    const body = document.body;
  
    // If page includes the toggle button in HTML, grab it
    function getToggleElements() {
      return {
        toggleBtn: document.getElementById("theme-toggle"),
        themeIcon: document.getElementById("theme-icon")
      };
    }
  
    // Set icon to reflect CURRENT state:
    // - light mode  => show sun icon
    // - dark mode   => show moon icon
    function setIcon(isDark, themeIcon) {
      if (!themeIcon) return;
      if (isDark) {
        themeIcon.className = "fa-solid fa-moon"; // current = dark -> moon icon
      } else {
        themeIcon.className = "fa-solid fa-sun";  // current = light -> sun icon
      }
    }
  
    // Apply theme by toggling body.dark
    function applyTheme(isDark) {
      if (isDark) body.classList.add("dark");
      else body.classList.remove("dark");
  
      const { themeIcon } = getToggleElements();
      setIcon(isDark, themeIcon);
    }
  
    // Get saved choice or fallback to OS preference
    function getInitialTheme() {
      try {
        const saved = localStorage.getItem(THEME_KEY);
        if (saved === "dark") return true;
        if (saved === "light") return false;
      } catch (e) { /* ignore */ }
  
      // fallback to prefers-color-scheme
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
  
    // Toggle function and save choice
    function toggleTheme() {
      const isDarkNow = body.classList.contains("dark");
      const nextDark = !isDarkNow;
      applyTheme(nextDark);
      try {
        localStorage.setItem(THEME_KEY, nextDark ? "dark" : "light");
      } catch (e) { /* ignore storage errors */ }
    }
  
    // Attach click handler when toggle button exists
    function attachHandler() {
      const { toggleBtn } = getToggleElements();
      if (toggleBtn) {
        toggleBtn.addEventListener("click", toggleTheme);
      }
    }
  
    // Sync across tabs: if theme changed in another tab, apply it here
    window.addEventListener("storage", (e) => {
      if (e.key === THEME_KEY) {
        applyTheme(e.newValue === "dark");
      }
    });
  
    // Initialize as early as possible
    const initialIsDark = getInitialTheme();
    applyTheme(initialIsDark);
  
    // Attach handler after DOM ready in case button isn't inlined yet
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", attachHandler);
    } else {
      attachHandler();
    }
  })();
  