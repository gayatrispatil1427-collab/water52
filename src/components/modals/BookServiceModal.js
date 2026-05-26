"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Toolbox, Droplets, ShieldCheck, Wrench, 
  Calendar, Clock, User, Phone, Mail, MapPin, 
  ChevronRight, ChevronLeft, Sparkles, CheckCircle2, FileText, Settings, CheckCircle
} from "lucide-react";
import { db } from "@/firebase/config";
import { collection, addDoc, getDocs } from "firebase/firestore";

const ICON_MAP = {
  Toolbox: Toolbox,
  Settings: Settings,
  Droplets: Droplets,
  ShieldCheck: ShieldCheck,
  Wrench: Wrench,
  CheckCircle: CheckCircle,
};

const STYLES_POOL = [
  { color: "from-blue-500 to-sky-500",     lightColor: "bg-blue-50 text-blue-600" },
  { color: "from-teal-500 to-cyan-500",     lightColor: "bg-teal-50 text-teal-600" },
  { color: "from-indigo-500 to-purple-500", lightColor: "bg-indigo-50 text-indigo-600" },
  { color: "from-orange-500 to-amber-500", lightColor: "bg-orange-50 text-orange-600" },
  { color: "from-pink-500 to-rose-500",     lightColor: "bg-rose-50 text-rose-600" },
];

export default function BookServiceModal({ isOpen, onClose, inline = false }) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [loading, setLoading] = useState(false);
  const [bookingId, setBookingId] = useState("");
  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    preferredDate: "",
    preferredTime: "morning",
    notes: ""
  });

  const [errors, setErrors] = useState({});
  const [services, setServices] = useState([]);
  const [loadingServices, setLoadingServices] = useState(true);

  useEffect(() => {
    if (isOpen && !inline) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen, inline]);

  useEffect(() => {
    if (!isOpen && !inline) return;
    const load = async () => {
      try {
        const snap = await getDocs(collection(db, "services"));
        const data = snap.docs
          .map(d => ({ id: d.id, ...d.data() }))
          .filter(s => s.active === true)
          .sort((a, b) => (a.order || 0) - (b.order || 0))
          .map((s, idx) => {
            const style = STYLES_POOL[idx % STYLES_POOL.length];
            return {
              id: s.id,
              title: s.title,
              desc: s.description || "",
              price: s.price,
              icon: ICON_MAP[s.icon] || Wrench,
              color: style.color,
              lightColor: style.lightColor
            };
          });
        setServices(data);
      } catch (e) {
        console.error("Error loading services in modal:", e);
        setServices([]);
      }
      setLoadingServices(false);
    };
    load();
  }, [isOpen, inline]);

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setErrors(prev => ({ ...prev, service: "" }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      // Keep only digits and slice to exactly 10 numbers max
      const cleaned = value.replace(/\D/g, "").slice(0, 10);
      setFormData(prev => ({ ...prev, phone: cleaned }));
      if (errors.phone) {
        setErrors(prev => ({ ...prev, phone: "" }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
      if (errors[name]) {
        setErrors(prev => ({ ...prev, [name]: "" }));
      }
    }
  };

  const validateStep1 = () => {
    if (!selectedService) {
      setErrors({ service: "Please select a service before proceeding" });
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (formData.phone.length !== 10) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.address.trim()) newErrors.address = "Service address is required";
    if (!formData.preferredDate) newErrors.preferredDate = "Please choose a preferred date";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep2()) return;

    setLoading(true);
    try {
      const generatedId = `NP-SRV-${Math.floor(10000 + Math.random() * 90000)}`;
      await addDoc(collection(db, "bookings"), {
        id: generatedId,
        customerName: formData.name,
        phone: formData.phone,
        email: formData.email,
        address: formData.address,
        serviceType: selectedService.id,
        serviceTitle: selectedService.title,
        notes: formData.notes,
        preferredDate: formData.preferredDate,
        preferredTime: formData.preferredTime,
        status: "Pending",
        priority: "Medium",
        assignedTechnicianId: null,
        assignedTechnicianName: null,
        createdAt: new Date().toISOString(),
      });
      setBookingId(generatedId);
      setLoading(false);
      setStep(3);
    } catch (err) {
      console.error("Error saving booking:", err);
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setSelectedService(null);
    setFormData({
      name: "",
      phone: "",
      email: "",
      address: "",
      preferredDate: "",
      preferredTime: "morning",
      notes: ""
    });
    setErrors({});
    if (onClose) onClose();
  };

  // Get tomorrow's date string for input min attribute
  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };

  const formContent = (
    <div className="w-full">
      {/* Step Progress */}
      {step < 3 && (
        <div className="flex items-center justify-between mb-8 max-w-md mx-auto">
          <div className="flex flex-col items-center">
            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= 1 ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-500"}`}>1</span>
            <span className="text-xs font-semibold text-slate-500 mt-1">Choose Service</span>
          </div>
          <div className={`flex-1 h-0.5 mx-4 transition-colors ${step >= 2 ? "bg-blue-600" : "bg-slate-200"}`} />
          <div className="flex flex-col items-center">
            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= 2 ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-500"}`}>2</span>
            <span className="text-xs font-semibold text-slate-500 mt-1">Schedule & Contact</span>
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">Select Your Service Category</h3>
            
            {errors.service && (
              <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm rounded-r-xl">
                {errors.service}
              </div>
            )}

            {loadingServices ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-32 bg-slate-50 border border-slate-100 rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : services.length === 0 ? (
              <div className="text-center py-10 bg-slate-50 rounded-2xl border border-slate-100 mb-8">
                <Wrench className="h-10 w-10 text-slate-300 mx-auto mb-2 animate-bounce" />
                <h4 className="font-bold text-slate-800 text-sm">No services listed</h4>
                <p className="text-slate-500 text-xs mt-1">Please try again later.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {services.map((srv) => {
                  const isSelected = selectedService?.id === srv.id;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => handleServiceSelect(srv)}
                      className={`text-left p-5 rounded-2xl border-2 transition-all flex gap-4 ${
                        isSelected 
                          ? "border-blue-600 bg-blue-50/40 shadow-md shadow-blue-600/5 ring-1 ring-blue-600" 
                          : "border-slate-150 bg-white hover:border-slate-350 hover:bg-slate-50/50"
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${srv.lightColor}`}>
                        <srv.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-base">{srv.title}</h4>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{srv.desc}</p>
                        <span className="inline-block mt-3 text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                          {srv.price}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-1.5">
                <FileText className="h-4 w-4 text-slate-400" />
                Additional Issue Description (Optional)
              </label>
              <textarea
                name="notes"
                rows={3}
                placeholder="E.g., Purifier leaking, water tasting different, low flow rate, etc."
                value={formData.notes}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 placeholder-slate-400 text-slate-900 transition-colors text-sm resize-none"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                disabled={!selectedService}
                className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-600/25 transition-all text-sm"
              >
                Continue to Details <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-6 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${selectedService?.lightColor}`}>
                <selectedService.icon className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs text-slate-400">Selected Service</span>
                <h4 className="font-bold text-slate-900 text-sm leading-none mt-0.5">{selectedService?.title}</h4>
              </div>
              <button 
                type="button" 
                onClick={handleBack} 
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 ml-auto bg-white px-2.5 py-1.5 rounded-lg border border-slate-200"
              >
                Change
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                    <User className="h-3.5 w-3.5 text-slate-400" /> Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 text-sm text-slate-950 transition-colors ${
                      errors.name 
                        ? "border-red-300 focus:ring-red-500/20 focus:border-red-500" 
                        : "border-slate-300 focus:ring-blue-500/20 focus:border-blue-600"
                    }`}
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1 font-medium">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5 text-slate-400" /> Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 text-sm text-slate-950 transition-colors ${
                      errors.phone 
                        ? "border-red-300 focus:ring-red-500/20 focus:border-red-500" 
                        : "border-slate-300 focus:ring-blue-500/20 focus:border-blue-600"
                    }`}
                  />
                  {errors.phone && <p className="text-xs text-red-500 mt-1 font-medium">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5 text-slate-400" /> Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 text-sm text-slate-950 transition-colors ${
                    errors.email 
                      ? "border-red-300 focus:ring-red-500/20 focus:border-red-500" 
                      : "border-slate-300 focus:ring-blue-500/20 focus:border-blue-600"
                  }`}
                />
                {errors.email && <p className="text-xs text-red-500 mt-1 font-medium">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" /> Service Address
                </label>
                <input
                  type="text"
                  name="address"
                  placeholder="House No, Building, Street, Area, City"
                  value={formData.address}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 text-sm text-slate-950 transition-colors ${
                    errors.address 
                      ? "border-red-300 focus:ring-red-500/20 focus:border-red-500" 
                      : "border-slate-300 focus:ring-blue-500/20 focus:border-blue-600"
                  }`}
                />
                {errors.address && <p className="text-xs text-red-500 mt-1 font-medium">{errors.address}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" /> Preferred Appointment Date
                  </label>
                  <input
                    type="date"
                    name="preferredDate"
                    min={getMinDate()}
                    value={formData.preferredDate}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 text-sm text-slate-950 transition-colors ${
                      errors.preferredDate 
                        ? "border-red-300 focus:ring-red-500/20 focus:border-red-500" 
                        : "border-slate-300 focus:ring-blue-500/20 focus:border-blue-600"
                    }`}
                  />
                  {errors.preferredDate && <p className="text-xs text-red-500 mt-1 font-medium">{errors.preferredDate}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-slate-400" /> Preferred Time Window
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { val: "morning", label: "AM", time: "9-12" },
                      { val: "afternoon", label: "PM", time: "12-3" },
                      { val: "evening", label: "Eve", time: "3-6" }
                    ].map((slot) => {
                      const isSelected = formData.preferredTime === slot.val;
                      return (
                        <button
                          key={slot.val}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, preferredTime: slot.val }))}
                          className={`py-2 px-1 text-center rounded-xl border transition-colors flex flex-col items-center justify-center ${
                            isSelected 
                              ? "bg-blue-600 text-white border-blue-600 font-bold" 
                              : "bg-white text-slate-600 border-slate-300 hover:bg-slate-50"
                          }`}
                        >
                          <span className="text-xs">{slot.label}</span>
                          <span className="text-[10px] opacity-85">{slot.time}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-5 py-3 border border-slate-350 text-slate-650 hover:bg-slate-50 rounded-xl font-bold flex items-center gap-2 transition-colors text-sm"
                >
                  <ChevronLeft className="h-4 w-4" /> Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition-all text-sm min-w-[140px]"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      Confirm Appointment <Sparkles className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="text-center py-6"
          >
            <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md shadow-green-150">
              <CheckCircle2 className="h-10 w-10 animate-bounce" />
            </div>

            <h3 className="text-3xl font-extrabold text-slate-900 mb-2">Booking Confirmed!</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">
              Thank you for trusting NexaPure. We have scheduled our certified service specialist for your address.
            </p>

            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 max-w-sm mx-auto mb-8 text-left space-y-3">
              <div className="flex justify-between items-center border-b border-slate-200/60 pb-3">
                <span className="text-xs font-semibold text-slate-400">Booking Reference</span>
                <span className="text-sm font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">{bookingId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-400">Service Assigned</span>
                <span className="text-xs font-bold text-slate-800">{selectedService?.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-400">Scheduled For</span>
                <span className="text-xs font-bold text-slate-800">
                  {formData.preferredDate} ({formData.preferredTime === "morning" ? "9 AM - 12 PM" : formData.preferredTime === "afternoon" ? "12 PM - 3 PM" : "3 PM - 6 PM"})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-400">Address</span>
                <span className="text-xs font-bold text-slate-800 truncate max-w-[200px]" title={formData.address}>
                  {formData.address}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 mb-8">
              A support specialist will ring or message you at <span className="font-bold text-slate-700">{formData.phone}</span> shortly.
            </p>

            <button
              type="button"
              onClick={handleReset}
              className="px-8 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold transition-all text-sm shadow-md"
            >
              Done & Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  // If rendering inside a dedicated page inline rather than a pop-up modal
  if (inline) {
    return (
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-xl shadow-slate-200/50">
        <div className="max-w-3xl mx-auto">
          {formContent}
        </div>
      </div>
    );
  }

  // Otherwise, render as a modal with absolute backdrop overlay
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/45 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl relative z-10 overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
          >
            {/* Modal Left Banner Panel */}
            <div className="w-full md:w-80 bg-gradient-to-br from-slate-900 via-blue-950 to-blue-900 text-white p-8 flex flex-col justify-between shrink-0">
              <div>
                <div className="flex items-center gap-2 mb-8">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white text-base">
                    N
                  </div>
                  <span className="font-extrabold text-lg tracking-wider">NEXAPURE</span>
                </div>
                <h2 className="text-2xl font-black mb-3">Service & Repair</h2>
                <p className="text-xs text-blue-200/70 leading-relaxed">
                  Book certified NexaPure engineers at your convenience. All maintenance, repairs, and filter checks are completely logged with genuine warranty.
                </p>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6 space-y-4 hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-blue-400">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-semibold text-slate-200">24-48 Hour Doorstep Help</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-blue-400">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-semibold text-slate-200">Genuine Factory Spares</span>
                </div>
              </div>
            </div>

            {/* Modal Right Form Container */}
            <div className="flex-1 p-6 sm:p-10 overflow-y-auto relative">
              {/* Close Button */}
              {step < 3 && (
                <button
                  type="button"
                  onClick={onClose}
                  className="absolute top-6 right-6 text-slate-450 hover:text-slate-700 hover:bg-slate-100 p-2 rounded-full transition-all"
                  aria-label="Close booking form"
                >
                  <X className="h-5 w-5" />
                </button>
              )}

              {formContent}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
