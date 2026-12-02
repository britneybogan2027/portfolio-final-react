
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

function Header() {
  // Remember the user's selected theme.
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") === "dark";
    } catch {
      return false;
    }
  });

  // Update the website whenever the theme changes.
  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);

    try {
      localStorage.setItem(
        "portfolio-theme",
        darkMode ? "dark" : "light"
      );
    } catch {
      // Dark mode still works without localStorage.
    }

    return () => {
      document.body.classList.remove("dark-mode");
    };
  }, [darkMode]);

  function toggleTheme() {
    setDarkMode((previousMode) => !previousMode);
  }

  return (
    <header className="site-header">
      <div className="container header-content">

        {/* Website Logo */}
        <NavLink className="logo" to="/">
          Britney Bogan
        </NavLink>

        {/* Main Navigation */}
        <nav aria-label="Main Navigation">
          <ul className="nav-links">

            <li>
              <NavLink to="/" end>
                Home
              </NavLink>
            </li>

            <li>
              <NavLink to="/about">
                About Me
              </NavLink>
            </li>

            <li>
              <NavLink to="/education">
                Education
              </NavLink>
            </li>

            <li>
              <NavLink to="/experience">
                Experience
              </NavLink>
            </li>

            <li>
              <NavLink to="/leadership">
                Leadership
              </NavLink>
            </li>

            <li>
              <NavLink to="/projects">
                Projects
              </NavLink>
            </li>

            <li>
              <NavLink to="/contact">
                Contact
              </NavLink>
            </li>

          </ul>
        </nav>

        {/* Dark Mode Button */}
        <button
          type="button"
          id="theme-toggle"
          className="theme-button"
          onClick={toggleTheme}
          aria-label={
            darkMode
              ? "Switch to light mode"
              : "Switch to dark mode"
          }
          aria-pressed={darkMode}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

      </div>
    </header>
  );
}

export default Header;
