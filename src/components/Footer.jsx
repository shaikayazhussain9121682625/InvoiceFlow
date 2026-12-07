import { ArrowUpRight, ArrowRight, ShieldAlert } from "lucide-react";

export default function Footer() {
  return (
    <>
      <div className="security-ticker" aria-label="Security announcement">
        <div className="security-ticker-track">
          <span><ShieldAlert size={16}/> SECURITY ALERT: Never share your OTP, password or UPI PIN. Always verify payment requests.</span>
          <span><ShieldAlert size={16}/> SECURITY ALERT: Never share your OTP, password or UPI PIN. Always verify payment requests.</span>
        </div>
      </div>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <a href="#home" className="logo footer-logo">
                <span className="logo-mark">i</span>
                <span className="footer-word">invoice<span>flow</span></span>
              </a>
              <p>Make finance feel simple.<br/>Make room for what matters.</p>
            </div>

            <div className="footer-column">
              <h4>Product</h4>
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <a href="#demo">Request a demo</a>
            </div>

            <div className="footer-column">
              <h4>Explore</h4>
              <a href="#faq">FAQs</a>
              <a href="#home">About InvoiceFlow</a>
              <a href="#features">Platform</a>
            </div>

            <div className="footer-cta">
              <h4>Ready to move forward?</h4>
              <p>Make your financial workflow work smarter.</p>
              <a href="#demo">Let's talk <ArrowUpRight size={16}/></a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} InvoiceFlow. All rights reserved.</span>
            <span>Designed for better business.</span>
            <a href="#home">Back to top <ArrowRight size={14}/></a>
          </div>
        </div>
      </footer>
    </>
  );
}