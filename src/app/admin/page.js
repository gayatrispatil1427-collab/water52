"use client";

import { useEffect, useState } from "react";
import { db } from "@/firebase/config";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { motion } from "framer-motion";
import { MessageSquare, Wrench, Package, TrendingUp, Clock, CheckCircle, AlertCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

const card = (i = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: i * 0.08 },
});

const STATUS_COLORS = {
  Pending:     "bg-amber-100 text-amber-700",
  "In Progress":"bg-blue-100 text-blue-700",
  "On the way":"bg-indigo-100 text-indigo-700",
  Completed:   "bg-green-100 text-green-700",
  Contacted:   "bg-teal-100 text-teal-700",
  Closed:      "bg-slate-200 text-slate-600",
};

export default function AdminDashboard() {
  const [inquiries, setInquiries] = useState([]);
  const [bookings,  setBookings]  = useState([]);
  const [loading,   setLoading]   = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [inqSnap, bkgSnap] = await Promise.all([
          getDocs(query(collection(db, "product_inquiries"), orderBy("date", "desc"), limit(5))),
          getDocs(query(collection(db, "bookings"), orderBy("createdAt", "desc"), limit(5))),
        ]);
        setInquiries(inqSnap.docs.map(d => ({ id: d.id, ...d.data() })));
        setBookings(bkgSnap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch (e) {
        // Collections may be empty — graceful no-op
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const stats = [
    { label: "Total Inquiries",    value: inquiries.length, icon: MessageSquare, color: "from-blue-500 to-blue-600",   shadow: "shadow-blue-500/30" },
    { label: "Service Bookings",   value: bookings.length,  icon: Wrench,        color: "from-violet-500 to-violet-600", shadow: "shadow-violet-500/30" },
    { label: "Products Listed",    value: 6,                icon: Package,       color: "from-emerald-500 to-emerald-600", shadow: "shadow-emerald-500/30" },
    { label: "Pending Actions",    value: [...inquiries, ...bookings].filter(i => i.status === "Pending").length, icon: AlertCircle, color: "from-orange-500 to-orange-600", shadow: "shadow-orange-500/30" },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <motion.div {...card(0)}
        className="rounded-2xl p-6 text-white relative overflow-hidden"
        style={{ background: "linear-gradient(135deg,#1e1b4b 0%,#312e81 50%,#1e3a8a 100%)" }}
      >
        <div className="absolute -right-10 -top-10 w-48 h-48 bg-white/5 rounded-full" />
        <div className="absolute -right-4 bottom-0 w-32 h-32 bg-blue-400/10 rounded-full" />
        <div className="relative z-10">
          <p className="text-blue-200 text-sm font-semibold mb-1">Welcome back 👋</p>
          <h2 className="text-2xl font-black mb-1">NexaPure Admin Dashboard</h2>
          <p className="text-blue-200/70 text-sm">Manage inquiries, service bookings, and your product catalog.</p>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s, i) => (
          <motion.div key={s.label} {...card(i + 1)}
            className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center gap-4"
          >
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} shadow-lg ${s.shadow} flex items-center justify-center shrink-0`}>
              <s.icon className="h-7 w-7 text-white" />
            </div>
            <div>
              <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">{s.label}</p>
              <p className="text-3xl font-black text-slate-900 leading-none mt-1">
                {loading ? <span className="w-10 h-7 bg-slate-100 rounded animate-pulse inline-block" /> : s.value}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Inquiries */}
        <motion.div {...card(5)} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 flex items-center gap-2"><MessageSquare className="h-5 w-5 text-blue-500" /> Recent Inquiries</h3>
            <Link href="/admin/inquiries" className="text-xs text-blue-600 font-semibold hover:underline flex items-center gap-1">
              View All <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          {loading ? (
            <div className="p-6 space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="h-12 bg-slate-100 rounded-xl animate-pulse" />)}</div>
          ) : inquiries.length === 0 ? (
            <div className="p-10 text-center text-slate-400">
              <MessageSquare className="h-10 w-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm font-medium">No inquiries yet</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {inquiries.map(inq => (
                <div key={inq.id} className="px-6 py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{inq.name}</p>
                    <p className="text-xs text-slate-500 truncate max-w-[160px]">{inq.productName}</p>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${STATUS_COLORS[inq.status] || STATUS_COLORS.Pending}`}>
                    {inq.status || "Pending"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Recent Bookings */}
        <motion.div {...card(6)} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 flex items-center gap-2"><Wrench className="h-5 w-5 text-violet-500" /> Recent Bookings</h3>
            <Link href="/admin/bookings" className="text-xs text-blue-600 font-semibold hover:underline flex items-center gap-1">
              View All <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          {loading ? (
            <div className="p-6 space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="h-12 bg-slate-100 rounded-xl animate-pulse" />)}</div>
          ) : bookings.length === 0 ? (
            <div className="p-10 text-center text-slate-400">
              <Wrench className="h-10 w-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm font-medium">No bookings yet</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {bookings.map(bkg => (
                <div key={bkg.id} className="px-6 py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{bkg.customerName}</p>
                    <p className="text-xs text-slate-500">{bkg.serviceTitle}</p>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${STATUS_COLORS[bkg.status] || STATUS_COLORS.Pending}`}>
                    {bkg.status || "Pending"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
