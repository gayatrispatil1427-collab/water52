"use client";

import BookServiceModal from "@/components/modals/BookServiceModal";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, ShieldCheck, Clock, CheckCircle } from "lucide-react";

export default function BookServicePage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Header Banner */}
      <div className="bg-slate-900 pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Decorative Blur */}
        <div className="absolute top-0 left-0 w-1/2 h-full bg-blue-600/10 blur-3xl rounded-full -translate-x-1/3 -translate-y-1/4 z-0"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 text-slate-400 text-xs font-semibold mb-4">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-650" />
              <span className="text-blue-400">Book a Service</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Schedule a Service</h1>
            <p className="text-sm sm:text-base text-slate-350 max-w-xl mx-auto leading-relaxed">
              Register standard inspections, filter updates, or professional repair visits online. Our technicians resolve queries within 24-48 hours.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Form Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* Inline BookService Form */}
          <BookServiceModal isOpen={true} inline={true} />
        </motion.div>

        {/* Benefits Quick Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 text-center">
          {[
            { title: "Nexa-Certified Pros", desc: "Every engineer is factory trained directly by NexaPure.", icon: ShieldCheck, color: "text-blue-600 bg-blue-50" },
            { title: "Doorstep Support", desc: "Quick appointment slots booked entirely around your day.", icon: Clock, color: "text-indigo-600 bg-indigo-50" },
            { title: "Genuine Spares & Parts", desc: "All replacement spares include a solid company warranty.", icon: CheckCircle, color: "text-green-600 bg-green-50" }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + (i * 0.1) }}
              className="bg-white rounded-2xl p-6 border border-slate-150 shadow-sm flex flex-col items-center"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${item.color}`}>
                <item.icon className="h-6 w-6" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-1.5">{item.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
