import { useState } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import emailjs from "@emailjs/browser";

const initialForm = { name: "", email: "", company: "", teamSize: "" };
const fields = [
  { name: "name", label: "Full name", placeholder: "Your full name", autoComplete: "name", empty: "Enter your name." },
  { name: "email", label: "Work email", placeholder: "you@company.com", autoComplete: "email", empty: "Enter your work email.", type: "email" },
  { name: "company", label: "Company", placeholder: "Your company name", autoComplete: "organization", empty: "Enter your company name." },
  { name: "teamSize", label: "Team size", empty: "Select your team size.", options: [["1-10", "1–10"], ["11-50", "11–50"], ["51-200", "51–200"], ["201+", "201+"]] },
];

export default function DemoForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: "" }));
    setStatus(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;

    setStatus(null);
    const controls = event.currentTarget.elements;
    const newErrors = {};
    for (const { name, empty } of fields) {
      if (!form[name].trim()) newErrors[name] = empty;
      else if (name === "email" && (controls[name].validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))) {
        newErrors.email = "Enter a valid email address, such as you@company.com.";
      }
    }

    setErrors(newErrors);
    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) {
      requestAnimationFrame(() => controls[firstInvalid].focus());
      return;
    }

    setLoading(true);
    try {
      await emailjs.send(
        "service_arnhuhc",
        "template_ykblo4i",
        {
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          team_size: form.teamSize
        },
        "woSPwtFssYdxvXb9t"
      );
      setForm(initialForm);
      setStatus({ type: "success", message: "Thanks! We received your demo request." });
    } catch {
      setStatus({ type: "error", message: "We couldn’t send your request. Please try again." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section demo-section" id="demo" aria-labelledby="demo-title">
      <div className="container demo-panel">
        <div className="demo-copy">
          <h2 id="demo-title">See InvoiceFlow<br /> in action.</h2>
          <p>Tell us a little about your team. We’ll walk you through the features that fit your invoicing workflow.</p>
          <ul>
            <li><Check size={18} aria-hidden="true" /> A walkthrough of invoices and payments</li>
            <li><Check size={18} aria-hidden="true" /> Time for your team’s questions</li>
          </ul>
        </div>

        <form className="demo-form" aria-labelledby="demo-form-title" method="post" onSubmit={handleSubmit} noValidate>
          <h3 id="demo-form-title">Request a demo</h3>
          <p>All fields are required.</p>
          <div className="demo-fields">
            {fields.map(({ name, label, placeholder, autoComplete, type, options }) => {
              const id = "demo-" + name;
              const inputProps = {
                id,
                name,
                value: form[name],
                onChange: handleChange,
                required: true,
                "aria-invalid": errors[name] ? true : undefined,
                "aria-describedby": errors[name] ? id + "-error" : undefined,
              };
              return (
                <div className="demo-field" key={name}>
                  <label htmlFor={id}>{label}</label>
                  {options ? (
                    <div className="demo-select">
                      <select {...inputProps}>
                        <option value="" disabled>Select a team size</option>
                        {options.map(([value, text]) => <option key={value} value={value}>{text} people</option>)}
                      </select>
                      <ChevronDown size={17} aria-hidden="true" />
                    </div>
                  ) : <input {...inputProps} type={type ?? "text"} placeholder={placeholder} autoComplete={autoComplete} />}
                  {errors[name] && <p className="field-error" id={id + "-error"}>{errors[name]}</p>}
                </div>
              );
            })}
          </div>
          <button type="submit" className="button button-primary" disabled={loading}>
            {loading ? "Sending…" : "Request a demo"} <ArrowRight size={18} aria-hidden="true" />
          </button>
          <div className="form-status" data-status={status?.type} role="status">{status?.message}</div>
        </form>
      </div>
    </section>
  );
}
