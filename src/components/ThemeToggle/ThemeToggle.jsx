import { useEffect, useState, useCallback } from "react";
import "./ThemeToggle.css";

const STORAGE_KEY = "dejen-theme";

const getInitialTheme = () => {
  if (typeof window === "undefined") return "dark";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "light" || stored === "dark") return stored;
  // Respect the system preference the first time, default to dark.
  const prefersLight =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches;
  return prefersLight ? "light" : "dark";
};

const applyTheme = (theme) => {
  const root = document.documentElement;
  // Enable the scoped transition only during an actual toggle.
  root.classList.add("theme-transition");
  root.setAttribute("data-theme", theme);
  window.clearTimeout(applyTheme._t);
  applyTheme._t = window.setTimeout(
    () => root.classList.remove("theme-transition"),
    500
  );
};

const ThemeToggle = () => {
  const [theme, setTheme] = useState(getInitialTheme);

  // Keep <html data-theme> and storage in sync.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      applyTheme(next);
      return next;
    });
  }, []);

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={`theme-toggle ${isDark ? "is-dark" : "is-light"}`}
      onClick={toggle}
      role="switch"
      aria-checked={!isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <span className="theme-toggle__track">
        <span className="theme-toggle__thumb">
          {/* Moon */}
          <svg
            className="theme-toggle__icon theme-toggle__icon--moon"
            viewBox="0 0 24 24"
            width="14"
            height="14"
            aria-hidden="true"
          >
            <path
              d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
              fill="currentColor"
            />
          </svg>
          {/* Sun */}
          <svg
            className="theme-toggle__icon theme-toggle__icon--sun"
            viewBox="0 0 24 24"
            width="14"
            height="14"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4.2" fill="currentColor" />
            <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <line x1="12" y1="2.5" x2="12" y2="5" />
              <line x1="12" y1="19" x2="12" y2="21.5" />
              <line x1="2.5" y1="12" x2="5" y2="12" />
              <line x1="19" y1="12" x2="21.5" y2="12" />
              <line x1="5.1" y1="5.1" x2="6.8" y2="6.8" />
              <line x1="17.2" y1="17.2" x2="18.9" y2="18.9" />
              <line x1="5.1" y1="18.9" x2="6.8" y2="17.2" />
              <line x1="17.2" y1="6.8" x2="18.9" y2="5.1" />
            </g>
          </svg>
        </span>
      </span>
    </button>
  );
};

export default ThemeToggle;
