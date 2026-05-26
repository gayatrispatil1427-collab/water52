"use client";

import { useEffect, useState } from "react";
import { db } from "@/firebase/config";
import { collection, getDocs, doc, updateDoc, query, orderBy } from "firebase/firestore";
import { motion } from "framer-motion";
import { MessageSquare, Phone, Mail, RefreshCw, Search } from "lucide-react";

const STATUSES = ["Pending", "Contacted", "Closed"];
const STATUS_STYLE = {
  Pending:   "bg-amber-100 text-amber-700 border-amber-200",
  Contacted: "bg-teal-100 text-teal-700 border-teal-200",
  Closed:    "bg-slate-200 text-slate-600 border-slate-300",
};

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [search,    setSearch]    = useState("");
  const [filter,    setFilter]    = useState("All");
  const [updating,  setUpdating]  = useState(null);

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const snap = await getDocs(query(collection(db, "product_inquiries"), orderBy("date", "desc")));
      setInquiries(snap.docs.map(d => {
        const data = d.data();
        return { ...data, docId: d.id, id: data.id || d.id };
      }));
    } catch (e) {
      setInquiries([]);
    }
    setLoading(false);
  };

  useEffect(() => { fetchInquiries(); }, []);

  const updateStatus = async (docId, status) => {
    setUpdating(docId);
    try {
      await updateDoc(doc(db, "product_inquiries", docId), { status });
      setInquiries(prev => prev.map(i => i.docId === docId ? { ...i, status } : i));
    } catch (e) {
      console.error("Error updating status:", e);
    }
    setUpdating(null);
  };

  const filtered = inquiries.filter(i => {
    const matchSearch = !search || [i.name, i.email, i.phone, i.productName].some(v => v?.toLowerCase().includes(search.toLowerCase()));
    const matchFilter = filter === "All" || i.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Product Inquiries</h2>
          <p className="text-slate-500 text-sm mt-1">{inquiries.length} total inquiries received</p>
        </div>
        <button onClick={fetchInquiries} className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
          <RefreshCw className="h-4 w-4" /> Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, email, phone…"
            className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {["All", ...STATUSES].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors border ${
                filter === s ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/20" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
            >{s}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {loading ? (
          <div className="p-8 space-y-4">{[...Array(5)].map((_, i) => <div key={i} className="h-16 bg-slate-100 rounded-xl animate-pulse" />)}</div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center text-slate-400">
            <MessageSquare className="h-14 w-14 mx-auto mb-4 opacity-20" />
            <p className="font-semibold">No inquiries found</p>
            <p className="text-sm mt-1">They will appear here once customers submit product inquiries.</p>
          </div>
        ) : (
          <div className="w-full overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  {["Customer", "Product", "Contact", "Message", "Date", "Status"].map(h => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((inq, i) => (
                  <motion.tr key={inq.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <p className="font-bold text-slate-900">{inq.name}</p>
                      <p className="text-xs text-slate-400 mt-0.5">ID: {inq.id}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-700 max-w-[140px] truncate">{inq.productName}</p>
                      <p className="text-xs text-slate-400">{inq.productId}</p>
                    </td>
                    <td className="px-5 py-4 space-y-1">
                      <a href={`tel:${inq.phone}`} className="flex items-center gap-1 text-blue-600 hover:underline text-xs font-medium"><Phone className="h-3 w-3" />{inq.phone}</a>
                      <a href={`mailto:${inq.email}`} className="flex items-center gap-1 text-slate-500 hover:underline text-xs"><Mail className="h-3 w-3" />{inq.email}</a>
                    </td>
                    <td className="px-5 py-4 max-w-[180px]">
                      <p className="text-slate-600 text-xs line-clamp-2">{inq.message}</p>
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-500 whitespace-nowrap">
                      {inq.date ? new Date(inq.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—"}
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={inq.status || "Pending"}
                        disabled={updating === inq.docId}
                        onChange={e => updateStatus(inq.docId, e.target.value)}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg border cursor-pointer focus:outline-none transition-all disabled:opacity-50 ${STATUS_STYLE[inq.status] || STATUS_STYLE.Pending}`}
                      >
                        {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
