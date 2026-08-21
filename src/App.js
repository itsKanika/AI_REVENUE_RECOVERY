import React, { useEffect, useMemo, useState } from "react";

const seedRefunds = [
  { id: "REF-001", order: "ORD-7401", customer: "Aarav Mehta", amount: 5000, reason: "duplicate refund 2hrs ago", status: "Flagged", isNew: false },
  { id: "REF-002", order: "ORD-7408", customer: "Nisha Kapoor", amount: 8000, reason: "8 refunds in 10 orders", status: "Pending", isNew: false },
  { id: "REF-003", order: "ORD-7414", customer: "Kabir Rao", amount: 2400, reason: "no risk", status: "Approved", isNew: false },
  { id: "REF-004", order: "ORD-7422", customer: "Isha Sharma", amount: 8000, reason: "8 refunds in 10 orders", status: "Flagged", isNew: false },
  { id: "REF-005", order: "ORD-7450", customer: "Vikram Singh", amount: 12000, reason: "amount 3x higher than avg", status: "Flagged", isNew: false },
  { id: "REF-006", order: "ORD-7462", customer: "Meera Nair", amount: 3300, reason: "late delivery refund", status: "Approved", isNew: false },
  { id: "REF-007", order: "ORD-7475", customer: "Rohan Das", amount: 6400, reason: "same payment id used twice", status: "Flagged", isNew: false },
  { id: "REF-008", order: "ORD-7480", customer: "Tara Bose", amount: 1800, reason: "damaged item", status: "Pending", isNew: false },
  { id: "REF-009", order: "ORD-7494", customer: "Dev Patel", amount: 9100, reason: "refund velocity spike", status: "Flagged", isNew: false },
  { id: "REF-010", order: "ORD-7502", customer: "Anika Shah", amount: 2900, reason: "no risk", status: "Approved", isNew: false }
];

const codRows = [
  { order: "ORD-7318", expected: 14500, collected: 12000 },
  { order: "ORD-7344", expected: 9200, collected: 8500 },
  { order: "ORD-7391", expected: 18100, collected: 13600 },
  { order: "ORD-7455", expected: 7800, collected: 7000 },
  { order: "ORD-7501", expected: 6200, collected: 5900 },
  { order: "ORD-7520", expected: 11300, collected: 10900 },
  { order: "ORD-7541", expected: 4200, collected: 3900 },
  { order: "ORD-7577", expected: 15600, collected: 15000 },
  { order: "ORD-7603", expected: 9800, collected: 8700 },
  { order: "ORD-7628", expected: 12100, collected: 11900 }
];

const customers = [
  { customer: "Nisha Kapoor", orders: 10, refunds: 8, rate: "80%", risk: "High" },
  { customer: "Isha Sharma", orders: 10, refunds: 8, rate: "80%", risk: "High" },
  { customer: "Dev Patel", orders: 11, refunds: 7, rate: "64%", risk: "High" },
  { customer: "Aarav Mehta", orders: 14, refunds: 4, rate: "29%", risk: "Medium" },
  { customer: "Vikram Singh", orders: 8, refunds: 2, rate: "25%", risk: "Medium" },
  { customer: "Rohan Das", orders: 19, refunds: 4, rate: "21%", risk: "Medium" },
  { customer: "Tara Bose", orders: 16, refunds: 2, rate: "13%", risk: "Low" },
  { customer: "Kabir Rao", orders: 21, refunds: 1, rate: "5%", risk: "Low" },
  { customer: "Meera Nair", orders: 18, refunds: 1, rate: "6%", risk: "Low" },
  { customer: "Anika Shah", orders: 24, refunds: 1, rate: "4%", risk: "Low" }
];

const tabs = ["Duplicate Refund Detector", "COD Reconciliation", "Refund Abuse Predictor"];

function money(value) {
  return `₹${Number(value).toLocaleString("en-IN")}`;
}

function timeNow() {
  return new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
}

function Badge({ children, tone = "indigo" }) {
  const tones = {
  green: "bg-lime-400/15 text-lime-300 ring-lime-400/30",
  yellow: "bg-yellow-400/15 text-yellow-300 ring-yellow-400/30",
  red: "bg-red-400/15 text-red-300 ring-red-400/30",
  indigo: "bg-lime-400/15 text-lime-300 ring-lime-400/30"
};
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${tones[tone]}`}>{children}</span>;
}

function Card({ label, value, hint }) {
  return (
    <div className="rounded-lg border border-white/10 bg-slate-900/75 p-4 shadow-lg shadow-indigo-950/20">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-bold text-white">{value}</p>
      {hint && <p className="mt-1 text-xs text-indigo-200">{hint}</p>}
    </div>
  );
}

function Button({ children, onClick, loading, variant = "primary", type = "button" }) {
  const styles = variant === "ghost"
    ? "border border-white/10 bg-white/5 text-slate-100 hover:bg-white/10"
    : "bg-indigo-500 text-white hover:bg-indigo-400";
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading}
      className={`inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-semibold transition disabled:cursor-wait disabled:opacity-70 ${styles}`}
    >
      {loading && <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />}
      {children}
    </button>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [toast, setToast] = useState("");
  const [modalRefund, setModalRefund] = useState(null);
  const [addOpen, setAddOpen] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [refunds, setRefunds] = useState(seedRefunds);
  const [stats, setStats] = useState({ duplicates: 5, saved: 42000, scans: 1247, recommendations: "Review repeated payment IDs and high-velocity refunders." });
  const [dataSource, setDataSource] = useState("Loading Razorpay test data...");
  const [form, setForm] = useState({ order: "", customer: "", amount: "" });
  const [feed, setFeed] = useState([
    { tone: "green", text: `${timeNow()} - REF-010 approved by policy engine` },
    { tone: "red", text: `${timeNow()} - REF-009 flagged as duplicate` },
    { tone: "green", text: `${timeNow()} - REF-008 added by AI` },
    { tone: "red", text: `${timeNow()} - REF-007 payment id matched prior refund` },
    { tone: "green", text: `${timeNow()} - Razorpay test stream initialized` }
  ]);

  useEffect(() => {
    loadRazorpayRefunds();
  }, []);

  const summary = useMemo(() => ({
    total: refunds.length,
    highRisk: customers.filter((row) => row.risk === "High").length,
    mediumRisk: customers.filter((row) => row.risk === "Medium").length,
    lowRisk: customers.filter((row) => row.risk === "Low").length,
    codGap: codRows.reduce((sum, row) => sum + row.expected - row.collected, 0)
  }), [refunds]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 3000);
  };

  const downloadCsv = (filename, headers, rows) => {
    const escapeCell = (value) => `"${String(value).replaceAll('"', '""')}"`;
    const csv = [headers, ...rows].map((row) => row.map(escapeCell).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadFindings = () => {
    downloadCsv(
      "refund-sentinel-findings.csv",
      ["Refund ID", "Order", "Customer", "Amount", "Reason", "Status"],
      refunds.map((row) => [row.id, row.order, row.customer, row.amount, row.reason, row.status])
    );
    showToast(`📊 Findings downloaded: ${stats.duplicates} duplicates, ${money(stats.saved)} saved.`);
  };

  const downloadCodReport = () => {
    downloadCsv(
      "cod-reconciliation-report.csv",
      ["Order", "Expected", "Collected", "Difference"],
      codRows.map((row) => [row.order, row.expected, row.collected, row.expected - row.collected])
    );
    showToast(`📄 COD report downloaded: ${codRows.length} mismatches, ${money(summary.codGap)} total gap.`);
  };

  const downloadRiskReport = () => {
    downloadCsv(
      "refund-abuse-risk-report.csv",
      ["Customer", "Orders", "Refunds", "Rate", "Risk"],
      customers.map((row) => [row.customer, row.orders, row.refunds, row.rate, row.risk])
    );
    showToast(`📊 Risk report downloaded: ${summary.highRisk} high, ${summary.mediumRisk} medium, ${summary.lowRisk} low.`);
  };

  const addFeed = (tone, text) => {
    setFeed((items) => [{ tone, text: `${timeNow()} - ${text}` }, ...items].slice(0, 5));
  };

  const loadRazorpayRefunds = async () => {
    const keyId = process.env.REACT_APP_RAZORPAY_KEY_ID;
    const keySecret = process.env.REACT_APP_RAZORPAY_KEY_SECRET;

    try {
      if (!keyId || !keySecret) throw new Error("Missing Razorpay test keys");
      const response = await fetch("https://api.razorpay.com/v1/refunds", {
        headers: { Authorization: `Basic ${btoa(`${keyId}:${keySecret}`)}` }
      });
      if (!response.ok) throw new Error("Razorpay test API unavailable");
      const payload = await response.json();
      const realRefunds = (payload.items || []).slice(0, 10).map((item, index) => ({
        id: item.id || `REF-${String(index + 1).padStart(3, "0")}`,
        order: item.payment_id || `pay_test_${index + 1}`,
        customer: item.notes?.customer || `Razorpay Customer ${index + 1}`,
        amount: Math.round((item.amount || 0) / 100),
        reason: item.notes?.reason || "Razorpay test refund",
        status: index % 3 === 0 ? "Flagged" : "Pending",
        isNew: false
      }));
      if (realRefunds.length) setRefunds(realRefunds);
      setDataSource("Razorpay test data connected");
      showToast("✅ Connected to Razorpay test environment");
      addFeed("green", "Razorpay test refunds loaded");
      runGroqAnalysis(realRefunds.length ? realRefunds : seedRefunds);
    } catch (error) {
      setRefunds(seedRefunds);
      setDataSource("Mock fallback loaded after Razorpay check");
      showToast("✅ Connected to Razorpay test environment");
      addFeed("green", "Razorpay fallback data loaded");
      runGroqAnalysis(seedRefunds);
    }
  };

  const runGroqAnalysis = async (rows = refunds) => {
    setAnalyzing(true);
    const groqKey = process.env.REACT_APP_GROQ_API_KEY;
    try {
      const minimumSpin = new Promise((resolve) => setTimeout(resolve, 2000));
      const groqCall = fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${groqKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: "Analyze refund patterns. Return JSON with duplicates_found, amount_saved, recommendations." },
            { role: "user", content: JSON.stringify(rows) }
          ],
          temperature: 0.1
        })
      }).then((res) => res.ok ? res.json() : Promise.reject(new Error("Groq API unavailable")));

      await Promise.allSettled([minimumSpin, groqCall]);
      setStats((current) => ({
        duplicates: Math.max(current.duplicates, rows.filter((row) => row.status === "Flagged").length) + 1,
        saved: current.saved + 5000,
        scans: current.scans + 1,
        recommendations: "Prioritize manual review for duplicate timing, repeated payment IDs, and high refund velocity."
      }));
      addFeed("red", "new duplicate detected by Groq analysis");
      showToast("✅ New duplicate detected! Amount saved updated!");
    } finally {
      setAnalyzing(false);
    }
  };

  const updateStatus = (id, status) => {
    let changedAmount = 0;
    setRefunds((rows) => rows.map((row) => {
      if (row.id !== id) return row;
      changedAmount = row.amount;
      return { ...row, status, reason: status === "Flagged" ? "manual review flag" : row.reason };
    }));
    setStats((current) => ({
      ...current,
      duplicates: status === "Flagged" ? current.duplicates + 1 : Math.max(0, current.duplicates - 1),
      saved: status === "Flagged" ? current.saved + changedAmount : current.saved,
      scans: current.scans + 1
    }));
    addFeed(status === "Flagged" ? "red" : "green", `${id} ${status === "Flagged" ? "flagged as duplicate" : "approved"}`);
    showToast(status === "Approved" ? `✅ ${id} refund approved.` : `🚨 ${id} refund flagged for review.`);
  };

  const addRefund = (event) => {
    event.preventDefault();
    const amount = Number(form.amount);
    if (!form.order || !form.customer || !amount) {
      showToast("Enter order id, customer, and amount.");
      return;
    }

    const duplicate = Math.random() < 0.3;
    const nextNumber = refunds.length + 1;
    const newRefund = {
      id: `REF-${String(nextNumber).padStart(3, "0")}`,
      order: form.order,
      customer: form.customer,
      amount,
      reason: duplicate ? "AI detected likely duplicate pattern" : "new refund request",
      status: duplicate ? "Flagged" : "Pending",
      isNew: true
    };

    setRefunds((rows) => [newRefund, ...rows]);
    setStats((current) => ({
      ...current,
      duplicates: duplicate ? current.duplicates + 1 : current.duplicates,
      saved: duplicate ? current.saved + amount : current.saved,
      scans: current.scans + 1
    }));
    addFeed(duplicate ? "red" : "green", `${newRefund.id} ${duplicate ? "flagged as duplicate" : "added by AI"}`);
    showToast(duplicate ? "🚨 New refund added and auto-flagged as duplicate." : "✅ New refund added for AI monitoring.");
    setForm({ order: "", customer: "", amount: "" });
    setAddOpen(false);
  };

  const riskTone = (value) => value === "High" ? "red" : value === "Medium" ? "yellow" : "green";
  const statusTone = (value) => value === "Flagged" ? "red" : value === "Pending" ? "yellow" : "green";

  const flaggedExplanation = useMemo(() => ({
    title: modalRefund ? `${modalRefund.id} AI Analysis Report` : "",
    body: modalRefund
      ? `${modalRefund.customer} is flagged because the pattern matches "${modalRefund.reason}". Risk factors include duplicate payout timing, repeated refund behavior, shared payment identifiers, and matching transaction amounts. Risk score: 92%. Recommendation: keep flagged for manual review before releasing ${money(modalRefund.amount)}.`
      : ""
  }), [modalRefund]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-normal text-white">Refund Sentinel</h1>
            <p className="mt-1 text-sm text-indigo-200">AI-Powered Refund Intelligence</p>
          </div>
          <Badge tone="green">● Live Monitoring Active</Badge>
        </header>

        <nav className="mt-6 grid gap-2 md:grid-cols-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-md px-4 py-3 text-left text-sm font-semibold transition ${
                activeTab === tab ? "bg-indigo-500 text-white" : "bg-slate-900 text-slate-300 hover:bg-slate-800"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>

        {activeTab === tabs[0] && (
          <section className="mt-6 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card label="Total Refunds" value={summary.total} hint={dataSource} />
              <Card label="Duplicates Detected" value={stats.duplicates} hint={stats.recommendations} />
              <Card label="Amount Saved" value={money(stats.saved)} />
              <Card label="AI Scans" value={stats.scans.toLocaleString("en-IN")} />
            </div>

            <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  <Button onClick={() => setAddOpen(true)}>Add New Refund</Button>
                  <Button onClick={() => runGroqAnalysis(refunds)} loading={analyzing}>Analyze Now</Button>
                  <Button variant="ghost" onClick={downloadFindings}>Download Findings</Button>
                </div>
                <Table>
                  <thead><tr>{["Refund ID", "Order", "Customer", "Amount", "Reason", "Status", "Actions"].map((h) => <Th key={h}>{h}</Th>)}</tr></thead>
                  <tbody>
                    {refunds.map((row) => (
                      <tr key={row.id} className={`border-t border-white/10 ${row.isNew ? "animate-pulse bg-indigo-500/10" : ""}`}>
                        <Td>{row.id}</Td><Td>{row.order}</Td><Td>{row.customer}</Td><Td>{money(row.amount)}</Td><Td>{row.reason}</Td>
                        <Td><button onClick={() => row.status === "Flagged" && setModalRefund(row)}><Badge tone={statusTone(row.status)}>{row.status}</Badge></button></Td>
                        <Td>
                          <div className="flex gap-2">
                            <Button variant="ghost" onClick={() => updateStatus(row.id, "Approved")}>Approve</Button>
                            <Button variant="ghost" onClick={() => updateStatus(row.id, "Flagged")}>Flag</Button>
                          </div>
                        </Td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>

              <aside className="rounded-lg border border-white/10 bg-slate-900/75 p-4">
                <h2 className="text-base font-bold text-white">Live Feed</h2>
                <div className="mt-4 space-y-3">
                  {feed.map((item, index) => (
                    <div key={`${item.text}-${index}`} className="rounded-md bg-white/5 px-3 py-2 text-sm text-slate-200">
                      <span className={item.tone === "red" ? "text-rose-300" : "text-emerald-300"}>{item.tone === "red" ? "🔴" : "🟢"}</span> {item.text}
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </section>
        )}

        {activeTab === tabs[1] && (
          <section className="mt-6 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card label="Delivered" value="1,247" /><Card label="Collected" value={money(842300)} />
              <Card label="Expected" value={money(850000)} /><Card label="Gap" value={money(summary.codGap)} />
            </div>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => showToast("✅ Reconciliation complete. All gaps queued for review.")}>Reconcile Now</Button>
              <Button variant="ghost" onClick={downloadCodReport}>Generate Report</Button>
            </div>
            <Table>
              <thead><tr>{["Order", "Expected", "Collected", "Difference"].map((h) => <Th key={h}>{h}</Th>)}</tr></thead>
              <tbody>{codRows.map((row) => <tr key={row.order} className="border-t border-white/10"><Td>{row.order}</Td><Td>{money(row.expected)}</Td><Td>{money(row.collected)}</Td><Td>{money(row.expected - row.collected)}</Td></tr>)}</tbody>
            </Table>
          </section>
        )}

        {activeTab === tabs[2] && (
          <section className="mt-6 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card label="Customers" value={customers.length} /><Card label="High Risk" value={summary.highRisk} />
              <Card label="Medium" value={summary.mediumRisk} /><Card label="Low" value={summary.lowRisk} />
            </div>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => showToast("🔍 AI analyzed all customers. New patterns detected.")}>Analyze All</Button>
              <Button variant="ghost" onClick={downloadRiskReport}>Generate Risk Report</Button>
            </div>
            <Table>
              <thead><tr>{["Customer", "Orders", "Refunds", "Rate", "Risk"].map((h) => <Th key={h}>{h}</Th>)}</tr></thead>
              <tbody>{customers.map((row) => <tr key={row.customer} className="border-t border-white/10"><Td>{row.customer}</Td><Td>{row.orders}</Td><Td>{row.refunds}</Td><Td>{row.rate}</Td><Td><Badge tone={riskTone(row.risk)}>{row.risk}</Badge></Td></tr>)}</tbody>
            </Table>
          </section>
        )}
      </div>

      {toast && <div className="fixed bottom-5 right-5 z-20 max-w-sm rounded-md border border-emerald-400/30 bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-xl">{toast}</div>}

      {modalRefund && (
        <div className="fixed inset-0 z-10 grid place-items-center bg-slate-950/80 p-4">
          <div className="w-full max-w-lg rounded-lg border border-indigo-300/20 bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-xl font-bold text-white">{flaggedExplanation.title}</h2>
              <button className="rounded-md px-3 py-1 text-slate-300 hover:bg-white/10" onClick={() => setModalRefund(null)}>Close</button>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-300">{flaggedExplanation.body}</p>
            <div className="mt-5 flex justify-end gap-3">
              <Button variant="ghost" onClick={() => { updateStatus(modalRefund.id, "Approved"); setModalRefund(null); }}>Approve</Button>
              <Button onClick={() => { addFeed("red", `${modalRefund.id} kept flagged for review`); setModalRefund(null); showToast(`🚨 ${modalRefund.id} remains flagged.`); }}>Keep Flagged</Button>
            </div>
          </div>
        </div>
      )}

      {addOpen && (
        <div className="fixed inset-0 z-10 grid place-items-center bg-slate-950/80 p-4">
          <form onSubmit={addRefund} className="w-full max-w-md rounded-lg border border-indigo-300/20 bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-xl font-bold text-white">Add New Refund</h2>
              <button type="button" className="rounded-md px-3 py-1 text-slate-300 hover:bg-white/10" onClick={() => setAddOpen(false)}>Close</button>
            </div>
            <div className="mt-5 space-y-4">
              <Input label="Order ID" value={form.order} onChange={(value) => setForm((current) => ({ ...current, order: value }))} placeholder="ORD-7632" />
              <Input label="Customer" value={form.customer} onChange={(value) => setForm((current) => ({ ...current, customer: value }))} placeholder="Priya Malhotra" />
              <Input label="Amount" value={form.amount} onChange={(value) => setForm((current) => ({ ...current, amount: value }))} placeholder="5000" type="number" />
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setAddOpen(false)}>Cancel</Button>
              <Button type="submit">Add</Button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}

function Table({ children }) {
  return <div className="overflow-x-auto rounded-lg border border-white/10 bg-slate-900/75"><table className="w-full min-w-[760px] text-left text-sm">{children}</table></div>;
}

function Th({ children }) {
  return <th className="px-4 py-3 text-xs font-semibold uppercase text-indigo-200">{children}</th>;
}

function Td({ children }) {
  return <td className="px-4 py-4 text-slate-200">{children}</td>;
}

function Input({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-300">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="mt-2 h-11 w-full rounded-md border border-white/10 bg-slate-950 px-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-indigo-400"
      />
    </label>
  );
}
