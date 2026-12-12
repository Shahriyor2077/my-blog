import { useState, useEffect, useRef } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { socialLinks } from "../data/personalData";

const links = [
  { id: "portfolio", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
];
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const dialog = useRef(null);
  const trigger = useRef(null);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      let current = "";
      for (const link of links) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= 180) current = link.id;
      }
      setActive(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    const media = window.matchMedia("(min-width: 900px)");
    const closeOnDesktop = () => {
      if (media.matches) dialog.current?.close();
    };
    media.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      media.removeEventListener("change", closeOnDesktop);
      document.body.style.overflow = "";
    };
  }, []);
  const openMenu = () => {
    dialog.current.showModal();
    trigger.current?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };
  const onClose = () => {
    document.body.style.overflow = "";
    trigger.current?.setAttribute("aria-expanded", "false");
  };
  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <nav className="shell nav-layout" aria-label="Main navigation">
          <a
            href="#home"
            className="wordmark"
            aria-label="Shahriyor Zaripov, home"
          >
            <span className="monogram">
              sz<span>.</span>
            </span>
            <span>
              Shahriyor Zaripov
              <span className="wordmark-sub">AI & FULL-STACK ENGINEER</span>
            </span>
          </a>
          <div className="desktop-nav">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={active === link.id ? "location" : undefined}
                className={active === link.id ? "active" : ""}
              >
                {link.label}
              </a>
            ))}
          </div>
          <a href="#contact" className="nav-contact">
            Let’s talk <ArrowUpRight size={15} />
          </a>
          <button
            ref={trigger}
            className="menu-toggle"
            onClick={openMenu}
            aria-label="Open navigation"
            aria-haspopup="dialog"
            aria-controls="mobile-menu"
            aria-expanded="false"
          >
            <Menu size={22} />
          </button>
        </nav>
      </header>
      <dialog
        ref={dialog}
        id="mobile-menu"
        className="mobile-menu"
        onClose={onClose}
        aria-label="Navigation"
      >
        <div className="mobile-menu-top">
          <span className="monogram">sz.</span>
          <button
            onClick={() => dialog.current.close()}
            aria-label="Close navigation"
          >
            <X />
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {[...links, { id: "contact", label: "Contact" }].map((link, i) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => dialog.current.close()}
            >
              <span>0{i + 1}</span>
              {link.label}
              <ArrowUpRight size={22} />
            </a>
          ))}
        </nav>
        <div className="hero-socials">
          {socialLinks.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {s.name}
              <ArrowUpRight size={12} />
            </a>
          ))}
        </div>
      </dialog>
    </>
  );
}
