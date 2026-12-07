import { useEffect, useRef, useState } from "react";
import {
  LayoutDashboard, FileText, Users, ChartNoAxesCombined, Settings,
  Search, Plus, ChevronDown, ArrowUpRight,
  IndianRupee, Clock3, AlertCircle,
  Menu, X, Download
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

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  trailingZeroDisplay: "stripIfInteger",
});
const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "UTC" });
const money = amount => currency.format(amount);
const totalAmount = invoices => invoices.reduce((total, invoice) => total + Number(invoice.amount), 0);
const statuses = ["Paid", "Pending", "Overdue"];
const emptyInvoice = { client: "", email: "", amount: "", date: "" };

function displayDate(date) {
  const isoDate = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(date) : null;
  return isoDate && !Number.isNaN(isoDate.valueOf()) ? dateFormat.format(isoDate) : date;
}

function csvCell(value) {
  const text = String(value ?? "");
  const formula = ["\t", "\r", "\n", "\0"].includes(text[0]) || /^\s*[=+\-@＝＋－＠]/u.test(text);
  return '"' + (formula ? "'" : "") + text.replaceAll('"', '""') + '"';
}

function downloadInvoices(invoices) {
  const rows = [
    ["Invoice", "Customer", "Email", "Due date", "Amount (INR)", "Status"],
    ...invoices.map(({ id, client, email, date, amount, status }) => [id, client, email, date, amount, status]),
  ];
  const csv = rows.map(row => row.map(csvCell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "invoiceflow-invoices.csv";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

function InvoiceTable({ rows, onToggle, onClear }) {
  if (!rows.length) {
    return (
      <div className="pro-empty">
        <p>{onClear ? "No invoices match your filters." : "No invoices yet."}</p>
        {onClear && <button type="button" className="pro-filter-button" onClick={onClear}>Clear filters</button>}
      </div>
    );
  }

  return (
    <div className="pro-table-scroll" tabIndex={0} role="region" aria-label="Invoice records">
      <table className="pro-table">
        <thead>
          <tr><th scope="col">Invoice</th><th scope="col">Customer</th><th scope="col">Due date</th><th scope="col">Amount</th><th scope="col">Status</th><th scope="col">Action</th></tr>
        </thead>
        <tbody>
          {rows.map(item => {
            const action = item.status === "Paid" ? "Mark unpaid" : "Mark paid";
            return (
              <tr key={item.id}>
                <td><strong className="pro-invoice-id">{item.id}</strong></td>
                <td><div className="pro-client">{item.client}<small>{item.email || "Customer account"}</small></div></td>
                <td>{displayDate(item.date)}</td>
                <td className="pro-amount">{money(item.amount)}</td>
                <td><span className={"pro-status " + item.status.toLowerCase()}><i aria-hidden="true" />{item.status}</span></td>
                <td>
                  <button type="button" className="pro-row-action" aria-label={`${action} ${item.id}`} onClick={() => onToggle(item)}>
                    {action}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function CollectionsBreakdown({ amounts }) {
  const max = Math.max(1, ...amounts);

  return (
    <ul className="pro-collections">
      {statuses.map((status, index) => (
        <li key={status}>
          <div><span>{status}</span><strong>{money(amounts[index])}</strong></div>
          <div className="pro-collections-track" aria-hidden="true">
            <span className={status.toLowerCase()} style={{ width: `${amounts[index] / max * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Dashboard() {
  const [tab,setTab] = useState("Overview");
  const [mobileOpen,setMobileOpen] = useState(false);
  const [showForm,setShowForm] = useState(false);
  const [search,setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [notice, setNotice] = useState("");
  const [invoices,setInvoices] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("invoiceflow-invoices"));
      return Array.isArray(saved) ? saved : initialInvoices;
    } catch { return initialInvoices; }
  });
  const [form,setForm] = useState(emptyInvoice);
  const heading = useRef(null);
  const createButton = useRef(null);
  const customerField = useRef(null);
  const filterSearch = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem("invoiceflow-invoices", JSON.stringify(invoices));
    } catch {
      // The workspace can still be used if browser storage is unavailable.
    }
  }, [invoices]);

  useEffect(() => {
    if (showForm) customerField.current?.focus();
  }, [showForm]);

  const paid = invoices.filter(x => x.status === "Paid");
  const pending = invoices.filter(x => x.status === "Pending");
  const overdue = invoices.filter(x => x.status === "Overdue");
  const revenue = totalAmount(paid);
  const pendingAmount = totalAmount(pending);
  const overdueAmount = totalAmount(overdue);
  const outstanding = pendingAmount + overdueAmount;
  const amounts = [revenue, pendingAmount, overdueAmount];
  const query = search.trim().toLowerCase();
  const filtered = invoices.filter(invoice =>
    (statusFilter === "All" || invoice.status === statusFilter) &&
    [invoice.id, invoice.client, invoice.email, invoice.status].some(value => value?.toLowerCase().includes(query))
  );

  const nav = [
    {name:"Overview",icon:LayoutDashboard,group:"WORKSPACE"},
    {name:"Invoices",icon:FileText,group:"WORKSPACE"},
    {name:"Customers",icon:Users,group:"WORKSPACE"},
    {name:"Analytics",icon:ChartNoAxesCombined,group:"INSIGHTS"}
  ];

  function createInvoice(e) {
    e.preventDefault();
    const amount = Number(form.amount);
    if (!form.client.trim() || !Number.isFinite(amount) || amount <= 0) return;

    setInvoices(previous => {
      const maxNumber = previous.reduce((max, invoice) => {
        const number = Number(invoice.id.replace(/^INV-/, ""));
        return Number.isSafeInteger(number) ? Math.max(max, number) : max;
      }, 2048);
      return [{
        id: "INV-" + (maxNumber + 1),
        client: form.client.trim(),
        email: form.email.trim(),
        amount,
        date: form.date || "Not specified",
        status: "Pending",
      }, ...previous];
    });
    setForm(emptyInvoice);
    setShowForm(false);
    changeTab("Invoices");
    setNotice("Invoice created. You can now mark it paid or export it.");
    requestAnimationFrame(() => heading.current?.focus());
  }

  function toggleStatus(invoice) {
    const status = invoice.status === "Paid" ? "Pending" : "Paid";
    setInvoices(previous => previous.map(item => item.id === invoice.id ? { ...item, status } : item));
    setNotice(`${invoice.id} is now ${status.toLowerCase()}.`);
    if (tab === "Invoices" && (statusFilter !== "All" || query)) filterSearch.current?.focus();
  }

  function clearFilters() {
    setSearch("");
    setStatusFilter("All");
  }

  function changeTab(name) {
    setTab(name);
    setMobileOpen(false);
    clearFilters();
    setNotice("");
  }

  return <section className="pro-workspace" id="workspace">
    <aside className={"pro-sidebar "+(mobileOpen?"mobile-open":"")}>
      <div className="pro-brand"><span className="pro-brand-mark">i</span><span>invoice<span>flow</span></span>
        <button type="button" className="pro-close-menu" aria-label="Close navigation" onClick={()=>setMobileOpen(false)}><X size={19}/></button>
      </div>
      <div className="pro-org"><div className="pro-org-icon">A</div><div><strong>Acme Studio</strong><small>Business workspace</small></div><ChevronDown size={15}/></div>
      <div className="pro-nav-group">MAIN MENU</div>
      <nav className="pro-navigation">{nav.map(item => {
        const Icon = item.icon;
        return <button key={item.name} onClick={()=>changeTab(item.name)} className={"pro-nav-item "+(tab===item.name?"active":"")}>
          <Icon size={18}/><span>{item.name}</span>{item.name==="Invoices" && <small aria-hidden="true">{invoices.length}</small>}
        </button>;
      })}</nav>
      <div className="pro-sidebar-bottom">
        <button className="pro-nav-item" onClick={()=>changeTab("Settings")}><Settings size={18}/> Settings</button>
        <div className="pro-profile"><div className="pro-profile-avatar">AY</div><div><strong>Admin User</strong><small>Administrator</small></div></div>
      </div>
    </aside>

    {mobileOpen && <button className="pro-backdrop" aria-label="Close menu" onClick={()=>setMobileOpen(false)}/>}

    <main className="pro-main">
      <header className="pro-topbar">
        <div className="pro-top-left">
          <button className="pro-menu-button" onClick={()=>setMobileOpen(true)} aria-label="Open navigation"><Menu/></button>
          <div className="pro-breadcrumb">Workspace <span>/</span> <strong>{tab}</strong></div>
        </div>
        <div className="pro-top-actions">
          <search className="pro-top-search" aria-label="Workspace search">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              aria-label="Search all invoices"
              value={search}
              onChange={event => {
                if (tab !== "Invoices") changeTab("Invoices");
                setSearch(event.target.value);
              }}
              placeholder="Search invoices"
            />
          </search>
          <div className="pro-top-avatar">AY</div>
        </div>
      </header>

      <div className="pro-content">
        <div className="pro-page-heading">
          <div>
            <h1 ref={heading} tabIndex={-1}>{tab === "Overview" ? "Good morning, Admin" : tab === "Settings" ? "Workspace settings" : tab}</h1>
            <p>{tab === "Overview" ? "Create a sample invoice and see how its payment status affects your totals." : "Sample workspace"}</p>
          </div>
          <button
            ref={createButton}
            type="button"
            className="pro-primary-button"
            onClick={() => {
              setNotice("");
              setShowForm(true);
              customerField.current?.focus();
            }}
            aria-expanded={showForm}
            aria-controls={showForm ? "create-invoice" : undefined}
          ><Plus size={17} aria-hidden="true" /> Create invoice</button>
        </div>

        <div className="pro-action-notice" role="status">{notice}</div>

        {showForm && <div className="pro-form-card" id="create-invoice">
          <div className="pro-form-heading">
            <div><h3 id="create-invoice-title">Create a new invoice</h3><p>Use sample customer details for this demo.</p></div>
            <button type="button" onClick={() => {
              setShowForm(false);
              createButton.current?.focus();
            }} aria-label="Close invoice form"><X size={19} aria-hidden="true" /></button>
          </div>
          <form onSubmit={createInvoice} className="pro-form" aria-labelledby="create-invoice-title">
            <label htmlFor="invoice-client">Customer name
              <input id="invoice-client" name="client" ref={customerField} required pattern={".*\\S.*"} maxLength={120} placeholder="e.g. Acme Technologies" value={form.client} onChange={e=>setForm({...form,client:e.target.value})}/>
            </label>
            <label htmlFor="invoice-email">Customer email (optional)
              <input id="invoice-email" name="email" type="email" placeholder="name@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
            </label>
            <label htmlFor="invoice-amount">Invoice amount (₹)
              <input id="invoice-amount" name="amount" required type="number" inputMode="decimal" min="0.01" step="0.01" placeholder="25000" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/>
            </label>
            <label htmlFor="invoice-date">Due date (optional)
              <input id="invoice-date" name="date" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/>
            </label>
            <button className="pro-primary-button" type="submit">Save invoice <ArrowUpRight size={16}/></button>
          </form>
        </div>}

        {tab==="Overview" && <>
          <div className="pro-section-caption"><span>All invoices</span></div>
          <div className="pro-kpi-grid">
            <article className="pro-kpi"><div className="pro-kpi-top"><span>Total collected</span><i className="kpi-gold"><IndianRupee size={18}/></i></div><strong>{money(revenue)}</strong><div className="pro-kpi-foot"><span>From paid invoices</span></div></article>
            <article className="pro-kpi"><div className="pro-kpi-top"><span>Outstanding</span><i className="kpi-orange"><Clock3 size={18}/></i></div><strong>{money(outstanding)}</strong><div className="pro-kpi-foot"><span>{pending.length+overdue.length} invoices</span><span>awaiting payment</span></div></article>
            <article className="pro-kpi"><div className="pro-kpi-top"><span>Total invoices</span><i className="kpi-blue"><FileText size={18}/></i></div><strong>{invoices.length}</strong><div className="pro-kpi-foot"><span>{paid.length} paid</span><span>all time</span></div></article>
            <article className="pro-kpi"><div className="pro-kpi-top"><span>Overdue invoices</span><i className="kpi-red"><AlertCircle size={18}/></i></div><strong>{overdue.length}</strong><div className="pro-kpi-foot"><span>{money(overdueAmount)}</span><span>needs attention</span></div></article>
          </div>

          <div className="pro-dashboard-grid">
            <section className="pro-panel pro-revenue-panel">
              <div className="pro-panel-heading"><div><h2>Invoice value by status</h2><p>Amounts reflect changes to your workspace invoices.</p></div></div>
              <CollectionsBreakdown amounts={amounts} />
            </section>

            <section className="pro-panel pro-breakdown-panel">
              <div className="pro-panel-heading"><div><h2>Invoice count by status</h2><p>Payment status summary</p></div></div>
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
          <div className="pro-panel-heading">
            <div><h2>All invoices</h2><p>Export the records that match your search and filters.</p></div>
            <span className="pro-record-count" role="status">{filtered.length} {filtered.length === 1 ? "record" : "records"}</span>
          </div>
          <div className="pro-invoice-tools">
            <search className="pro-invoice-filters" aria-label="Invoice filters">
              <label className="pro-filter-search">
                <Search size={16} aria-hidden="true" />
                <span className="visually-hidden">Search by invoice or customer</span>
                <input ref={filterSearch} type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by invoice or customer"/>
              </label>
              <fieldset className="pro-status-filters">
                <legend className="visually-hidden">Filter by payment status</legend>
                {["All", ...statuses].map(status => (
                  <label key={status}>
                    <input type="radio" name="invoice-status" checked={statusFilter === status} onChange={() => setStatusFilter(status)} />
                    <span>{status}</span>
                  </label>
                ))}
              </fieldset>
            </search>
            <button type="button" className="pro-filter-button pro-export" disabled={!filtered.length} onClick={() => {
              downloadInvoices(filtered);
              setNotice(`CSV download started for ${filtered.length} ${filtered.length === 1 ? "invoice" : "invoices"}.`);
            }}><Download size={16} aria-hidden="true" /> Export CSV</button>
          </div>
          <InvoiceTable rows={filtered} onToggle={toggleStatus} onClear={query || statusFilter !== "All" ? () => {
            clearFilters();
            filterSearch.current?.focus();
          } : undefined} />
        </section>}

        {tab==="Customers" && <section className="pro-customer-page">
          <div className="pro-panel-heading"><div><h2>Customer directory</h2><p>Know your customers and their billing history.</p></div><span className="pro-record-count">{customers.length} customers</span></div>
          <div className="pro-customer-grid">{customers.map(c=><article className="pro-customer-card" key={c.name}>
            <div className={"pro-customer-avatar "+c.color}>{c.name.charAt(0)}</div>
            <h3>{c.name}</h3><p>{c.email}</p><div className="pro-customer-meta"><span>{c.invoices} invoices</span><strong>{money(c.spent)}</strong></div>
          </article>)}</div>
        </section>}

        {tab==="Analytics" && <section className="pro-panel pro-full-panel">
          <div className="pro-panel-heading"><div><h2>Business analytics</h2><p>A closer look at your invoice performance.</p></div><span className="pro-record-count">Sample report</span></div>
          <div className="pro-analytics-cards"><div><small>Collected revenue</small><strong>{money(revenue)}</strong><span>From paid invoices</span></div><div><small>Awaiting payment</small><strong>{money(outstanding)}</strong><span>Pending and overdue</span></div><div><small>Collection rate</small><strong>{invoices.length?Math.round(paid.length/invoices.length*100):0}%</strong><span>Paid invoice share</span></div></div>
          <CollectionsBreakdown amounts={amounts} />
        </section>}

        {tab==="Settings" && <section className="pro-panel pro-full-panel"><h2>Workspace settings</h2><p className="pro-settings-copy">This is a frontend demonstration workspace. Account and billing settings are not connected to a live backend.</p></section>}

        <footer className="pro-footer"><span>© {new Date().getFullYear()} InvoiceFlow</span><span>Demo workspace · Browser storage</span></footer>
      </div>
    </main>
  </section>;
}
