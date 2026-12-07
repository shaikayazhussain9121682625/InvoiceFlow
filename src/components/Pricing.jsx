import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    description: "For freelancers and small businesses.",
    monthly: 499,
    features: ["Up to 25 invoices per month", "Online payment links", "Basic financial reports", "Email support"],
  },
  {
    name: "Pro",
    description: "For teams with a growing client list.",
    monthly: 1299,
    features: ["Unlimited invoices", "Automated payment reminders", "Advanced analytics", "Recurring billing", "Team collaboration", "Priority support"],
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For businesses with complex billing.",
    monthly: 2499,
    features: ["Everything in Pro", "Custom workflows", "Dedicated account manager", "Advanced team permissions", "Priority onboarding", "Custom integrations"],
  },
];

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  trailingZeroDisplay: "stripIfInteger",
});

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="section pricing-section" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <div className="section-intro pricing-intro">
          <div>
            <h2 id="pricing-title">Find your plan.</h2>
            <p>Choose the tools your team needs today.</p>
          </div>
          <fieldset className="billing-toggle" data-yearly={yearly}>
            <legend className="visually-hidden">Billing period</legend>
            <label>
              <input className="visually-hidden" type="radio" name="billing" checked={!yearly} onChange={() => setYearly(false)} />
              <span>Monthly</span>
            </label>
            <label>
              <input className="visually-hidden" type="radio" name="billing" checked={yearly} onChange={() => setYearly(true)} />
              <span>Yearly <small>−20%</small></span>
            </label>
          </fieldset>
        </div>

        <div className="pricing-grid">
          {plans.map(({ name, description, monthly, popular, features }) => (
            <article className={popular ? "plan-card plan-popular" : "plan-card"} key={name}>
              <div className="plan-heading">
                <h3>{name}</h3>
                {popular && <span className="popular-badge">Most popular</span>}
              </div>
              <p className="plan-description">{description}</p>
              <p className="plan-price">
                <strong>{rupees.format(yearly ? monthly * 0.8 : monthly)}</strong>
                <span> / month</span>
              </p>
              <p className="billing-note">
                {yearly ? `${rupees.format(monthly * 9.6)} billed yearly` : "Billed monthly"}
              </p>
              <a href="#demo" className={popular ? "button button-accent" : "button button-outline"}>
                Discuss {name} <ArrowRight size={17} aria-hidden="true" />
              </a>
              <ul>
                {features.map(feature => (
                  <li key={feature}><Check size={17} aria-hidden="true" />{feature}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="pricing-footnote">Illustrative plans. All prices are in INR.</p>
      </div>
    </section>
  );
}
