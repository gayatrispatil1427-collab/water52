"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Check, ShieldCheck, Truck, RotateCcw, Droplets, Zap, Activity, X, Send, User, Phone, Mail, Sparkles, CheckCircle2, FileText, ArrowLeft, Wrench, Receipt } from "lucide-react";
import { db } from "@/firebase/config";
import { collection, addDoc } from "firebase/firestore";

export default function ProductDetails() {
  const { id } = useParams();
  const [activeImage, setActiveImage] = useState(0);

  // Inquiry form states
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [inquirySuccess, setInquirySuccess] = useState(false);
  const [inquiryId, setInquiryId] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [errors, setErrors] = useState({});

  // Full products database for dynamic loading
  const productsDatabase = {
    p1: {
      id: "p1",
      name: "NexaPure Grand RO+UV",
      category: "Water Purifiers",
      price: "18,500",
      mrp: "22,500",
      discount: "18%",
      rating: 4.8,
      reviews: 124,
      description: "The NexaPure Grand RO+UV is our flagship water purifier designed with advanced 7-stage purification technology. It ensures 100% pure, healthy, and tasty drinking water with zero water wastage.",
      features: [
        "RO+UV+UF+TDS Control",
        "9L Storage Capacity",
        "Zero Water Wastage Technology",
        "Alkaline Mineral Cartridge",
        "Smart LED Display",
        "Auto-Flushing System"
      ],
      images: [
        "/images/water pr.png"
      ],
      specs: {
        "Installation Type": "Wall Mount / Table Top",
        "Purification Capacity": "20 Liters/Hour",
        "Body Material": "Food Grade Plastic",
        "Power Consumption": "60W",
        "Warranty": "1 Year Comprehensive + 3 Years AMC Free"
      }
    },
    p2: {
      id: "p2",
      name: "NexaPure Smart UV",
      category: "Water Purifiers",
      price: "12,900",
      mrp: "15,500",
      discount: "17%",
      rating: 4.5,
      reviews: 89,
      description: "The NexaPure Smart UV provides high-speed UV and UF purification for regions with moderate TDS. Compact, energy-efficient, and equipped with smart indicators.",
      features: [
        "UV+UF Purification",
        "7L Storage Capacity",
        "Smart LED Indicators",
        "Food Grade Tank",
        "Ultra Filtration",
        "Low Power Consumption"
      ],
      images: [
        "/images/water1.png"
      ],
      specs: {
        "Installation Type": "Wall Mount",
        "Purification Capacity": "15 Liters/Hour",
        "Body Material": "ABS Plastic",
        "Power Consumption": "36W",
        "Warranty": "1 Year Comprehensive"
      }
    },
    p3: {
      id: "p3",
      name: "NexaPure Air Max",
      category: "Air Purifiers",
      price: "15,200",
      mrp: "18,900",
      discount: "20%",
      rating: 4.9,
      reviews: 210,
      description: "NexaPure Air Max features medical-grade HEPA H13 filtration and real-time AQI tracking. It purifies large living spaces efficiently, eliminating 99.97% of allergens and odors.",
      features: [
        "HEPA H13 Filter",
        "Real-time AQI Display",
        "Coverage: 400 sq.ft",
        "Ultra Quiet Sleep Mode",
        "Activated Carbon Layer",
        "Smart Auto Mode"
      ],
      images: [
        "/images/air.png"
      ],
      specs: {
        "CADR": "350 m³/h",
        "Noise Level": "22-48 dB",
        "Body Material": "Premium ABS",
        "Power Consumption": "45W",
        "Warranty": "2 Years Warranty"
      }
    },
    p4: {
      id: "p4",
      name: "NexaPure Under-Sink RO",
      category: "Water Purifiers",
      price: "22,000",
      mrp: "26,500",
      discount: "17%",
      rating: 4.7,
      reviews: 56,
      description: "Keep your kitchen counters clutter-free with the NexaPure Under-Sink RO. Designed to fit neatly below the sink, it delivers high-performance alkaline purification with a dedicated premium faucet.",
      features: [
        "Space-Saving Design",
        "High Flow Faucet",
        "Alkaline pH Balancer",
        "Heavy Duty RO Membrane",
        "8L Hydrostatic Tank",
        "Leakage Protection Sensor"
      ],
      images: [
        "/images/water2.png"
      ],
      specs: {
        "Installation Type": "Under Sink",
        "Purification Capacity": "25 Liters/Hour",
        "Body Material": "Alloy & Plastic",
        "Power Consumption": "60W",
        "Warranty": "1 Year Warranty"
      }
    },
    p5: {
      id: "p5",
      name: "NexaPure Smart Kettle",
      category: "Kitchen Appliances",
      price: "3,500",
      mrp: "4,500",
      discount: "22%",
      rating: 4.6,
      reviews: 312,
      description: "Boil water to the exact degree with the NexaPure Smart Kettle. Featuring precise temperature control, keep-warm modes, and double-wall thermal insulation for ultimate safety.",
      features: [
        "Digital Temp Control",
        "Keep Warm Function",
        "1.7L Capacity",
        "Double-Wall Cool Touch",
        "304 Stainless Steel",
        "Auto Shut-Off & Dry Boil Protect"
      ],
      images: [
        "/images/KA.png"
      ],
      specs: {
        "Capacity": "1.7 Liters",
        "Heating Element": "Concealed 1500W",
        "Body Material": "Stainless Steel & Matte Finish",
        "Power Consumption": "1500W",
        "Warranty": "1 Year Warranty"
      }
    },
    p6: {
      id: "p6",
      name: "NexaPure Fruit & Veg Purifier",
      category: "Kitchen Appliances",
      price: "8,900",
      mrp: "11,500",
      discount: "22%",
      rating: 4.4,
      reviews: 45,
      description: "Clean your groceries thoroughly with the NexaPure Fruit & Vegetable Purifier. Utilizing advanced ozone disinfection technology, it eliminates pesticides, bacteria, and viruses without using harmful chemicals.",
      features: [
        "Ozone Disinfection Tech",
        "Removes 99% Pesticides",
        "Dynamic Timer Settings",
        "Wall Mountable Design",
        "Sleek Touch Controls",
        "Zero Maintenance"
      ],
      images: [
        "/images/electric-chopper.png"
      ],
      specs: {
        "Ozone Output": "400 mg/h",
        "Timer Range": "10-30 Mins",
        "Body Material": "High Gloss ABS",
        "Power Consumption": "15W",
        "Warranty": "1 Year Warranty"
      }
    }
  };

  const product = productsDatabase[id] || productsDatabase.p1;

  // Initialize pre-filled message once product is loaded
  useState(() => {
    setFormData(prev => ({
      ...prev,
      message: `I am interested in inquiring about the ${product.name}. Please share details and pricing.`
    }));
  });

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

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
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

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const generatedId = `INQ-${Math.floor(10000 + Math.random() * 90000)}`;
      const payload = {
        id: generatedId,
        productName: product.name,
        productId: product.id,
        ...formData,
        date: new Date().toISOString(),
        status: "Pending",
      };
      await addDoc(collection(db, "product_inquiries"), payload);
      setInquiryId(generatedId);
      setLoading(false);
      setInquirySuccess(true);
    } catch (e) {
      console.error("Error saving inquiry:", e);
      setLoading(false);
    }
  };

  const closeInquiryModal = () => {
    setIsInquiryOpen(false);
    setTimeout(() => {
      setInquirySuccess(false);
      setFormData(prev => ({
        ...prev,
        name: "",
        email: "",
        phone: ""
      }));
      setErrors({});
    }, 300);
  };

  return (
    <div className="bg-white min-h-screen pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Back Button & Breadcrumb */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <Link 
            href="/products" 
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-650 hover:text-blue-600 transition-colors group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Products
          </Link>

          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-blue-600">Products</Link>
            <span>/</span>
            <span className="text-slate-900 font-medium">{product.name}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-[4/5] sm:aspect-square bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 flex items-center justify-center p-8 relative">
              <motion.img
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-full object-contain"
              />
              <div className="absolute top-4 left-4 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                Bestseller
              </div>
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-24 h-24 rounded-xl border-2 overflow-hidden flex-shrink-0 transition-colors ${activeImage === i ? "border-blue-600" : "border-slate-100 hover:border-slate-300"
                      }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-2 text-blue-600 font-bold text-sm tracking-wide uppercase">
              {product.category}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded font-bold text-sm">
                {product.rating} ★
              </div>
            </div>

            <div className="flex items-end gap-3 mb-6">
              <span className="text-4xl font-bold text-slate-900">₹{product.price}</span>
              <span className="text-lg text-slate-400 line-through mb-1">₹{product.mrp}</span>
              <span className="text-green-600 font-bold mb-1">({product.discount} OFF)</span>
            </div>

            <p className="text-slate-600 text-lg leading-relaxed mb-8 pb-8 border-b border-slate-100">
              {product.description}
            </p>

            <div className="space-y-6 mb-10">
              <h3 className="font-bold text-slate-900 text-lg">Key Features</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600">
                    <Check className="h-5 w-5 text-blue-500 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button 
                onClick={() => setIsInquiryOpen(true)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-blue-600/20 text-center"
              >
                Inquire Now
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-8">
              <div className="text-center">
                <ShieldCheck className="h-6 w-6 mx-auto text-slate-400 mb-2" />
                <span className="text-xs text-slate-500 font-medium block">1 Year Warranty</span>
              </div>
              <div className="text-center">
                <Wrench className="h-6 w-6 mx-auto text-slate-400 mb-2" />
                <span className="text-xs text-slate-500 font-medium block">Genuine Service</span>
              </div>
              <div className="text-center">
                <Receipt className="h-6 w-6 mx-auto text-slate-400 mb-2" />
                <span className="text-xs text-slate-500 font-medium block">GST & Non-GST Billing</span>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications Section */}
        <div className="mt-24">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">Technical Specifications</h2>
          <div className="bg-slate-50 rounded-3xl border border-slate-100 overflow-hidden">
            {Object.entries(product.specs).map(([key, value], i) => (
              <div key={key} className={`flex flex-col sm:flex-row sm:items-center px-6 py-4 ${i !== 0 ? 'border-t border-slate-100' : ''}`}>
                <div className="w-1/3 font-bold text-slate-700">{key}</div>
                <div className="w-2/3 text-slate-600 mt-1 sm:mt-0">{value}</div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Product Inquiry Modal Overlay */}
      <AnimatePresence>
        {isInquiryOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeInquiryModal}
              className="absolute inset-0 bg-slate-950/45 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="bg-white rounded-3xl w-full max-w-lg shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="p-6 sm:p-8">
                {/* Header */}
                {!inquirySuccess && (
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="text-xs text-blue-600 font-bold uppercase tracking-wide">Product Inquiry</span>
                      <h2 className="text-xl font-bold text-slate-900 mt-1">Inquire About {product.name}</h2>
                    </div>
                    <button 
                      onClick={closeInquiryModal}
                      className="text-slate-450 hover:text-slate-700 hover:bg-slate-100 p-1.5 rounded-full transition-all"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                )}

                {/* Form */}
                {!inquirySuccess ? (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 text-slate-400" /> Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 text-sm text-slate-950 transition-colors ${
                          errors.name 
                            ? "border-red-300 focus:ring-red-500/20 focus:border-red-500" 
                            : "border-slate-300 focus:ring-blue-500/20 focus:border-blue-600"
                        }`}
                      />
                      {errors.name && <p className="text-xs text-red-500 mt-1 font-medium">{errors.name}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
                          <Phone className="h-3.5 w-3.5 text-slate-400" /> Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          maxLength={10}
                          placeholder="10-digit mobile"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 text-sm text-slate-950 transition-colors ${
                            errors.phone 
                              ? "border-red-300 focus:ring-red-500/20 focus:border-red-500" 
                              : "border-slate-300 focus:ring-blue-500/20 focus:border-blue-600"
                          }`}
                        />
                        {errors.phone && <p className="text-xs text-red-500 mt-1 font-medium">{errors.phone}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
                          <Mail className="h-3.5 w-3.5 text-slate-400" /> Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          placeholder="name@example.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 text-sm text-slate-950 transition-colors ${
                            errors.email 
                              ? "border-red-300 focus:ring-red-500/20 focus:border-red-500" 
                              : "border-slate-300 focus:ring-blue-500/20 focus:border-blue-600"
                          }`}
                        />
                        {errors.email && <p className="text-xs text-red-500 mt-1 font-medium">{errors.email}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5 text-slate-400" /> Inquiry Message
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        placeholder="Write your inquiry here..."
                        value={formData.message}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 placeholder-slate-400 text-slate-900 transition-colors text-sm resize-none"
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={closeInquiryModal}
                        className="px-5 py-2.5 border border-slate-300 text-slate-755 hover:bg-slate-50 rounded-xl font-bold transition-all text-sm"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition-all text-sm min-w-[120px]"
                      >
                        {loading ? (
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <>
                            Send Inquiry <Send className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="text-center py-6">
                    <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md shadow-green-150">
                      <CheckCircle2 className="h-8 w-8 animate-bounce" />
                    </div>

                    <h3 className="text-2xl font-black text-slate-900 mb-2">Inquiry Submitted!</h3>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto mb-6 leading-relaxed">
                      We have successfully logged your inquiry for the <strong>{product.name}</strong>. Our solutions manager will contact you shortly.
                    </p>

                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 max-w-xs mx-auto mb-6 text-left flex justify-between items-center">
                      <span className="text-xs font-semibold text-slate-400">Inquiry ID</span>
                      <span className="text-xs font-bold text-blue-650 bg-blue-50 px-2 py-0.5 rounded-lg">{inquiryId}</span>
                    </div>

                    <button
                      type="button"
                      onClick={closeInquiryModal}
                      className="px-8 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold transition-all text-sm shadow-md"
                    >
                      Close
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
