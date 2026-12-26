"use client";
import { useRef, useState } from "react";
import { LuMenu, LuX, LuArrowUpRight } from "react-icons/lu";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a
          className="logo"
          aria-label="AJ. Arpita Jaiswal, home"
          href="#home"
          onClick={() => setOpen(false)}
        >
          AJ<span>.</span>
        </a>
        <button
          className="menu"
          type="button"
          ref={toggle}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="links"
          onClick={() => setOpen(!open)}
        >
          {open ? <LuX /> : <LuMenu />}
        </button>
        <nav id="links" aria-label="Main" className={open ? "open" : ""}>
          {["Projects", "Apps", "Skills", "Experience", "Writing", "FAQ"].map(
            (label) => (
              <a
                key={label}
                href={"#" + label.toLowerCase()}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ),
          )}
        </nav>
        <a className="btn small" href="#contact" onClick={() => setOpen(false)}>
          Get in touch <LuArrowUpRight />
        </a>
      </div>
    </header>
  );
}
