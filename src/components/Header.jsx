import { useEffect } from "react";

export default function Header() {

  useEffect(() => {
    const hamburgerInput = document.getElementById("hamburgerToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    const closeBtn = document.getElementById("menuCloseBtn");
    const menuLinks = mobileMenu ? mobileMenu.querySelectorAll("a") : [];

    function openMenu() {
      if (!mobileMenu) return;

      mobileMenu.classList.add("active");
      document.body.style.overflow = "hidden";

      menuLinks.forEach((link, i) => {
        link.style.opacity = "0";
        link.style.transform = "translateX(32px)";
        setTimeout(() => {
          link.style.opacity = "1";
          link.style.transform = "translateX(0)";
          link.style.transition = "0.45s ease";
        }, i * 90);
      });
    }

    function closeMenu() {
      if (!mobileMenu) return;
      mobileMenu.classList.remove("active");
      document.body.style.overflow = "";
      if (hamburgerInput) hamburgerInput.checked = false;
    }

    if (hamburgerInput) {
      hamburgerInput.addEventListener("change", () => {
        hamburgerInput.checked ? openMenu() : closeMenu();
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeMenu();
      });
    }

    menuLinks.forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    return () => {
      if (hamburgerInput) {
        hamburgerInput.removeEventListener("change", openMenu);
        hamburgerInput.removeEventListener("change", closeMenu);
      }
      if (closeBtn) closeBtn.removeEventListener("click", closeMenu);
      menuLinks.forEach(link => link.removeEventListener("click", closeMenu));
    };

  }, []);


  return (
    <>
      <header>
        <div className="logo-container">
          <img src="/img/logo.png" alt="Argus Logo" className="logo-img" />
          <span className="logo-text">ARGUS</span>
        </div>

        <nav className="nav-center">
          <a href="#">Explore</a>
          <a href="#">Services</a>
          <a href="#">Insights</a>
          <a href="/developer">Developer</a>
        </nav>

        <div className="nav-right">
          <button
            className="button"
            onClick={() => (window.location.href = "/signup")}
          >
            Signup
          </button>

          <label className="hamburger">
            <input type="checkbox" id="hamburgerToggle" aria-label="Open menu" />
            <svg viewBox="0 0 32 32">
              <path
                className="line line-top-bottom"
                d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
              ></path>
              <path className="line" d="M7 16 27 16"></path>
            </svg>
          </label>
        </div>
      </header>

      <nav className="mobile-menu" id="mobileMenu">
        <button className="menu-close" id="menuCloseBtn" aria-label="Close menu">
          <span className="menu-close-line"></span>
          <span className="menu-close-line"></span>
        </button>

        <a href="#">Explore</a>
        <a href="#services">Services</a>
        <a href="#insights">Insights</a>
        <a href="/developer">Developer</a>
        <a href="/signup" className="signup-mini">Signup</a>
      </nav>
    </>
  );
}
