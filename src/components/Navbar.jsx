import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Brand from "./Brand";

const links = [
  ["Features", "#features"],
  ["Pricing", "#pricing"],
  ["FAQ", "#faq"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function handleEscape(event) {
    if (open && event.key === "Escape") {
      setOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header className="site-header" data-scrolled={scrolled} onKeyDown={handleEscape}>
      <div className="container header-inner">
        <Brand onClick={() => setOpen(false)} />
        <button
          ref={menuButton}
          className="menu-trigger"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
        </button>
        <nav id="site-navigation" className="site-navigation" aria-label="Main" data-open={open}>
          {links.map(([name, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{name}</a>
          ))}
          <a className="button button-primary nav-mobile-action" href="#demo" onClick={() => setOpen(false)}>
            Request a demo <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </nav>
        <a className="button button-outline nav-action" href="#demo">
          Request a demo <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
