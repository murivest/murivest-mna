"use client";

/** Editorial masthead + navy mobile menu overlay. Adds a skip link, a focus
 *  trap inside the open menu, focus return to the toggle on close, and
 *  aria-current on nested routes. Body scroll locks while open; Escape
 *  closes; a route change closes. */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { CTA, MENU_LINKS, NAV, LEGAL_NAME } from "../lib/site";

const FOCUSABLE = "a[href], button:not([disabled])";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const isActive = (path: string) =>
    path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);

  const closeMenu = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
        return;
      }
      if (e.key !== "Tab") return;
      const nodes = overlayRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (!nodes || nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
    };
  }, [open, closeMenu]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-utility">
          <div className="container header-utility-inner">
            <p className="header-utility-line">
              Independent M&amp;A counsel for boards <span aria-hidden="true">·</span> NDA-first
            </p>
            <nav className="header-utility-nav" aria-label="Utility">
              <Link href="/market-intelligence">Deal &amp; IPO intelligence</Link>
              <Link href="/confidentiality">Confidentiality</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>
        </div>
        <div className="container header-inner">
          <Link className="wordmark" href="/" aria-label={`${LEGAL_NAME} — home`}>
            <span className="wordmark-mark" aria-hidden="true">M</span>
            <span className="wordmark-text">
              <span className="wordmark-main">Murivest</span>
              <span className="wordmark-sub">M&amp;A Co. Ltd</span>
            </span>
          </Link>
          <nav className="site-nav" aria-label="Primary">
            <ul>
              {NAV.map(([label, path]) => (
                <li key={path}>
                  <Link href={path} aria-current={isActive(path) ? "page" : undefined}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            className={`header-cta${pathname === CTA.href ? " header-cta--active" : ""}`}
            href={CTA.href}
          >
            {CTA.label}
          </Link>
          <button
            ref={toggleRef}
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <span className="menu-toggle-label">Menu</span>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M3 6h18M3 12h18M3 18h18" fill="none" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
        </div>
      </header>

      <div
        ref={overlayRef}
        className="menu-overlay"
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
      >
        <div className="menu-overlay-inner">
          <div className="menu-overlay-top">
            <p className="menu-overlay-brand">{LEGAL_NAME}</p>
            <button
              ref={closeRef}
              className="menu-close"
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
          </div>
          <nav className="menu-nav" aria-label="Mobile">
            <ul>
              {MENU_LINKS.map(([label, path], i) => (
                <li key={path}>
                  <Link href={path} aria-current={isActive(path) ? "page" : undefined}>
                    <span className="menu-num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="menu-overlay-note">
            Every conversation begins in confidence. NDA first. No documents required.
          </p>
        </div>
      </div>
    </>
  );
}
