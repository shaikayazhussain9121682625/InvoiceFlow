import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Starter",
    description: "The essentials to get your business moving.",
    monthly: 499,
    features: ["Up to 25 invoices / month", "Online payment links", "Basic financial reports", "Email support"],
    popular: false
  },
  {
    name: "Pro",
    description: "Powerful tools for growing teams.",
    monthly: 1299,
    features: ["Unlimited invoices", "Automated payment reminders", "Advanced analytics", "Recurring billing", "Priority support", "Team collaboration"],
    popular: true
  },
  {
    name: "Enterprise",
    description: "Flexible control for complex operations.",
    monthly: 2499,
    features: ["Everything in Pro", "Custom workflows", "Dedicated account manager", "Advanced team permissions", "Priority onboarding", "Custom integrations"],
    popular: false
  }
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="section pricing-section" id="pricing">
      <div className="container">
        <div className="section-heading">
          <div className="eyebrow centered">SIMPLE, TRANSPARENT PRICING</div>
          <h2>A plan for every<br /><span>stage of growth.</span></h2>
          <p>Start simple. Scale confidently. No hidden fees or surprises.</p>

          <div className="billing-switch">
            <button type="button" className={!yearly ? "selected" : ""} aria-pressed={!yearly} onClick={() => setYearly(false)}>
              Monthly
            </button>
            <button type="button" className={yearly ? "selected" : ""} aria-pressed={yearly} onClick={() => setYearly(true)}>
              Yearly <span>Save 20%</span>
            </button>
          </div>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => {
            const price = yearly ? (plan.monthly * 0.8).toFixed(2) : plan.monthly;

            return (
              <article className={`price-card ${plan.popular ? "popular" : ""}`} key={plan.name}>
                {plan.popular && <div className="popular-label">MOST POPULAR</div>}
                <div className="plan-name">{plan.name}</div>
                <p className="plan-description">{plan.description}</p>

                <div className="price">
                  <span>₹</span>{price}<small>/ month</small>
                </div>

                <p className="billing-note">
                  {yearly ? "Billed annually — save 20%" : "Billed monthly"}
                </p>

                <a href="#demo" className={plan.popular ? "btn btn-primary price-button" : "btn btn-outline price-button"}>
                  Choose {plan.name} <ArrowRight size={16} />
                </a>

                <div className="plan-divider"></div>
                <p className="includes">WHAT'S INCLUDED</p>
                <ul>
                  {plan.features.map((item) => (
                    <li key={item}><Check size={16} />{item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <p className="pricing-footnote">
          All prices shown in INR. Plans are illustrative for this product demonstration.
        </p>
      </div>
    </section>
  );
}
