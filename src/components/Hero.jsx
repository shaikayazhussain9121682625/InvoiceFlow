import {
  ArrowRight, ArrowUpRight, CalendarDays, ChartNoAxesCombined, Check, FileText,
  LayoutGrid, Layers3, Users,
} from "lucide-react";

const months = [
  { label: "Jan", amount: 31, previous: 22 },
  { label: "Feb", amount: 49, previous: 31 },
  { label: "Mar", amount: 44, previous: 32 },
  { label: "Apr", amount: 70, previous: 42 },
  { label: "May", amount: 63, previous: 54 },
  { label: "Jun", amount: 92, previous: 65 },
];

const workspaceLinks = [
  [LayoutGrid, "Overview"],
  [FileText, "Invoices"],
  [Users, "Customers"],
  [ChartNoAxesCombined, "Reports"],
];

function ProductPreview() {
  return (
    <figure className="product-stage">
      <figcaption className="visually-hidden">
        Sample InvoiceFlow workspace displaying revenue collected by month and a paid invoice.
      </figcaption>
      <div className="product-window" aria-hidden="true">
        <div className="product-toolbar">
          <span><Layers3 size={15} /> InvoiceFlow</span>
          <span>Sample workspace</span>
        </div>
        <div className="product-body">
          <div className="product-sidebar">
            {workspaceLinks.map(([Icon, label]) => (
              <div key={label}><Icon size={13} /> {label}</div>
            ))}
          </div>
          <div className="product-main">
            <div className="product-heading">
              <b>Overview</b>
              <span><CalendarDays size={11} /> Jan–Jun</span>
            </div>
            <div className="product-chart">
              <div className="product-chart-title">
                <span>Revenue collected</span>
                <strong>₹84,254<span>.00</span></strong>
              </div>
              <div className="product-plot">
                <div className="product-axis">
                  <span>₹30k</span><span>₹20k</span><span>₹10k</span><span>₹0</span>
                </div>
                <div className="product-bars">
                  {months.map(({ label, amount, previous }) => (
                    <div className="product-month" key={label}>
                      <i style={{ "--value": previous + "%" }} />
                      <i style={{ "--value": amount + "%" }} />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="product-latest"><span>Recent invoices</span><span>View all <ArrowUpRight size={11} /></span></div>
            <div className="product-row">
              <FileText size={14} /><span>INV-2048</span><span>Studio North</span><b>₹12,500</b>
            </div>
          </div>
        </div>
      </div>
      <div className="payment-confirmation" aria-hidden="true">
        <div className="payment-icon"><Check size={19} /></div>
        <div><strong>Payment received</strong><span>INV-2048 · Studio North</span></div>
        <b>+₹12,500</b>
      </div>
    </figure>
  );
}

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title">Invoice faster.<br /><span>Get paid sooner.</span></h1>
          <p>Send professional invoices, automate payment reminders, and see what’s been paid from one workspace.</p>
          <div className="hero-actions">
            <a href="#demo" className="button button-primary">Request a demo <ArrowRight size={18} aria-hidden="true" /></a>
            <a href="/dashboard" className="text-link">
              Explore the dashboard <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <ProductPreview />
      </div>
    </section>
  );
}
