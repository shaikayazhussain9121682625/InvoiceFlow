import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function DemoForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    teamSize: ""
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
    setMessage("");
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Please enter your name.";

    if (!form.email.trim()) {
      newErrors.email = "Please enter your work email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!form.company.trim()) {
      newErrors.company = "Please enter your company name.";
    }

    if (!form.teamSize) {
      newErrors.teamSize = "Please select your team size.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!validate()) return;

    setLoading(true);

    try {
      await emailjs.send(
        "service_arnhuhc",
        "template_ykblo4i",
        {
          name: form.name,
          email: form.email,
          company: form.company,
          team_size: form.teamSize
        },
        "woSPwtFssYdxvXb9t"
      );

      setMessage("Demo request sent successfully!");
      setForm({ name: "", email: "", company: "", teamSize: "" });
      setErrors({});
    } catch (error) {
      console.error("EmailJS error:", error);
      setMessage(error?.text || "Unable to send your request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="demo-section" id="demo">
      <div className="demo-container">
        <div className="demo-copy">
          <span className="eyebrow">LET'S TALK</span>
          <h2>Ready to simplify your finances?</h2>
          <p>Request a personal demo and see how InvoiceFlow can help your business.</p>
        </div>

        <form className="demo-form" onSubmit={handleSubmit} noValidate>
          <label>
            Full Name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              aria-invalid={!!errors.name}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </label>

          <label>
            Work Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@company.com"
              aria-invalid={!!errors.email}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </label>

          <label>
            Company
            <input
              name="company"
              value={form.company}
              onChange={handleChange}
              placeholder="Company name"
              aria-invalid={!!errors.company}
            />
            {errors.company && <span className="field-error">{errors.company}</span>}
          </label>

          <label>
            Team Size
            <select
              name="teamSize"
              value={form.teamSize}
              onChange={handleChange}
              aria-invalid={!!errors.teamSize}
            >
              <option value="">Select team size</option>
              <option value="1-10">1–10</option>
              <option value="11-50">11–50</option>
              <option value="51-200">51–200</option>
              <option value="201+">201+</option>
            </select>
            {errors.teamSize && <span className="field-error">{errors.teamSize}</span>}
          </label>

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Request Demo"}
          </button>

          {message && <p role="status">{message}</p>}
        </form>
      </div>
    </section>
  );
}
