import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, FileText, Users, ChartNoAxesCombined, Settings,
  Search, Plus, Bell, ChevronDown, ArrowUpRight, ArrowDownRight,
  IndianRupee, Clock3, CheckCircle2, AlertCircle, MoreHorizontal,
  Menu, X, Download, CalendarDays, Wallet, Activity
} from "lucide-react";

const initialInvoices = [
  { id:"INV-2048", client:"Acme Technologies", email:"accounts@acme.com", amount:24500, date:"12 Dec 2026", status:"Paid" },
  { id:"INV-2047", client:"Vertex Solutions", email:"finance@vertex.com", amount:18500, date:"15 Dec 2026", status:"Pending" },
  { id:"INV-2046", client:"Northstar Labs", email:"hello@northstar.com", amount:32000, date:"18 Dec 2026", status:"Paid" },
  { id:"INV-2045", client:"Bright Digital", email:"billing@bright.com", amount:12750, date:"20 Dec 2026", status:"Overdue" },
  { id:"INV-2044", client:"Acme Technologies", email:"accounts@acme.com", amount:16000, date:"22 Dec 2026", status:"Paid" }
];

const customers = [
  { name:"Acme Technologies", email:"accounts@acme.com", invoices:12, spent:145000, color:"gold" },
  { name:"Vertex Solutions", email:"finance@vertex.com", invoices:8, spent:98000, color:"blue" },
  { name:"Northstar Labs", email:"hello@northstar.com", invoices:6, spent:76000, color:"green" },
  { name:"Bright Digital", email:"billing@bright.com", invoices:4, spent:52000, color:"purple" }
];

const money = n => String.fromCharCode(8377) + Number(n).toLocaleString("en-IN");

function InvoiceTable({ rows, onToggle }) {
  if (!rows.length) return <div className="pro-empty">No invoices match your search.</div>;
  return <div className="pro-table-scroll"><table className="pro-table">
    <thead><tr><th>INVOICE</th><th>CUSTOMER</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th><th></th></tr></thead>
    <tbody>{rows.map(item => <tr key={item.id}>
      <td><strong className="pro-invoice-id">{item.id}</strong></td>
      <td><div className="pro-client">{item.client}<small>{item.email || "Customer account"}</small></div></td>
      <td>{item.date}</td><td className="pro-amount">{money(item.amount)}</td>
      <td><button title="Click to change demo status" className={"pro-status "+item.status.toLowerCase()} onClick={() => onToggle(item.id)}><i/>{item.status}</button></td>
      <td><button className="pro-icon-button" aria-label="Invoice options"><MoreHorizontal size={17}/></button></td>
    </tr>)}</tbody>
  </table></div>;
}

export default function Dashboard() {
  const [tab,setTab] = useState("Overview");
  const [mobileOpen,setMobileOpen] = useState(false);
  const [showForm,setShowForm] = useState(false);
  const [search,setSearch] = useState("");
  const [period,setPeriod] = useState("Last 30 days");
  const [invoices,setInvoices] = useState(() => {
    try { return JSON.parse(localStorage.getItem("invoiceflow-invoices")) || initialInvoices; }
    catch { return initialInvoices; }
  });
  const [form,setForm] = useState({client:"",email:"",amount:"",date:""});

  useEffect(() => {
    localStorage.setItem("invoiceflow-invoices",JSON.stringify(invoices));
  },[invoices]);

  const paid = invoices.filter(x => x.status === "Paid");
  const pending = invoices.filter(x => x.status === "Pending");
  const overdue = invoices.filter(x => x.status === "Overdue");
  const revenue = paid.reduce((s,x) => s + Number(x.amount),0);
  const outstanding = [...pending,...overdue].reduce((s,x) => s + Number(x.amount),0);
  const filtered = useMemo(() => invoices.filter(x =>
    (x.id+x.client+x.status).toLowerCase().includes(search.toLowerCase())
  ),[invoices,search]);

  const nav = [
    {name:"Overview",icon:LayoutDashboard,group:"WORKSPACE"},
    {name:"Invoices",icon:FileText,group:"WORKSPACE"},
    {name:"Customers",icon:Users,group:"WORKSPACE"},
    {name:"Analytics",icon:ChartNoAxesCombined,group:"INSIGHTS"}
  ];

  function createInvoice(e) {
    e.preventDefault();
    if (!form.client.trim() || !form.amount || Number(form.amount)<=0) return;
    const item = {
      id:"INV-"+(2050+invoices.length),
      client:form.client.trim(),
      email:form.email || "No email provided",
      amount:Number(form.amount),
      date:form.date || "Not specified",
      status:"Pending"
    };
    setInvoices([item,...invoices]);
    setForm({client:"",email:"",amount:"",date:""});
    setShowForm(false);
    setTab("Invoices");
  }

  function toggleStatus(id) {
    setInvoices(old => old.map(x => x.id===id
      ? {...x,status:x.status==="Paid"?"Pending":"Paid"} : x));
  }

  function changeTab(name) {
    setTab(name);
    setMobileOpen(false);
    setSearch("");
  }

  const chartValues = [38,52,44,64,55,73,61,80,68,92,76,100];
  const title = tab === "Overview" ? "Overview" : tab;

  return <section className="pro-workspace" id="workspace">
    <aside className={"pro-sidebar "+(mobileOpen?"mobile-open":"")}>
      <div className="pro-brand"><span className="pro-brand-mark">i</span><span>invoice<span>flow</span></span>
        <button className="pro-close-menu" onClick={()=>setMobileOpen(false)}><X size={19}/></button>
      </div>
      <div className="pro-org"><div className="pro-org-icon">A</div><div><strong>Acme Studio</strong><small>Business workspace</small></div><ChevronDown size={15}/></div>
      <div className="pro-nav-group">MAIN MENU</div>
      <nav className="pro-navigation">{nav.map(item => {
        const Icon = item.icon;
        return <button key={item.name} onClick={()=>changeTab(item.name)} className={"pro-nav-item "+(tab===item.name?"active":"")}>
          <Icon size={18}/><span>{item.name}</span>{item.name==="Invoices" && <small>{invoices.length}</small>}
        </button>;
      })}</nav>
      <div className="pro-sidebar-bottom">
        <button className="pro-nav-item" onClick={()=>changeTab("Settings")}><Settings size={18}/> Settings</button>
        <div className="pro-profile"><div className="pro-profile-avatar">AY</div><div><strong>Admin User</strong><small>Administrator</small></div><MoreHorizontal size={18}/></div>
      </div>
    </aside>

    {mobileOpen && <button className="pro-backdrop" aria-label="Close menu" onClick={()=>setMobileOpen(false)}/>}

    <main className="pro-main">
      <header className="pro-topbar">
        <div className="pro-top-left">
          <button className="pro-menu-button" onClick={()=>setMobileOpen(true)} aria-label="Open navigation"><Menu/></button>
          <div className="pro-breadcrumb">Workspace <span>/</span> <strong>{title}</strong></div>
        </div>
        <div className="pro-top-actions">
          <div className="pro-top-search"><Search size={16}/><input value={search} onChange={e=>{setSearch(e.target.value);if(tab!=="Invoices")setTab("Invoices");}} placeholder="Search invoices..."/><kbd>âŒ˜ K</kbd></div>
          <button className="pro-notification" aria-label="Notifications"><Bell size={18}/><i/></button>
          <div className="pro-top-avatar">AY</div>
        </div>
      </header>

      <div className="pro-content">
        <div className="pro-page-heading">
          <div><div className="pro-date-label"><span className="pro-live-dot"/> YOUR BUSINESS AT A GLANCE</div>
            <h1>{tab==="Overview"?"Good morning, Admin":tab==="Settings"?"Workspace settings":tab}</h1>
            <p>{tab==="Overview"?"Here's what's happening with your business today.":`Manage your ${tab.toLowerCase()} and keep your business moving.`}</p>
          </div>
          <button className="pro-primary-button" onClick={()=>setShowForm(true)}><Plus size={17}/> Create invoice</button>
        </div>

        {showForm && <div className="pro-form-card">
          <div className="pro-form-heading"><div><h3>Create a new invoice</h3><p>Add billing details to create a demo invoice.</p></div><button onClick={()=>setShowForm(false)} aria-label="Close"><X size={19}/></button></div>
          <form onSubmit={createInvoice} className="pro-form">
            <label>Customer name<input required placeholder="e.g. Acme Technologies" value={form.client} onChange={e=>setForm({...form,client:e.target.value})}/></label>
            <label>Customer email<input type="email" placeholder="name@company.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
            <label>Invoice amount (â‚¹)<input required type="number" min="1" placeholder="25000" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/></label>
            <label>Due date<input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label>
            <button className="pro-primary-button" type="submit">Save invoice <ArrowUpRight size={16}/></button>
          </form>
        </div>}

        {tab==="Overview" && <>
          <div className="pro-section-caption"><span>PERFORMANCE OVERVIEW</span><div><CalendarDays size={15}/> December 2026 <ChevronDown size={14}/></div></div>
          <div className="pro-kpi-grid">
            <article className="pro-kpi"><div className="pro-kpi-top"><span>Total collected</span><i className="kpi-gold"><IndianRupee size={18}/></i></div><strong>{money(revenue)}</strong><div className="pro-kpi-foot"><span className="pro-trend"><ArrowUpRight size={13}/> 12.8%</span><span>vs. last month</span></div></article>
            <article className="pro-kpi"><div className="pro-kpi-top"><span>Outstanding</span><i className="kpi-orange"><Clock3 size={18}/></i></div><strong>{money(outstanding)}</strong><div className="pro-kpi-foot"><span>{pending.length+overdue.length} invoices</span><span>awaiting payment</span></div></article>
            <article className="pro-kpi"><div className="pro-kpi-top"><span>Total invoices</span><i className="kpi-blue"><FileText size={18}/></i></div><strong>{invoices.length}</strong><div className="pro-kpi-foot"><span>{paid.length} paid</span><span>all time</span></div></article>
            <article className="pro-kpi"><div className="pro-kpi-top"><span>Overdue invoices</span><i className="kpi-red"><AlertCircle size={18}/></i></div><strong>{overdue.length}</strong><div className="pro-kpi-foot"><span>{money(overdue.reduce((s,x)=>s+x.amount,0))}</span><span>needs attention</span></div></article>
          </div>

          <div className="pro-dashboard-grid">
            <section className="pro-panel pro-revenue-panel">
              <div className="pro-panel-heading"><div><h2>Revenue overview</h2><p>Track how your business is performing</p></div><select value={period} onChange={e=>setPeriod(e.target.value)}><option>Last 30 days</option><option>Last 7 days</option><option>This year</option></select></div>
              <div className="pro-chart-summary"><strong>{money(revenue)}</strong><span><ArrowUpRight size={14}/> 12.8% <small>vs previous period</small></span></div>
              <div className="pro-chart">
                <div className="pro-y-labels"><span>â‚¹80k</span><span>â‚¹60k</span><span>â‚¹40k</span><span>â‚¹20k</span><span>â‚¹0</span></div>
                <div className="pro-chart-area"><div className="pro-chart-grid"><i/><i/><i/><i/><i/></div>
                  <svg viewBox="0 0 600 190" preserveAspectRatio="none" role="img" aria-label="Illustrative revenue trend">
                    <defs><linearGradient id="proFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#c4934c" stopOpacity=".24"/><stop offset="100%" stopColor="#c4934c" stopOpacity="0"/></linearGradient></defs>
                    <path d="M0 145 C35 135 40 110 80 120 S130 90 165 105 S210 60 245 82 S290 105 330 65 S375 80 410 54 S460 70 495 35 S555 48 600 15 L600 190 L0 190Z" fill="url(#proFill)"/>
                    <path d="M0 145 C35 135 40 110 80 120 S130 90 165 105 S210 60 245 82 S290 105 330 65 S375 80 410 54 S460 70 495 35 S555 48 600 15" fill="none" stroke="#b98232" strokeWidth="3" vectorEffect="non-scaling-stroke"/>
                  </svg>
                </div>
              </div>
              <div className="pro-chart-months">{["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map(m=><span key={m}>{m}</span>)}</div>
            </section>

            <section className="pro-panel pro-breakdown-panel">
              <div className="pro-panel-heading"><div><h2>Invoice breakdown</h2><p>Payment status summary</p></div><MoreHorizontal size={19}/></div>
              <div className="pro-donut-wrap"><div className="pro-donut" style={{background:`conic-gradient(#27866c 0 ${invoices.length?paid.length/invoices.length*100:0}%, #d9a34e ${invoices.length?paid.length/invoices.length*100:0}% ${invoices.length?(paid.length+pending.length)/invoices.length*100:0}%, #d66b5e ${invoices.length?(paid.length+pending.length)/invoices.length*100:0}% 100%)`}}><div><strong>{invoices.length}</strong><small>Total</small></div></div></div>
              <div className="pro-legend"><div><i className="legend-paid"/>Paid <strong>{paid.length}</strong></div><div><i className="legend-pending"/>Pending <strong>{pending.length}</strong></div><div><i className="legend-overdue"/>Overdue <strong>{overdue.length}</strong></div></div>
            </section>
          </div>

          <section className="pro-panel pro-invoices-panel">
            <div className="pro-panel-heading"><div><h2>Recent invoices</h2><p>Keep track of your latest transactions</p></div><button className="pro-text-button" onClick={()=>changeTab("Invoices")}>View all invoices <ArrowUpRight size={15}/></button></div>
            <InvoiceTable rows={invoices.slice(0,5)} onToggle={toggleStatus}/>
          </section>
        </>}

        {tab==="Invoices" && <section className="pro-panel pro-full-panel">
          <div className="pro-panel-heading"><div><h2>All invoices</h2><p>Manage, search and update your billing records.</p></div><span className="pro-record-count">{filtered.length} records</span></div>
          <div className="pro-filter-row"><div className="pro-filter-search"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by invoice or customer"/></div><button className="pro-filter-button"><Download size={15}/> Export</button></div>
          <InvoiceTable rows={filtered} onToggle={toggleStatus}/>
          <p className="pro-helper">Demo interaction: click a status to switch between Paid and Pending.</p>
        </section>}

        {tab==="Customers" && <section className="pro-customer-page">
          <div className="pro-panel-heading"><div><h2>Customer directory</h2><p>Know your customers and their billing history.</p></div><span className="pro-record-count">{customers.length} customers</span></div>
          <div className="pro-customer-grid">{customers.map((c,i)=><article className="pro-customer-card" key={c.name}>
            <div className={"pro-customer-avatar "+c.color}>{c.name.charAt(0)}</div><button className="pro-customer-more"><MoreHorizontal size={18}/></button>
            <h3>{c.name}</h3><p>{c.email}</p><div className="pro-customer-meta"><span>{c.invoices} invoices</span><strong>{money(c.spent)}</strong></div>
          </article>)}</div>
        </section>}

        {tab==="Analytics" && <section className="pro-panel pro-full-panel">
          <div className="pro-panel-heading"><div><h2>Business analytics</h2><p>A closer look at your invoice performance.</p></div><span className="pro-record-count">Sample report</span></div>
          <div className="pro-analytics-cards"><div><small>Collected revenue</small><strong>{money(revenue)}</strong><span>From paid invoices</span></div><div><small>Awaiting payment</small><strong>{money(outstanding)}</strong><span>Pending and overdue</span></div><div><small>Collection rate</small><strong>{invoices.length?Math.round(paid.length/invoices.length*100):0}%</strong><span>Paid invoice share</span></div></div>
          <div className="pro-analytics-bars">{chartValues.map((v,i)=><div key={i}><span style={{height:v+"%"}}/><small>{["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i]}</small></div>)}</div>
        </section>}

        {tab==="Settings" && <section className="pro-panel pro-full-panel"><h2>Workspace settings</h2><p className="pro-settings-copy">This is a frontend demonstration workspace. Account and billing settings are not connected to a live backend.</p></section>}

        <footer className="pro-footer"><span>Â© 2026 InvoiceFlow</span><span><Activity size={13}/> All systems operational</span><span>Demo workspace Â· Sample data</span></footer>
      </div>
    </main>
  </section>;
}
