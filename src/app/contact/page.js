"use client";

import { useState } from "react";
import { db } from "@/firebase/config";
import { collection, addDoc } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, MessageSquare, Send, CheckCircle2, AlertCircle } from "lucide-react";

const EMPTY = { name: "", email: "", phone: "", subject: "General Inquiry", message: "" };

export default function Contact() {
  const [form,       setForm]       = useState(EMPTY);
  const [errors,     setErrors]     = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success,    setSuccess]    = useState(false);
  const [serverErr,  setServerErr]  = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    let finalVal = value;
    if (name === "phone") {
      // Keep only digits and slice to exactly 10 characters max
      finalVal = value.replace(/\D/g, "").slice(0, 10);
    }
    setForm(f => ({ ...f, [name]: finalVal }));
    if (errors[name]) setErrors(ex => ({ ...ex, [name]: "" }));
    if (serverErr)    setServerErr("");
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Full name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      e.email = "Enter a valid email address";
    if (!form.phone.trim()) {
      e.phone = "Phone number is required";
    } else if (form.phone.length !== 10) {
      e.phone = "Enter a valid 10-digit number";
    }
    if (!form.message.trim()) e.message = "Please write your message";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setServerErr("");
    try {
      await addDoc(collection(db, "contact_messages"), {
        ...form,
        status: "Unread",
        createdAt: new Date().toISOString(),
      });
      setSuccess(true);
      setForm(EMPTY);
    } catch (err) {
      console.error(err);
      setServerErr("Failed to send message. Please try again.");
    }
    setSubmitting(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Page Header */}
      <div className="bg-slate-900 pt-20 pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/20 blur-3xl rounded-full translate-x-1/3 -translate-y-1/4 z-0" />
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Get in Touch</h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              We're here to help. Reach out to us for any queries about our products, services, or dealership opportunities.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            {[
              { icon: Phone,  title: "Call Us",   details: ["1800 123 4567 (Toll Free)", "+91 98765 43210"],                 bg: "bg-blue-50 text-blue-600" },
              { icon: Mail,   title: "Email Us",  details: ["support@nexapure.com", "sales@nexapure.com"],                   bg: "bg-green-50 text-green-600" },
              { icon: MapPin, title: "Visit Us",  details: ["123 Purification Ave", "Crystal Tech Park, Mumbai - 400001"],  bg: "bg-orange-50 text-orange-600" },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 flex items-start gap-4 hover:-translate-y-2 hover:shadow-2xl hover:border-blue-200 transition-all duration-300 cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${item.bg}`}>
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                  {item.details.map((d, idx) => <p key={idx} className="text-slate-600 text-sm mb-0.5">{d}</p>)}
                </div>
              </motion.div>
            ))}

            {/* Map */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl p-1 shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden h-48 relative group"
            >
              <div className="absolute inset-0 bg-slate-900/5 group-hover:bg-transparent transition-colors z-10 pointer-events-none rounded-2xl"></div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995!3d19.08219785!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1698765432100!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '0.75rem' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="lg:col-span-2 bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-slate-200/50 border border-slate-100"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <MessageSquare className="h-6 w-6 text-blue-600" /> Send us a Message
            </h2>

            {/* Success Banner */}
            <AnimatePresence>
              {success && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-start gap-3"
                >
                  <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-green-800 text-sm">Message sent successfully!</p>
                    <p className="text-green-700 text-xs mt-0.5">We'll get back to you as soon as possible.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Server Error */}
            {serverErr && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                <p className="text-red-700 text-sm font-medium">{serverErr}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Name + Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                  <input name="name" value={form.name} onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-50 border focus:outline-none focus:ring-2 focus:bg-white transition-all text-sm ${errors.name ? "border-red-300 focus:ring-red-500/20" : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500"}`}
                    placeholder="John Doe" />
                  {errors.name && <p className="text-xs text-red-500 mt-1 font-medium">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-50 border focus:outline-none focus:ring-2 focus:bg-white transition-all text-sm ${errors.email ? "border-red-300 focus:ring-red-500/20" : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500"}`}
                    placeholder="john@example.com" />
                  {errors.email && <p className="text-xs text-red-500 mt-1 font-medium">{errors.email}</p>}
                </div>
              </div>

              {/* Phone + Subject */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                  <input name="phone" type="tel" maxLength={10} value={form.phone} onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-50 border focus:outline-none focus:ring-2 focus:bg-white transition-all text-sm ${errors.phone ? "border-red-300 focus:ring-red-500/20" : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500"}`}
                    placeholder="9876543210" />
                  {errors.phone && <p className="text-xs text-red-500 mt-1 font-medium">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Subject</label>
                  <select name="subject" value={form.subject} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all text-sm">
                    <option>General Inquiry</option>
                    <option>Sales & Dealership</option>
                    <option>Product Support</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                <textarea name="message" rows={4} value={form.message} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl bg-slate-50 border focus:outline-none focus:ring-2 focus:bg-white transition-all text-sm resize-none ${errors.message ? "border-red-300 focus:ring-red-500/20" : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500"}`}
                  placeholder="How can we help you?" />
                {errors.message && <p className="text-xs text-red-500 mt-1 font-medium">{errors.message}</p>}
              </div>

              <button type="submit" disabled={submitting}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg shadow-blue-600/20 flex items-center gap-2 transition-all text-sm"
              >
                {submitting
                  ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Sending…</>
                  : <><Send className="h-4 w-4" /> Send Message</>
                }
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
