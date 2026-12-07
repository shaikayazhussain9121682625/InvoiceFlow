import { ArrowUpRight, ChevronRight } from "lucide-react";

const questions = [
  ["What does InvoiceFlow do?", "InvoiceFlow gives your team one place to create invoices, track payments, send automatic reminders, and see how much cash is coming in."],
  ["Can I change plans later?", "Yes. You can move between plans as your invoicing volume grows or your team needs more features."],
  ["Which plans support recurring invoices?", "Pro and Enterprise include recurring billing. Use it to schedule invoices for clients you bill regularly."],
  ["Will the demo process real payments?", "The demo dashboard uses sample data. You can explore invoices and update their status without making a real transaction."],
  ["How do I book a demo?", "Fill out the demo form with your work email and a few details about your company. Our team will use that information to get in touch."],
];

export default function FAQ() {
  function keepOneOpen(event) {
    const item = event.currentTarget;
    if (!item.open || "name" in HTMLDetailsElement.prototype) return;
    item.parentElement.querySelectorAll("details[open]").forEach(detail => {
      if (detail !== item) detail.open = false;
    });
  }

  return (
    <section className="section faq-section" id="faq" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="section-intro">
          <h2 id="faq-title">Frequently<br /> asked questions</h2>
          <a href="#demo" className="text-link">Talk to our team <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <div className="faq-list">
          {questions.map(([question, answer], index) => (
            <details name="invoiceflow-faq" className="faq-item" key={question} open={index === 0} onToggle={keepOneOpen}>
              <summary><ChevronRight size={20} aria-hidden="true" />{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
