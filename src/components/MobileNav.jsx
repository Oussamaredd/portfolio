import { useEffect, useRef, useState } from "react";

export default function MobileNav({ activeSection, navItems, onNavigate, ui }) {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const dismissOutside = (event) => {
      if (!navRef.current.contains(event.target)) setOpen(false);
    };
    const dismissOnEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current.focus();
      }
    };

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [open]);

  return (
    <nav className="mobile-index" ref={navRef} aria-label={ui.nav}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-sections"
        onClick={() => setOpen(!open)}
      >
        <span className="menu-glyph" aria-hidden="true" />
        {open ? ui.close : ui.menu}
      </button>
      <ul id="mobile-sections" hidden={!open}>
        {navItems.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              aria-current={activeSection === item.href ? "location" : undefined}
              onClick={(event) => {
                onNavigate(event, item.href);
                setOpen(false);
              }}
            >
              <span className="index-line" aria-hidden="true" />
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
