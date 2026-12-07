import { Bell, ChartNoAxesCombined, Check, FileText, Send } from "lucide-react";

function InvoicePreview() {
  return (
    <div className="feature-visual feature-invoice" aria-hidden="true">
      <div className="feature-doc">
        <span className="feature-doc-icon"><FileText size={17} /></span>
        <div><b>Invoice #2048</b><small>Studio North</small></div>
        <strong>₹12,500</strong>
      </div>
      <div className="feature-doc-detail"><span /><span /></div>
      <div className="feature-sent"><Send size={12} /> Invoice sent</div>
    </div>
  );
}

function ReminderPreview() {
  return (
    <div className="feature-visual feature-reminder" aria-hidden="true">
      <div className="reminder-line">
        <span><Bell size={16} /></span>
        <div><b>Payment reminder</b><small>Due tomorrow</small></div>
        <Check size={16} className="reminder-check" />
      </div>
    </div>
  );
}

function RevenuePreview() {
  return (
    <div className="feature-visual feature-revenue" aria-hidden="true">
      <div className="revenue-copy"><ChartNoAxesCombined size={15} /><span>Collected</span><b>₹84,254</b></div>
      <div className="revenue-bars">
        {[33, 48, 43, 68, 59, 92].map(value => <i key={value} style={{ "--value": value + "%" }} />)}
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section className="section features-section" id="features" aria-labelledby="features-title">
      <div className="container">
        <div className="section-intro feature-intro">
          <h2 id="features-title">From invoice<br /> to <em>paid.</em></h2>
          <p>Give your team one place to send invoices, follow up on payments, and keep tabs on cash flow.</p>
        </div>
        <div className="feature-grid" data-reveal>
          <article className="feature-card">
            <InvoicePreview />
            <div className="feature-copy">
              <h3>Professional invoices</h3>
              <p>Create, send, and track branded invoices right from your workspace.</p>
            </div>
          </article>
          <article className="feature-card">
            <ReminderPreview />
            <div className="feature-copy">
              <h3>Automatic reminders</h3>
              <p>Schedule payment follow-ups and recurring invoices so deadlines stay visible.</p>
            </div>
          </article>
          <article className="feature-card">
            <RevenuePreview />
            <div className="feature-copy">
              <h3>Clear cash flow</h3>
              <p>See what’s paid, what’s overdue, and how much cash you can expect next.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
