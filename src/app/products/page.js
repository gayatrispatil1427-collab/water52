"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Search, Filter, ChevronDown, ArrowRight, Droplets } from "lucide-react";

const productsData = [
  {
    id: "p1",
    name: "NexaPure Grand RO+UV",
    category: "Water Purifiers",
    price: "18,500",
    rating: 4.8,
    reviews: 124,
    features: ["RO+UV+UF+TDS Control", "9L Storage", "Zero Water Wastage"],
    image: "images/water pr.png"
  },
  {
    id: "p2",
    name: "NexaPure Smart UV",
    category: "Water Purifiers",
    price: "12,900",
    rating: 4.5,
    reviews: 89,
    features: ["UV+UF Purification", "7L Storage", "Smart LED Indicators"],
    image: "images/water1.png"
  },
  {
    id: "p3",
    name: "NexaPure Air Max",
    category: "Air Purifiers",
    price: "15,200",
    rating: 4.9,
    reviews: 210,
    features: ["HEPA Filter", "Real-time AQI", "Coverage: 400 sq.ft"],
    image: "images/air.png"
  },
  {
    id: "p4",
    name: "NexaPure Under-Sink RO",
    category: "Water Purifiers",
    price: "22,000",
    rating: 4.7,
    reviews: 56,
    features: ["Compact Design", "High Flow Rate", "Alkaline Filter"],
    image: "images/water2.png"
  },
  {
    id: "p5",
    name: "NexaPure Smart Kettle",
    category: "Kitchen Appliances",
    price: "3,500",
    rating: 4.6,
    reviews: 312,
    features: ["Temp Control", "Keep Warm", "1.7L Capacity"],
    image: "images/KA.png"
  },
  {
    id: "p6",
    name: "NexaPure Fruit & Veg Purifier",
    category: "Kitchen Appliances",
    price: "8,900",
    rating: 4.4,
    reviews: 45,
    features: ["Ozone Tech", "Removes Pesticides", "Timer Setup"],
    image: "images/electric-chopper.png"
  }
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [isSortOpen, setIsSortOpen] = useState(false);

  const categories = ["All", "Water Purifiers", "Air Purifiers", "Kitchen Appliances"];

  // Restore category filter on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = sessionStorage.getItem("nexa_active_category");
      if (saved) {
        setActiveCategory(saved);
      }
    }
  }, []);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("nexa_active_category", cat);
    }
  };

  let filteredProducts = activeCategory === "All"
    ? [...productsData]
    : productsData.filter(p => p.category === activeCategory);

  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filteredProducts = filteredProducts.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.features.some(f => f.toLowerCase().includes(query))
    );
  }

  if (sortOrder === "price-low") {
    filteredProducts.sort((a, b) => parseInt(a.price.replace(/,/g, "")) - parseInt(b.price.replace(/,/g, "")));
  } else if (sortOrder === "price-high") {
    filteredProducts.sort((a, b) => parseInt(b.price.replace(/,/g, "")) - parseInt(a.price.replace(/,/g, "")));
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Page Header Banner */}
      <div
        className="w-full h-[180px] sm:h-[260px] md:h-[340px] lg:h-[400px] relative overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('/images/bannerpro.png')" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 px-6 py-2 md:py-2.5 border border-slate-100 flex flex-col md:flex-row gap-3 items-center justify-between">
          <div className="flex w-full md:w-auto overflow-x-auto hide-scrollbar gap-2 pb-2 md:pb-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-6 py-1 rounded-full font-bold text-sm whitespace-nowrap transition-colors ${activeCategory === cat
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex w-full md:w-auto gap-3">
            <div className="relative w-full md:w-80">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-2xl text-base font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all shadow-inner"
              />
            </div>
            <div className="relative">
              <button 
                onClick={() => setIsSortOpen(!isSortOpen)}
                className="flex items-center justify-center gap-2 px-6 py-1.5 border border-slate-200 rounded-2xl text-slate-700 hover:bg-slate-50 font-bold text-sm transition-colors shadow-sm"
              >
                <Filter className="h-4 w-4" />
                <span className="hidden md:inline">Sort</span>
                <ChevronDown className="h-4 w-4 text-slate-400" />
              </button>

              <AnimatePresence>
                {isSortOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden z-50"
                  >
                    <div className="p-2 space-y-1">
                      <button
                        onClick={() => { setSortOrder(""); setIsSortOpen(false); }}
                        className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${sortOrder === "" ? "bg-blue-50 text-blue-600 font-medium" : "text-slate-600 hover:bg-slate-50"}`}
                      >
                        Default
                      </button>
                      <button
                        onClick={() => { setSortOrder("price-low"); setIsSortOpen(false); }}
                        className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${sortOrder === "price-low" ? "bg-blue-50 text-blue-600 font-medium" : "text-slate-600 hover:bg-slate-50"}`}
                      >
                        Price: Low to High
                      </button>
                      <button
                        onClick={() => { setSortOrder("price-high"); setIsSortOpen(false); }}
                        className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${sortOrder === "price-high" ? "bg-blue-50 text-blue-600 font-medium" : "text-slate-600 hover:bg-slate-50"}`}
                      >
                        Price: High to Low
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, i) => {
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-700 shadow-sm">
                    {product.category}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-slate-900 leading-tight pr-4">
                      <Link href={`/products/${product.id}`} className="hover:text-blue-600 transition-colors">
                        {product.name}
                      </Link>
                    </h3>
                    <div className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded font-bold text-xs">
                      {product.rating} <Star className="h-3 w-3 fill-current" />
                    </div>
                  </div>

                  <ul className="space-y-1.5 mt-3 mb-6">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-slate-600 flex items-center gap-2">
                        <Droplets className="h-3 w-3 text-blue-500" /> {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-500 font-medium mb-0.5">MRP</p>
                      <p className="text-2xl font-bold text-slate-900">₹{product.price}</p>
                    </div>
                    <Link href={`/products/${product.id}`} className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>


    </div>
  );
}

// Temporary star icon since it's not imported at top
function Star(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>
  )
}
