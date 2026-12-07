import { ArrowRight, ArrowUpRight, CheckCircle2, TrendingUp, Wallet, Clock3 } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-orb orb-one"></div>
      <div className="hero-orb orb-two"></div>
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot"></span> AI-POWERED FINANCE WORKSPACE</div>
          <h1>Finance,<br/><span>on autopilot.</span></h1>
          <p className="hero-description">
            Meet a smarter way to run your finances. Create beautiful invoices,
            automate follow-ups, and see your cash flow clearly — all in one place.
          </p>
          <div className="hero-buttons">
            <a href="#demo" className="btn btn-primary">Request a demo <ArrowRight size={18}/></a>
            <a href="#features" className="btn btn-text">Explore platform <ArrowUpRight size={17}/></a>
          </div>
          <div className="hero-proof">
            <div className="avatar-group"><span>J</span><span>M</span><span>A</span><span>R</span></div>
            <div><div className="stars">★★★★★</div><p>Built for teams that move business forward</p></div>
          </div>
        </div>

        <div className="visual-area">
          <div className="dashboard">
            <div className="dash-top">
              <div><span className="muted-label">Total revenue</span><h2>₹84,254<span>.00</span></h2><div className="growth"><TrendingUp size={14}/> 12.8% <span>vs. last month</span></div></div>
              <button className="period">Last 30 days⌄</button>
            </div>
            <div className="chart-area">
              <div className="chart-lines"><i></i><i></i><i></i><i></i></div>
              <div className="bars">{[35,48,40,63,51,75,58,85,66,95,73,100].map((n,i)=><div className="bar" key={i}><span style={{height:`${n}%`}}></span></div>)}</div>
            </div>
            <div className="chart-labels"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span></div>
            <div className="dash-divider"></div>
            <div className="dash-stats">
              <div className="dash-stat"><div className="stat-icon purple"><Wallet size={18}/></div><div><small>Paid invoices</small><strong>₹62,840</strong></div></div>
              <div className="dash-stat"><div className="stat-icon mint"><Clock3 size={18}/></div><div><small>Pending payments</small><strong>₹21,414</strong></div></div>
            </div>
          </div>
          <div className="payment-toast"><div className="toast-check"><CheckCircle2 size={20}/></div><div><strong>Payment received!</strong><p>Invoice #INV-2048 · ₹2,450.00</p></div><span className="toast-time">Just now</span></div>
          <div className="floating-tag"><span></span> All systems operational</div>
        </div>
      </div>
      <div className="container hero-bottom">
        <span>THE FINANCE WORKSPACE FOR MODERN TEAMS</span>
        <div className="brand-list"><b>vertex</b><b>◈ northstar</b><b>layers.</b><b>✳ circooles</b><b>acme co.</b></div>
      </div>
    </section>
  );
}
