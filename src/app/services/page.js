"use client";

import { useEffect, useState } from "react";
import { db } from "@/firebase/config";
import { collection, getDocs, addDoc, query, orderBy, where } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { Wrench, ShieldCheck, Clock, CheckCircle, ChevronRight, Settings, Droplets, X, User, Phone, Mail, MapPin, Calendar, FileText, Send, CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";

const ICON_MAP = { Wrench, ShieldCheck, Droplets, Settings, CheckCircle };
const TIME_SLOTS = [
  { val: "morning",   label: "Morning",   time: "9–12 AM" },
  { val: "afternoon", label: "Afternoon", time: "12–3 PM" },
  { val: "evening",   label: "Evening",   time: "3–6 PM" },
];

const EMPTY_FORM = { name: "", phone: "", email: "", address: "", preferredDate: "", preferredTime: "morning", notes: "" };

export default function Services() {
  const [services, setServices] = useState([]);
  const [loadingServices, setLoadingServices] = useState(true);

  // Modal state
  const [selectedService, setSelectedService] = useState(null);
  const [form, setForm]       = useState(EMPTY_FORM);
  const [errors, setErrors]   = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [bookingRef, setBookingRef] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const snap = await getDocs(collection(db, "services"));
        const data = snap.docs
          .map(d => ({ id: d.id, ...d.data() }))
          .filter(s => s.active === true)
          .sort((a, b) => (a.order || 0) - (b.order || 0));
        setServices(data);
      } catch (e) {
        console.error("Error loading services:", e);
        setServices([]);
      }
      setLoadingServices(false);
    };
    load();
  }, []);

  useEffect(() => {
    if (selectedService) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [selectedService]);

  const openModal = (svc) => { setSelectedService(svc); setForm(EMPTY_FORM); setErrors({}); setSuccess(false); setBookingRef(""); };
  const closeModal = () => { setSelectedService(null); setSuccess(false); };

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Full name is required";
    if (!form.phone.trim() || form.phone.length !== 10) e.phone = "Enter a valid 10-digit number";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.address.trim()) e.address = "Service address is required";
    if (!form.preferredDate)  e.preferredDate = "Please select a date";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const getMinDate = () => { const d = new Date(); d.setDate(d.getDate() + 1); return d.toISOString().split("T")[0]; };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const ref = `NP-SRV-${Math.floor(10000 + Math.random() * 90000)}`;
      await addDoc(collection(db, "bookings"), {
        id: ref,
        customerName: form.name,
        phone: form.phone,
        email: form.email,
        address: form.address,
        serviceType: selectedService.id,
        serviceTitle: selectedService.title,
        notes: form.notes,
        preferredDate: form.preferredDate,
        preferredTime: form.preferredTime,
        status: "Pending",
        priority: "Medium",
        assignedTechnicianId: null,
        assignedTechnicianName: null,
        createdAt: new Date().toISOString(),
      });
      setBookingRef(ref);
      setSuccess(true);
    } catch (err) {
      console.error(err);
    }
    setSubmitting(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const val = name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value;
    setForm(f => ({ ...f, [name]: val }));
    if (errors[name]) setErrors(ex => ({ ...ex, [name]: "" }));
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Header */}
      <div 
        className="w-full h-[180px] sm:h-[260px] md:h-[340px] lg:h-[400px] relative overflow-hidden bg-cover"
        style={{ backgroundImage: "url('/images/SER.png')", backgroundPosition: "center 30%" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        {/* Services Grid */}
        {loadingServices ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[...Array(4)].map((_, i) => <div key={i} className="h-48 bg-white rounded-3xl animate-pulse border border-slate-100 shadow-xl" />)}
          </div>
        ) : services.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 max-w-2xl mx-auto">
            <Wrench className="h-14 w-14 text-slate-300 mx-auto mb-4 animate-bounce" />
            <h3 className="text-xl font-bold text-slate-800">Our Services</h3>
            <p className="text-slate-500 text-sm mt-1 max-w-md mx-auto px-4 leading-relaxed">
              We are currently upgrading our list of premium services. Please check back shortly or reach out to our customer support team for assistance!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((svc, i) => {
              const Icon = ICON_MAP[svc.icon] || Wrench;
              return (
                <motion.div key={svc.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col md:flex-row gap-6 items-start hover:-translate-y-2 hover:shadow-2xl hover:border-blue-100 transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
                    <Icon className="h-8 w-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{svc.title}</h3>
                    <p className="text-slate-600 mb-4 leading-relaxed">{svc.description}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-lg text-sm">{svc.price}</span>
                      <button onClick={() => openModal(svc)}
                        className="text-blue-600 font-bold hover:text-blue-700 flex items-center gap-1 transition-colors">
                        Book Now <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Why Choose */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">Why Choose NexaPure Service?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Certified Technicians", desc: "Expert technicians trained directly by NexaPure engineers.", icon: CheckCircle },
              { title: "Genuine Spare Parts",   desc: "100% authentic spare parts with company warranty.",          icon: Settings },
              { title: "Quick Resolution",      desc: "Service delivered at your doorstep within 24-48 hours.",     icon: Clock },
            ].map((f, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 text-center flex flex-col items-center hover:-translate-y-2 hover:shadow-xl hover:border-blue-100 transition-all duration-300">
                <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-4">
                  <f.icon className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">{f.title}</h4>
                <p className="text-sm text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 bg-blue-50 border border-blue-100 rounded-3xl p-10 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200 opacity-20 rounded-full translate-x-1/2 -translate-y-1/2" />
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">Need immediate assistance?</h2>
            <p className="text-blue-700 mb-8 max-w-xl mx-auto">Our support team is available 24/7 to help you with any queries or service requests.</p>
            <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-blue-500 text-white font-bold rounded-full hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20">
              Contact Support
            </Link>
          </div>
        </div>
      </div>

      {/* ── Booking Modal ── */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={closeModal} />

            <motion.div initial={{ opacity: 0, scale: 0.95, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }} transition={{ type: "spring", duration: 0.4 }}
              className="relative bg-white rounded-3xl w-full max-w-lg shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              {!success ? (
                <div className="p-6 sm:p-8">
                  {/* Modal Header */}
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="text-xs text-blue-600 font-bold uppercase tracking-wide">Book a Service</span>
                      <h2 className="text-xl font-bold text-slate-900 mt-1">{selectedService.title}</h2>
                      <span className="text-xs text-slate-500 font-semibold bg-slate-100 px-2 py-0.5 rounded mt-1 inline-block">{selectedService.price}</span>
                    </div>
                    <button onClick={closeModal} className="p-2 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-all">
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5"><User className="h-3.5 w-3.5 text-slate-400" /> Full Name</label>
                      <input name="name" value={form.name} onChange={handleChange} placeholder="Enter your full name"
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-colors ${errors.name ? "border-red-300 focus:ring-red-500/20" : "border-slate-300 focus:ring-blue-500/20 focus:border-blue-500"}`} />
                      {errors.name && <p className="text-xs text-red-500 mt-1 font-medium">{errors.name}</p>}
                    </div>

                    {/* Phone + Email */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5"><Phone className="h-3.5 w-3.5 text-slate-400" /> Phone</label>
                        <input name="phone" type="tel" maxLength={10} value={form.phone} onChange={handleChange} placeholder="10-digit mobile"
                          className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-colors ${errors.phone ? "border-red-300 focus:ring-red-500/20" : "border-slate-300 focus:ring-blue-500/20 focus:border-blue-500"}`} />
                        {errors.phone && <p className="text-xs text-red-500 mt-1 font-medium">{errors.phone}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5"><Mail className="h-3.5 w-3.5 text-slate-400" /> Email</label>
                        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com"
                          className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-colors ${errors.email ? "border-red-300 focus:ring-red-500/20" : "border-slate-300 focus:ring-blue-500/20 focus:border-blue-500"}`} />
                        {errors.email && <p className="text-xs text-red-500 mt-1 font-medium">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Address */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-slate-400" /> Service Address</label>
                      <input name="address" value={form.address} onChange={handleChange} placeholder="House No, Street, Area, City"
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-colors ${errors.address ? "border-red-300 focus:ring-red-500/20" : "border-slate-300 focus:ring-blue-500/20 focus:border-blue-500"}`} />
                      {errors.address && <p className="text-xs text-red-500 mt-1 font-medium">{errors.address}</p>}
                    </div>

                    {/* Date + Time */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-slate-400" /> Preferred Date</label>
                        <input type="date" name="preferredDate" min={getMinDate()} value={form.preferredDate} onChange={handleChange}
                          className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-colors ${errors.preferredDate ? "border-red-300 focus:ring-red-500/20" : "border-slate-300 focus:ring-blue-500/20 focus:border-blue-500"}`} />
                        {errors.preferredDate && <p className="text-xs text-red-500 mt-1 font-medium">{errors.preferredDate}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">Time Slot</label>
                        <div className="grid grid-cols-3 gap-1.5">
                          {TIME_SLOTS.map(s => (
                            <button key={s.val} type="button" onClick={() => setForm(f => ({ ...f, preferredTime: s.val }))}
                              className={`py-2 rounded-xl border text-center transition-colors flex flex-col items-center ${form.preferredTime === s.val ? "bg-blue-600 text-white border-blue-600 font-bold" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}>
                              <span className="text-[11px] font-bold">{s.label}</span>
                              <span className="text-[9px] opacity-75">{s.time}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5"><FileText className="h-3.5 w-3.5 text-slate-400" /> Additional Notes (Optional)</label>
                      <textarea name="notes" rows={3} value={form.notes} onChange={handleChange} placeholder="Describe the issue or any additional details…"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm resize-none transition-colors" />
                    </div>

                    <div className="flex gap-3 pt-2 border-t border-slate-100">
                      <button type="button" onClick={closeModal} className="flex-1 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
                      <button type="submit" disabled={submitting}
                        className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition-all">
                        {submitting ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Send className="h-4 w-4" /> Confirm Booking</>}
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                /* Success State */
                <div className="p-8 text-center space-y-4">
                  <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-md shadow-green-100">
                    <CheckCircle2 className="h-10 w-10 animate-bounce" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-900">Booking Confirmed!</h3>
                    <p className="text-slate-500 text-sm mt-2 max-w-xs mx-auto">
                      Thank you! Our team will contact you shortly to confirm your <strong>{selectedService.title}</strong> appointment.
                    </p>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex justify-between items-center max-w-xs mx-auto">
                    <span className="text-xs font-semibold text-slate-400">Booking Reference</span>
                    <span className="text-sm font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">{bookingRef}</span>
                  </div>
                  <button onClick={closeModal} className="px-8 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-sm transition-all shadow-md">
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
