"use client";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
const links = ["Home", "About", "Work", "Experience", "Skills"];
export function Navbar() {
  const [open, toggle] = useState(false),
    [active, set] = useState("Home");
  const path = usePathname();
  useEffect(() => {
    const update = () =>
      set(
        path !== "/"
          ? "Work"
          : links
              .filter(
                (l) =>
                  (document
                    .getElementById(l.toLowerCase())
                    ?.getBoundingClientRect().top ?? Infinity) <
                  innerHeight * 0.35,
              )
              .pop() || "Home",
      );
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, [path]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) toggle(false);
        }}
      >
        <a className="logo" href="/#home" aria-label="Garvit Arora home">
          GA<span>.</span>
        </a>
        <nav className={open ? "expanded" : ""}>
          {links.map((l) => (
            <a
              aria-current={active === l ? "location" : undefined}
              key={l}
              href={"/#" + l.toLowerCase()}
            >
              {l}
            </a>
          ))}
        </nav>
        <a href="/#contact" className="pill">
          Let’s talk <ArrowUpRight size={18} />
        </a>
        <button
          className="mobile"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
