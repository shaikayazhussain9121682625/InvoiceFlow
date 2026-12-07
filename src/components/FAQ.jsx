import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const questions = [
  {q:"What is InvoiceFlow?",a:"InvoiceFlow is a business invoicing and payment management platform designed to help teams create invoices, track payments, automate reminders, and understand their cash flow."},
  {q:"Can I change my plan later?",a:"Yes. You can move between plans as your business needs change. Choose the plan that makes sense for your team today and adjust as you grow."},
  {q:"Does InvoiceFlow support recurring invoices?",a:"Yes. The Pro and Enterprise plans include recurring billing features to help you manage regular invoices and reduce repetitive work."},
  {q:"Is my financial information secure?",a:"InvoiceFlow is designed around secure workflows and controlled access. This demonstration website does not process real financial transactions."},
  {q:"How can I get a product demo?",a:"Use the Request a Demo form on this page. Share your business details and our team can follow up with you."}
];

export default function FAQ() {
  const [active,setActive] = useState(0);
  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-layout">
        <div className="faq-intro">
          <div className="eyebrow">GOT QUESTIONS?</div>
          <h2>Good questions.<br/><span>Clear answers.</span></h2>
          <p>Everything you might want to know before getting started with InvoiceFlow.</p>
          <a href="#demo" className="faq-contact">Still curious? Talk to our team ↗</a>
        </div>
        <div className="faq-list">
          {questions.map((item,index)=>(
            <div className={`faq-item ${active===index?"faq-open":""}`} key={item.q}>
              <button className="faq-question" aria-expanded={active===index} onClick={()=>setActive(active===index?-1:index)}>
                <span>{item.q}</span><span className="faq-toggle">{active===index?<Minus size={18}/>:<Plus size={18}/>}</span>
              </button>
              <div className="faq-answer" aria-hidden={active!==index}><div><p>{item.a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
