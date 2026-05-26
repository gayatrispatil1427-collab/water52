"use client";

import { motion } from "framer-motion";
import { Droplets, Star, Package } from "lucide-react";

const products = [
  { id: "p1", name: "NexaPure Grand RO+UV",       category: "Water Purifiers",      price: "18,500", mrp: "22,500", rating: 4.8, reviews: 124, features: ["RO+UV+UF+TDS Control", "9L Storage", "Zero Water Wastage"], image: "/images/water pr.png" },
  { id: "p2", name: "NexaPure Smart UV",           category: "Water Purifiers",      price: "12,900", mrp: "15,500", rating: 4.5, reviews: 89,  features: ["UV+UF Purification", "7L Storage", "Smart LED Indicators"], image: "/images/water1.png" },
  { id: "p3", name: "NexaPure Air Max",            category: "Air Purifiers",        price: "15,200", mrp: "18,900", rating: 4.9, reviews: 210, features: ["HEPA H13 Filter", "Real-time AQI", "Coverage: 400 sq.ft"], image: "/images/air.png" },
  { id: "p4", name: "NexaPure Under-Sink RO",      category: "Water Purifiers",      price: "22,000", mrp: "26,500", rating: 4.7, reviews: 56,  features: ["Compact Design", "High Flow Rate", "Alkaline Filter"], image: "/images/water2.png" },
  { id: "p5", name: "NexaPure Smart Kettle",       category: "Kitchen Appliances",   price: "3,500",  mrp: "4,500",  rating: 4.6, reviews: 312, features: ["Temp Control", "Keep Warm", "1.7L Capacity"], image: "/images/KA.png" },
  { id: "p6", name: "NexaPure Fruit & Veg Purifier", category: "Kitchen Appliances", price: "8,900", mrp: "11,500", rating: 4.4, reviews: 45,  features: ["Ozone Tech", "Removes Pesticides", "Timer Setup"], image: "/images/electric-chopper.png" },
];

const CAT_COLOR = {
  "Water Purifiers":    "bg-blue-100 text-blue-700",
  "Air Purifiers":      "bg-teal-100 text-teal-700",
  "Kitchen Appliances": "bg-violet-100 text-violet-700",
};

export default function AdminProductsPage() {
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Products Catalog</h2>
          <p className="text-slate-500 text-sm mt-1">{products.length} products listed</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map(c => (
            <span key={c} className={`text-xs font-semibold px-3 py-1.5 rounded-full ${CAT_COLOR[c] || "bg-slate-100 text-slate-600"}`}>{c}</span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {products.map((p, i) => {
          const disc = Math.round((1 - parseFloat(p.price.replace(",","")) / parseFloat(p.mrp.replace(",",""))) * 100);
          return (
            <motion.div key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col group hover:shadow-lg hover:shadow-slate-200/60 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-44 bg-slate-50 overflow-hidden flex items-center justify-center p-4">
                <img src={p.image} alt={p.name} className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3">
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${CAT_COLOR[p.category] || "bg-slate-100 text-slate-600"}`}>{p.category}</span>
                </div>
                <div className="absolute top-3 right-3 bg-green-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
                  -{disc}%
                </div>
              </div>

              {/* Info */}
              <div className="p-5 flex-1 flex flex-col gap-3">
                <div>
                  <p className="text-xs text-slate-400 font-semibold">{p.id.toUpperCase()}</p>
                  <h3 className="font-black text-slate-900 text-base leading-tight mt-0.5">{p.name}</h3>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2 py-1 rounded-lg text-xs font-bold">
                    <Star className="h-3 w-3 fill-current" />{p.rating}
                  </div>
                  <span className="text-slate-400 text-xs">{p.reviews} reviews</span>
                </div>

                <ul className="space-y-1">
                  {p.features.map((f, fi) => (
                    <li key={fi} className="text-xs text-slate-600 flex items-center gap-2">
                      <Droplets className="h-3 w-3 text-blue-400 shrink-0" />{f}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-3 border-t border-slate-100 flex items-end justify-between">
                  <div>
                    <p className="text-slate-400 text-[11px] line-through">₹{p.mrp}</p>
                    <p className="text-slate-900 font-black text-xl">₹{p.price}</p>
                  </div>
                  <a href={`/products/${p.id}`} target="_blank"
                    className="text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-xl transition-colors"
                  >
                    View Page ↗
                  </a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
