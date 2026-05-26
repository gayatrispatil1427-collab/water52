"use client";

import { useEffect, useState } from "react";
import { db } from "@/firebase/config";
import { collection, getDocs, doc, updateDoc, query, orderBy } from "firebase/firestore";
import { motion } from "framer-motion";
import { Wrench, Phone, Mail, MapPin, RefreshCw, Search, Calendar, UserCog } from "lucide-react";

const STATUSES = ["Pending", "In Progress", "On the way", "Completed"];
const STATUS_STYLE = {
  Pending:      "bg-amber-100 text-amber-700 border-amber-200",
  "In Progress":"bg-blue-100 text-blue-700 border-blue-200",
  "On the way": "bg-indigo-100 text-indigo-700 border-indigo-200",
  Completed:    "bg-green-100 text-green-700 border-green-200",
};
const TIME_LABEL = { morning: "9 AM–12 PM", afternoon: "12 PM–3 PM", evening: "3 PM–6 PM" };

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState("");
  const [filter,   setFilter]   = useState("All");
  const [updating, setUpdating] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [bookSnap, techSnap] = await Promise.all([
        getDocs(query(collection(db, "bookings"), orderBy("createdAt", "desc"))),
        getDocs(query(collection(db, "technicians"), orderBy("name", "asc")))
      ]);
      setBookings(bookSnap.docs.map(d => {
        const data = d.data();
        return { ...data, docId: d.id, id: data.id || d.id };
      }));
      setTechnicians(techSnap.docs.map(d => ({ id: d.id, ...d.data() })).filter(t => t.active));
    } catch (e) {
      setBookings([]);
      setTechnicians([]);
    }
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const updateStatus = async (docId, status) => {
    setUpdating(docId);
    try {
      await updateDoc(doc(db, "bookings", docId), { status });
      setBookings(prev => prev.map(b => b.docId === docId ? { ...b, status } : b));
    } catch (e) {
      console.error("Error updating booking status:", e);
    }
    setUpdating(null);
  };

  const assignTechnician = async (bookingDocId, techId) => {
    setUpdating(bookingDocId);
    try {
      const tech = technicians.find(t => t.id === techId);
      const updateData = tech 
        ? { assignedTechnicianId: tech.id, assignedTechnicianName: tech.name, status: "In Progress" } 
        : { assignedTechnicianId: null, assignedTechnicianName: null };
      
      await updateDoc(doc(db, "bookings", bookingDocId), updateData);
      setBookings(prev => prev.map(b => b.docId === bookingDocId ? { ...b, ...updateData } : b));
    } catch (e) {
      console.error("Error assigning technician:", e);
    }
    setUpdating(null);
  };

  const filtered = bookings.filter(b => {
    const matchSearch = !search || [b.customerName, b.email, b.phone, b.serviceTitle, b.address].some(v => v?.toLowerCase().includes(search.toLowerCase()));
    const matchFilter = filter === "All" || b.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Service Bookings</h2>
          <p className="text-slate-500 text-sm mt-1">{bookings.length} total service requests</p>
        </div>
        <button onClick={fetchData} className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
          <RefreshCw className="h-4 w-4" /> Refresh
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, phone, service…"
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

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {loading ? (
          [...Array(6)].map((_, i) => <div key={i} className="h-52 bg-white rounded-2xl animate-pulse border border-slate-100" />)
        ) : filtered.length === 0 ? (
          <div className="col-span-full py-20 text-center text-slate-400 bg-white rounded-2xl border border-slate-100">
            <Wrench className="h-14 w-14 mx-auto mb-4 opacity-20" />
            <p className="font-semibold">No bookings found</p>
            <p className="text-sm mt-1">Service requests will appear here once submitted.</p>
          </div>
        ) : filtered.map((bkg, i) => (
          <motion.div key={bkg.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col"
          >
            <div className={`px-5 py-3 flex items-center justify-between border-b ${bkg.priority === "High" ? "bg-red-50 border-red-100" : "bg-slate-50 border-slate-100"}`}>
              <div>
                <p className="text-xs font-bold text-slate-500">Booking ID</p>
                <p className="font-black text-slate-900 text-sm">{bkg.id}</p>
              </div>
              {bkg.priority === "High" && <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">High</span>}
            </div>

            <div className="p-5 flex-1 space-y-3">
              <div>
                <p className="font-black text-slate-900 text-lg leading-tight">{bkg.customerName}</p>
                <p className="text-xs text-blue-600 font-bold mt-0.5">{bkg.serviceTitle}</p>
              </div>
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" /><a href={`tel:${bkg.phone}`} className="hover:text-blue-600 font-medium">{bkg.phone}</a></div>
                <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" /><span className="truncate">{bkg.email}</span></div>
                <div className="flex items-start gap-2"><MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" /><span className="line-clamp-2">{bkg.address}</span></div>
                <div className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-slate-400 shrink-0" /><span>{bkg.preferredDate} · {TIME_LABEL[bkg.preferredTime] || bkg.preferredTime}</span></div>
              </div>
              {bkg.notes && <p className="text-xs text-slate-500 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100 italic">"{bkg.notes}"</p>}
            </div>

            <div className="px-5 pb-5 space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Status</label>
                <select
                  value={bkg.status || "Pending"}
                  disabled={updating === bkg.docId}
                  onChange={e => updateStatus(bkg.docId, e.target.value)}
                  className={`w-full text-sm font-bold px-4 py-2 rounded-xl border cursor-pointer focus:outline-none transition-all disabled:opacity-50 ${STATUS_STYLE[bkg.status] || STATUS_STYLE.Pending}`}
                >
                  {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              
              <div className="pt-2 border-t border-slate-100">
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1 flex items-center gap-1"><UserCog className="h-3 w-3" /> Assign Technician</label>
                <select
                  value={bkg.assignedTechnicianId || ""}
                  disabled={updating === bkg.docId}
                  onChange={e => assignTechnician(bkg.docId, e.target.value)}
                  className="w-full text-sm px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-750 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-50"
                >
                  <option value="">Unassigned</option>
                  {technicians.map(t => <option key={t.id} value={t.id}>{t.name} ({t.specialization})</option>)}
                </select>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
