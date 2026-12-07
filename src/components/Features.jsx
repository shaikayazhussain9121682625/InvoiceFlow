import { FileText, RefreshCw, ChartNoAxesCombined, ShieldCheck, Users, Zap, ArrowUpRight } from "lucide-react";

const features = [
  {icon:FileText,number:"01",title:"Invoicing made effortless",text:"Create polished, professional invoices in seconds. Customize, send, and track every invoice from one workspace.",tone:"lavender"},
  {icon:RefreshCw,number:"02",title:"Payments on autopilot",text:"Automate reminders and recurring billing so your team spends less time following up and more time moving forward.",tone:"mint"},
  {icon:ChartNoAxesCombined,number:"03",title:"Insights that make sense",text:"Get a real-time view of revenue, outstanding payments, and business performance with clear reporting.",tone:"peach"},
  {icon:ShieldCheck,number:"04",title:"Security you can trust",text:"Keep your financial information protected with secure workflows and controlled access for your team.",tone:"blue"},
  {icon:Users,number:"05",title:"One connected team",text:"Bring finance, operations, and leadership together with shared visibility and simple collaboration.",tone:"pink"},
  {icon:Zap,number:"06",title:"Less admin, more impact",text:"Reduce repetitive tasks with smart workflows that help your business operate smoothly at every stage.",tone:"yellow"}
];

export default function Features() {
  return (
    <section className="section features-section" id="features">
      <div className="container">
        <div className="section-heading">
          <div className="eyebrow centered">BUILT FOR BETTER BUSINESS</div>
          <h2>Everything you need.<br/><span>Nothing you don't.</span></h2>
          <p>All the tools to manage your invoicing and payments, thoughtfully brought together.</p>
        </div>
        <div className="feature-grid">
          {features.map(({icon:Icon,number,title,text,tone})=>(
            <article className="feature-card" key={number}>
              <div className={`feature-icon ${tone}`}><Icon size={22}/></div>
              <span className="feature-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <a href="#demo" aria-label={`Learn about ${title}`}><ArrowUpRight size={18}/></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
