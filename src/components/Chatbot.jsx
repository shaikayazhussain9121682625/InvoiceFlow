import { useState } from "react";
import { MessageCircleMore, X, Send } from "lucide-react";

const getReply = (question) => {
  const q = question.toLowerCase();

  if (q.includes("price") || q.includes("cost") || q.includes("plan"))
    return "InvoiceFlow offers Starter, Pro and Enterprise plans. Visit our Pricing section to compare them.";
  if (q.includes("feature") || q.includes("invoice") || q.includes("payment"))
    return "You can create invoices, track payments, automate reminders and view financial reports.";
  if (q.includes("demo") || q.includes("contact"))
    return "You can request a personal demo using our Request Demo form.";
  if (q.includes("secure") || q.includes("security") || q.includes("data"))
    return "InvoiceFlow is designed with secure workflows and controlled access.";
  if (q.includes("hello") || q.includes("hi") || q.includes("hey"))
    return "Hello! Welcome to InvoiceFlow. How can I help you?";
  return "I can help with pricing, features, payments, security and product demos. What would you like to know?";
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(true);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! Welcome to InvoiceFlow. I'm your virtual assistant. How can I help you?" }
  ]);

  const sendMessage = (text = input) => {
    const question = text.trim();
    if (!question) return;
    setMessages(prev => [
      ...prev,
      { from: "user", text: question },
      { from: "bot", text: getReply(question) }
    ]);
    setInput("");
  };

  return (
    <div className="support-chat">
      {open && (
        <div className="support-window">
          <div className="support-header">
            <div className="support-avatar">IF</div>
            <div className="support-heading">
              <strong>InvoiceFlow Support</strong>
              <span>● Online assistant</span>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat"><X size={20}/></button>
          </div>

          <div className="support-messages">
            {messages.map((message, index) => (
              <div className={`support-message ${message.from}`} key={index}>
                {message.text}
              </div>
            ))}
            <div className="support-quick">
              <p>QUICK QUESTIONS</p>
              <button onClick={() => sendMessage("What are your pricing plans?")}>Pricing plans</button>
              <button onClick={() => sendMessage("What features do you offer?")}>Features</button>
              <button onClick={() => sendMessage("Is my data secure?")}>Security</button>
              <button onClick={() => sendMessage("How can I request a demo?")}>Request a demo</button>
            </div>
          </div>

          <form className="support-input" onSubmit={e => {
            e.preventDefault();
            sendMessage();
          }}>
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask us anything..." aria-label="Type your question"/>
            <button type="submit" aria-label="Send message"><Send size={18}/></button>
          </form>
        </div>
      )}

      {!open && showGreeting && (
        <div className="support-greeting">
          <span className="support-online-dot"></span>
          <div><strong>We're online!</strong><br/>Hi! How can I help you?</div>
          <button className="support-greeting-close" onClick={() => setShowGreeting(false)}>×</button>
        </div>
      )}

      <button
        className={`support-toggle ${!showGreeting ? "support-toggle-online" : ""}`}
        onClick={() => {
          setOpen(!open);
          setShowGreeting(false);
        }}
        aria-label={open ? "Close support chat" : "Open support chat"}
      >
        {open ? <X size={25}/> : <MessageCircleMore size={30} strokeWidth={2.2}/>} 
      </button>
    </div>
  );
}





