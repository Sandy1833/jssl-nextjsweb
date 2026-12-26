"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ABOUT_SUBMENU = [
  { label: "Introduction", href: "/about-us#introduction" },
  { label: "Vision & Mission", href: "/about-us#visionmission" },
  { label: "Value Proposition", href: "/about-us#valueproposition" },
  { label: "Management", href: "/about-us#management" },
  { label: "Awards", href: "/about-us#awards" },
  { label: "CSR", href: "/about-us#csr" },
  { label: "EHS", href: "/about-us#ehs" },
  { label: "RDSO", href: "/about-us#rdso" },
  { label: "Gallery", href: "/about-us#gallery" },
];

const NAV_LINKS = [
  { label: "EXPERTISE", href: "/expertise", match: ["/expertise", "/fabrication", "/erection"] },
  { label: "MANUFACTURING", href: "/manufacturing", match: ["/manufacturing"] },
  { label: "PROJECTS", href: "/projects", match: ["/projects"] },
  { label: "INVESTORS", href: "/investors", match: ["/investors"] },
  { label: "NEWS ROOM", href: "/newsroom", match: ["/newsroom"] },
  { label: "CAREERS", href: "/careers", match: ["/careers"] },
  { label: "CONTACT US", href: "/contact", match: ["/contact"] },
];

const LINKEDIN_URL = "https://www.linkedin.com/company/jsw-severfield-structures-ltd/";

function isRouteActive(pathname, patterns) {
  return patterns.some((pattern) => pathname === pattern || pathname.startsWith(`${pattern}/`));
}

function NavContent({
  menuId,
  pathname,
  menuOpen,
  subOpen,
  subDismissed,
  onToggleMenu,
  onCloseMenu,
  onSubItemClick,
  onSubMouseLeave,
  onSubLinkClick,
  navRef,
  subRef,
}) {
  const aboutActive = isRouteActive(pathname, ["/about-us"]);

  return (
    <div className="wrap nav" ref={navRef}>
      <Link href="/" className="logo" aria-label="JSSL" onClick={onCloseMenu}>
        <img src="/images/logo.png" alt="JSSL - JSW Severfield Structures Limited" />
      </Link>

      <nav className={`menu${menuOpen ? " open" : ""}`} id={menuId} aria-label="Main">
        <div
          className={`has-sub${subOpen ? " open" : ""}${subDismissed ? " sub-dismissed" : ""}${aboutActive ? " active" : ""}`}
          ref={subRef}
          onMouseLeave={onSubMouseLeave}
        >
          <Link
            href="/about-us"
            className="sub-toggle"
            aria-haspopup="true"
            aria-expanded={subOpen}
            onClick={onSubLinkClick}
          >
            ABOUT US{" "}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </Link>
          <ul className="submenu">
            {ABOUT_SUBMENU.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={onSubItemClick}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {NAV_LINKS.map((item) => {
          const active = isRouteActive(pathname, item.match);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={active ? "active" : undefined}
              aria-current={active ? "page" : undefined}
              onClick={onCloseMenu}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="nav-actions">
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-linkedin"
          aria-label="JSSL on LinkedIn"
        >
          <img src="/linkedin-blue.svg" alt="LinkedIn" />
        </a>

        <button
          type="button"
          className={`burger${menuOpen ? " open" : ""}`}
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={onToggleMenu}
        >
          <i />
          <i />
          <i />
        </button>
      </div>
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();

  const [openMenuPath, setOpenMenuPath] = useState(null);
  const [openSubPath, setOpenSubPath] = useState(null);
  const [primarySubDismissed, setPrimarySubDismissed] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(false);
  const [stickyMenuPath, setStickyMenuPath] = useState(null);
  const [stickySubPath, setStickySubPath] = useState(null);
  const [stickySubDismissed, setStickySubDismissed] = useState(false);

  const menuOpen = openMenuPath === pathname;
  const subOpen = openSubPath === pathname;
  const stickyMenuOpen = stickyMenuPath === pathname;
  const stickySubOpen = stickySubPath === pathname;

  const setMenuOpen = (next) => {
    setOpenMenuPath((prev) => {
      const current = prev === pathname;
      const value = typeof next === "function" ? next(current) : next;
      return value ? pathname : null;
    });
  };
  const setSubOpen = (next) => {
    setOpenSubPath((prev) => {
      const current = prev === pathname;
      const value = typeof next === "function" ? next(current) : next;
      return value ? pathname : null;
    });
  };
  const setStickyMenuOpen = (next) => {
    setStickyMenuPath((prev) => {
      const current = prev === pathname;
      const value = typeof next === "function" ? next(current) : next;
      return value ? pathname : null;
    });
  };
  const setStickySubOpen = (next) => {
    setStickySubPath((prev) => {
      const current = prev === pathname;
      const value = typeof next === "function" ? next(current) : next;
      return value ? pathname : null;
    });
  };

  const primaryNavRef = useRef(null);
  const primarySubRef = useRef(null);
  const stickySubRef = useRef(null);
  const stickyMenuOpenRef = useRef(false);

  useEffect(() => {
    stickyMenuOpenRef.current = stickyMenuOpen;
  }, [stickyMenuOpen]);

  // Close dropdowns on outside click and Escape key
  useEffect(() => {
    const handleClick = (e) => {
      if (primarySubRef.current && !primarySubRef.current.contains(e.target)) {
        setOpenSubPath(null);
      }
      if (stickySubRef.current && !stickySubRef.current.contains(e.target)) {
        setStickySubPath(null);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpenSubPath(null);
        setStickySubPath(null);
        setOpenMenuPath(null);
        setStickyMenuPath(null);
      }
    };

    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Sticky navbar: reveal on scroll up after leaving the hero navbar
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const dy = y - lastScrollY;
      const navHeight = primaryNavRef.current ? primaryNavRef.current.offsetHeight : 88;
      const start = navHeight + 120;

      if (y < start) {
        setStickyVisible(false);
        setStickyMenuPath(null);
        setStickySubPath(null);
      } else if (Math.abs(dy) > 6 && !stickyMenuOpenRef.current) {
        if (dy < 0) {
          setStickyVisible(true);
        } else {
          setStickyVisible(false);
          setStickyMenuPath(null);
          setStickySubPath(null);
        }
      }

      lastScrollY = y;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isTouchNav = () =>
    window.innerWidth <= 1000 || window.matchMedia("(hover: none)").matches;

  const handlePrimarySubClick = (e) => {
    if (isTouchNav()) {
      e.preventDefault();
      setSubOpen((prev) => !prev);
      return;
    }
    e.currentTarget.blur();
    setPrimarySubDismissed(true);
    setSubOpen(false);
    setMenuOpen(false);
  };

  const handleStickySubClick = (e) => {
    if (isTouchNav()) {
      e.preventDefault();
      setStickySubOpen((prev) => !prev);
      return;
    }
    e.currentTarget.blur();
    setStickySubDismissed(true);
    setStickySubOpen(false);
    setStickyMenuOpen(false);
  };

  const handlePrimarySubItemClick = (e) => {
    e.currentTarget.blur();
    setPrimarySubDismissed(true);
    setSubOpen(false);
    setMenuOpen(false);
  };

  const handleStickySubItemClick = (e) => {
    e.currentTarget.blur();
    setStickySubDismissed(true);
    setStickySubOpen(false);
    setStickyMenuOpen(false);
  };

  const handlePrimaryToggleMenu = () => {
    setMenuOpen((prev) => {
      const next = !prev;
      if (!next) setSubOpen(false);
      return next;
    });
  };

  const handleStickyToggleMenu = () => {
    setStickyMenuOpen((prev) => {
      const next = !prev;
      if (!next) setStickySubOpen(false);
      return next;
    });
  };

  return (
    <>
      <header className="site-header">
        <NavContent
          menuId="main-menu"
          pathname={pathname}
          menuOpen={menuOpen}
          subOpen={subOpen}
          subDismissed={primarySubDismissed}
          onToggleMenu={handlePrimaryToggleMenu}
          onCloseMenu={() => {
            setMenuOpen(false);
            setSubOpen(false);
          }}
          onSubItemClick={handlePrimarySubItemClick}
          onSubMouseLeave={() => setPrimarySubDismissed(false)}
          onSubLinkClick={handlePrimarySubClick}
          navRef={primaryNavRef}
          subRef={primarySubRef}
        />
      </header>

      <div className={`sticky-nav${stickyVisible ? " show" : ""}`} aria-hidden={!stickyVisible}>
        <NavContent
          menuId="sticky-menu"
          pathname={pathname}
          menuOpen={stickyMenuOpen}
          subOpen={stickySubOpen}
          subDismissed={stickySubDismissed}
          onToggleMenu={handleStickyToggleMenu}
          onCloseMenu={() => {
            setStickyMenuOpen(false);
            setStickySubOpen(false);
          }}
          onSubItemClick={handleStickySubItemClick}
          onSubMouseLeave={() => setStickySubDismissed(false)}
          onSubLinkClick={handleStickySubClick}
          subRef={stickySubRef}
        />
      </div>
    </>
  );
}
