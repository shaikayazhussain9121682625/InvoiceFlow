import { useEffect, useRef, useState } from "react";
import { MessageCircleMore, Send, X } from "lucide-react";

const quickQuestions = [
  ["Pricing plans", "What are your pricing plans?"],
  ["Features", "What features do you offer?"],
  ["Security", "Is my data secure?"],
  ["Request a demo", "How can I request a demo?"],
];

function getReply(question) {
  const text = question.toLowerCase();

  if (/price|pricing|cost|plan/.test(text)) return "InvoiceFlow offers Starter, Pro and Enterprise plans. Visit the Pricing section to compare them.";
  if (/feature|invoice|payment/.test(text)) return "You can create invoices, track payments, automate reminders and view financial reports.";
  if (/demo|contact/.test(text)) return "Use the Request a demo form to tell us about your team.";
  if (/secure|security|data/.test(text)) return "The demo dashboard uses sample data. It does not process real payments.";
  return "I can help with pricing, features, payments, security and product demos.";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! What would you like to know about InvoiceFlow?" },
  ]);
  const launcher = useRef(null);
  const closeButton = useRef(null);
  const conversation = useRef(null);

  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  useEffect(() => {
    const thread = conversation.current;
    if (thread) thread.scrollTop = thread.scrollHeight;
  }, [messages, open]);

  function sendMessage(text) {
    const question = text.trim();
    if (!question) return;
    setMessages(previous => [
      ...previous,
      { from: "user", text: question },
      { from: "bot", text: getReply(question) },
    ]);
    setInput("");
  }

  function closeChat() {
    setOpen(false);
    launcher.current?.focus();
  }

  return (
    <div className="support-chat" onKeyDown={event => {
      if (open && event.key === "Escape") closeChat();
    }}>
      {open && (
        <section className="support-window" id="support-window" aria-labelledby="support-title">
          <div className="support-header">
            <strong id="support-title">InvoiceFlow assistant</strong>
            <button ref={closeButton} type="button" onClick={closeChat} aria-label="Close chat">
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="support-messages" ref={conversation} role="log" aria-label="Chat messages" tabIndex={0}>
            {messages.map(({ from, text }, index) => <p className={`support-message ${from}`} key={index}>{text}</p>)}
          </div>
          <div className="support-quick">
            {quickQuestions.map(([label, question]) => (
              <button key={label} type="button" onClick={() => sendMessage(question)}>{label}</button>
            ))}
          </div>
          <form className="support-input" aria-label="Send a chat message" onSubmit={event => {
            event.preventDefault();
            sendMessage(input);
          }}>
            <input value={input} onChange={event => setInput(event.target.value)} placeholder="Ask a question" aria-label="Your question" />
            <button type="submit" aria-label="Send message"><Send size={18} aria-hidden="true" /></button>
          </form>
        </section>
      )}
      <button
        ref={launcher}
        type="button"
        className="support-toggle"
        onClick={() => open ? closeChat() : setOpen(true)}
        aria-label={open ? "Close support chat" : "Open support chat"}
        aria-expanded={open}
        aria-controls={open ? "support-window" : undefined}
      >
        {open ? <X size={22} aria-hidden="true" /> : <MessageCircleMore size={22} aria-hidden="true" />}
      </button>
    </div>
  );
}
