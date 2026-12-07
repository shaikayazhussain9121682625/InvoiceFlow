import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import DemoForm from "./components/DemoForm";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import Dashboard from "./components/Dashboard";

function LandingPage() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const elements = document.querySelectorAll(
      ".hero-copy, .visual-area, .hero-bottom, .section-heading, .feature-card, .price-card, .faq-intro, .faq-item, .demo-copy, .demo-form"
    );

    elements.forEach(element => element.classList.add("reveal"));

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return <>
    <Navbar />
    <main>
      <Hero />
      <Features />
      <Pricing />
      <FAQ />
      <DemoForm />
    </main>
    <Footer />
    <Chatbot />
  </>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<><a href="/" className="back-home-link">← Back to Home</a><Dashboard /></>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
