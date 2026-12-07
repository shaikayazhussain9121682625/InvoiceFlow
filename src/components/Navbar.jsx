import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [["Features", "#features"], ["Pricing", "#pricing"], ["FAQ", "#faq"]];

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-inner">
        <a href="#home" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-mark">i</span>
          invoice<span>flow</span>
        </a>
        <nav className={open ? "nav-links active" : "nav-links"}>
          {links.map(([name, href]) => (
            <a key={name} href={href} onClick={() => setOpen(false)}>{name}</a>
          ))}
          <a href="/dashboard" className="mobile-cta" onClick={() => setOpen(false)}>Open dashboard <ArrowUpRight size={16}/></a>
        </nav>
        <a href="/dashboard" className="nav-cta">Open dashboard <ArrowUpRight size={16}/></a>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
          {open ? <X/> : <Menu/>}
        </button>
      </div>
    </header>
  );
}
