"use client";

import { useEffect, useState } from "react";
import { db } from "@/firebase/config";
import { collection, getDocs, doc, updateDoc, query, orderBy } from "firebase/firestore";
import { motion } from "framer-motion";
import { MessageSquare, Phone, Mail, RefreshCw, Search } from "lucide-react";

const STATUSES = ["Unread", "Read", "Replied"];
const STATUS_STYLE = {
  Unread:  "bg-blue-100 text-blue-700 border-blue-200",
  Read:    "bg-slate-100 text-slate-600 border-slate-200",
  Replied: "bg-green-100 text-green-700 border-green-200",
};

export default function ContactMessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState("");
  const [filter,   setFilter]   = useState("All");
  const [updating, setUpdating] = useState(null);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const snap = await getDocs(query(collection(db, "contact_messages"), orderBy("createdAt", "desc")));
      setMessages(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch {
      setMessages([]);
    }
    setLoading(false);
  };

  useEffect(() => { fetchMessages(); }, []);

  const updateStatus = async (id, status) => {
    setUpdating(id);
    try {
      await updateDoc(doc(db, "contact_messages", id), { status });
      setMessages(prev => prev.map(m => m.id === id ? { ...m, status } : m));
    } catch {}
    setUpdating(null);
  };

  const filtered = messages.filter(m => {
    const matchSearch = !search || [m.name, m.email, m.phone, m.subject, m.message].some(v => v?.toLowerCase().includes(search.toLowerCase()));
    const matchFilter = filter === "All" || m.status === filter;
    return matchSearch && matchFilter;
  });

  const unreadCount = messages.filter(m => m.status === "Unread").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
            Contact Messages
            {unreadCount > 0 && (
              <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">{unreadCount} new</span>
            )}
          </h2>
          <p className="text-slate-500 text-sm mt-1">{messages.length} total messages received</p>
        </div>
        <button onClick={fetchMessages} className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
          <RefreshCw className="h-4 w-4" /> Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, email, subject…"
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
            <p className="font-semibold">No messages found</p>
            <p className="text-sm mt-1">Contact form submissions will appear here.</p>
          </div>
        ) : (
          <div className="w-full overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  {["Sender", "Contact", "Subject", "Message", "Received", "Status"].map(h => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((msg, i) => (
                  <motion.tr key={msg.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                    className={`hover:bg-slate-50 transition-colors ${msg.status === "Unread" ? "bg-blue-50/30" : ""}`}
                  >
                    <td className="px-5 py-4">
                      <p className="font-bold text-slate-900">{msg.name}</p>
                      {msg.status === "Unread" && <span className="text-[10px] font-bold text-blue-600 bg-blue-100 px-1.5 py-0.5 rounded mt-0.5 inline-block">NEW</span>}
                    </td>
                    <td className="px-5 py-4 space-y-1">
                      <a href={`mailto:${msg.email}`} className="flex items-center gap-1 text-blue-600 hover:underline text-xs font-medium"><Mail className="h-3 w-3" />{msg.email}</a>
                      {msg.phone && <a href={`tel:${msg.phone}`} className="flex items-center gap-1 text-slate-500 hover:underline text-xs"><Phone className="h-3 w-3" />{msg.phone}</a>}
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">{msg.subject}</span>
                    </td>
                    <td className="px-5 py-4 max-w-[220px]">
                      <p className="text-xs text-slate-600 line-clamp-2">{msg.message}</p>
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-500 whitespace-nowrap">
                      {msg.createdAt ? new Date(msg.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—"}
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={msg.status || "Unread"}
                        disabled={updating === msg.id}
                        onChange={e => updateStatus(msg.id, e.target.value)}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg border cursor-pointer focus:outline-none disabled:opacity-50 transition-all ${STATUS_STYLE[msg.status] || STATUS_STYLE.Unread}`}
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
