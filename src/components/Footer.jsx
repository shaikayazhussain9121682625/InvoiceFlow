import { ArrowUp, ArrowUpRight } from "lucide-react";
import Brand from "./Brand";
import Chatbot from "./Chatbot";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p>Invoicing and payment tracking<br />for growing teams.</p>
          </div>
          <nav className="footer-links" aria-label="Footer">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            <a href="/dashboard">Dashboard <ArrowUpRight size={14} aria-hidden="true" /></a>
          </nav>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} InvoiceFlow</small>
          <a href="#home">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
          <Chatbot />
        </div>
      </div>
    </footer>
  );
}
