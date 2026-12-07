import { Layers3 } from "lucide-react";

export default function Brand({ onClick }) {
  return (
    <a href="#home" className="brand" onClick={onClick}>
      <span className="brand-mark"><Layers3 size={19} aria-hidden="true" /></span>
      <span>InvoiceFlow</span>
    </a>
  );
}
