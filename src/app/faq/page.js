"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Search, MessageCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

const faqs = [
  {
    category: "Products & Usage",
    questions: [
      {
        q: "How often should I change the RO membrane?",
        a: "Typically, the RO membrane should be changed every 12 to 24 months, depending on the quality of your input water (TDS level) and your daily water consumption. Our smart purifiers will alert you when it's time for a replacement."
      },
      {
        q: "How do I know when it's time to change the filters?",
        a: "NexaPure smart water purifiers come equipped with a Filter Change Indicator. The LED panel will notify you when a filter is nearing the end of its life. You can also track filter health via the NexaPure mobile app."
      },
      {
        q: "Do NexaPure purifiers waste a lot of water?",
        a: "We use advanced Zero Water Wastage Technology in our premium models. Instead of discarding the rejected water, it is collected and can be repurposed for cleaning, gardening, or washing."
      }
    ]
  },
  {
    category: "Installation & Services",
    questions: [
      {
        q: "Do you offer free installation?",
        a: "Yes! We provide complimentary standard installation for all our water and air purifiers across serviceable pin codes in India. Our certified technicians will ensure your product is set up perfectly."
      },
      {
        q: "What is covered under the AMC (Annual Maintenance Contract)?",
        a: "Our Comprehensive AMC covers all periodic maintenance visits, free replacement of consumable filters (Sediment, Carbon, RO Membrane) as per schedule, and zero labor charges for any repairs during the contract period."
      },
      {
        q: "How quickly can I get a technician to visit?",
        a: "We strive to provide same-day or next-day service. Once you book a service request through our website or app, a technician will typically be assigned to visit your home within 24-48 hours."
      }
    ]
  },
  {
    category: "Warranty & Payments",
    questions: [
      {
        q: "What is the warranty period on your products?",
        a: "All NexaPure water and air purifiers come with a standard 1-year comprehensive warranty covering all manufacturing defects and electrical parts. Extended warranty options are also available at the time of purchase."
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept all major Credit/Debit cards, UPI, Net Banking, and popular mobile wallets. We also offer No-Cost EMI options on select credit cards for making your purchase more affordable."
      }
    ]
  }
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState(faqs[0].category);
  const [openIndex, setOpenIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.map(cat => ({
    ...cat,
    questions: cat.questions.filter(
      q => q.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
           q.a.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(cat => cat.questions.length > 0);

  const displayFaqs = searchQuery ? filteredFaqs : faqs.filter(cat => cat.category === activeCategory);

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-24 relative">
      {/* Back Button */}
      <div className="absolute top-8 left-4 sm:left-8 z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors group bg-white/50 px-4 py-2 rounded-full shadow-sm backdrop-blur-md border border-slate-200">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back
        </Link>
      </div>

      {/* Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
            Find answers to common questions about our products, installation process, maintenance, and warranty.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm text-lg transition-all"
            />
          </div>
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {!searchQuery && (
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {faqs.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActiveCategory(cat.category);
                  setOpenIndex(0);
                }}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  activeCategory === cat.category
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        )}

        <div className="space-y-6">
          {displayFaqs.length > 0 ? (
            displayFaqs.map((cat, catIdx) => (
              <div key={catIdx} className="mb-8">
                {searchQuery && (
                  <h3 className="text-xl font-bold text-slate-900 mb-4 ml-2">{cat.category}</h3>
                )}
                <div className="space-y-4">
                  {cat.questions.map((item, qIdx) => {
                    const isOpen = searchQuery ? true : openIndex === qIdx;
                    return (
                      <motion.div
                        key={qIdx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: qIdx * 0.1 }}
                        className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 ${
                          isOpen ? "border-blue-200 shadow-md shadow-blue-900/5" : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <button
                          onClick={() => !searchQuery && setOpenIndex(isOpen ? -1 : qIdx)}
                          className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                        >
                          <span className={`font-bold pr-8 ${isOpen ? "text-blue-600" : "text-slate-900"}`}>
                            {item.q}
                          </span>
                          <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                            isOpen ? "bg-blue-50 text-blue-600" : "bg-slate-50 text-slate-400"
                          }`}>
                            {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                          </div>
                        </button>
                        
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-50 pt-4 mt-2">
                                {item.a}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-100">
              <MessageCircle className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">No results found</h3>
              <p className="text-slate-500">We couldn't find any questions matching your search.</p>
            </div>
          )}
        </div>

        {/* Still Need Help? */}
        <div className="mt-20 bg-blue-600 rounded-3xl p-8 sm:p-12 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Still have questions?</h2>
            <p className="text-blue-100 mb-8 max-w-xl mx-auto">
              If you couldn't find the answer you were looking for, our customer support team is here to help you.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/contact" className="px-8 py-3 bg-white text-blue-600 font-bold rounded-xl hover:bg-slate-50 transition-colors shadow-lg">
                Contact Support
              </Link>
              <Link href="/book-service" className="px-8 py-3 bg-blue-700 text-white font-bold rounded-xl hover:bg-blue-800 transition-colors border border-blue-500">
                Book a Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
