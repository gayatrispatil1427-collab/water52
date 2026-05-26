"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck, Droplets, Zap, ChevronRight, Star } from "lucide-react";
import BookServiceModal from "@/components/modals/BookServiceModal";

const heroImages = [
  "images/boyfather.png",
  "images/boymom.png",
  "images/didi.png"
];

export default function Home() {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const router = useRouter();

  const handleCategoryClick = (categoryTitle) => {
    sessionStorage.setItem("nexa_active_category", categoryTitle);
    router.push("/products");
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImgIndex((prev) => (prev + 1) % heroImages.length);
    }, 3500); // Slide every 3.5 seconds
    return () => clearInterval(timer);
  }, []);
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row md:items-center min-h-screen bg-white md:bg-black overflow-hidden">
        {/* Animated Sliding Banner Images */}
        <div className="relative md:absolute top-0 left-0 right-0 w-full h-[40vh] md:h-full z-0 overflow-hidden shrink-0">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={currentImgIndex}
              src={heroImages[currentImgIndex]}
              initial={{ opacity: 0, x: 50, scale: 1.05 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -50, scale: 0.95 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover object-center"
              alt="Hero Banner"
            />
          </AnimatePresence>
          {/* Subtle gradient to blend image into background on mobile, and standard gradient for desktop */}
          <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-black via-black/60 to-transparent z-10" />
          
          {/* Mobile Image Overlay Dots */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 md:hidden z-20">
            {heroImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentImgIndex(i)}
                className={`h-2 rounded-full transition-all duration-500 ${i === currentImgIndex ? 'w-8 bg-white backdrop-blur-md' : 'w-2 bg-white/50'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-4 pb-16 md:pt-28 md:pb-12 text-center md:text-left flex flex-col items-center md:items-start -mt-2 md:mt-0">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-2xl flex flex-col items-center md:items-start"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full md:bg-white/10 bg-blue-50 md:backdrop-blur-md md:border border border-blue-100 md:border-white/20 shadow-sm text-slate-900 md:text-blue-300 mb-5 font-bold text-sm sm:text-base tracking-wide">
              <Droplets className="h-5 w-5 text-blue-400 md:text-blue-400" />
              <span>Next Generation Purification</span>
            </motion.div>
            <motion.h1 variants={fadeIn} className="text-5xl sm:text-6xl md:text-7xl font-black text-black md:text-white leading-tight mb-4 md:mb-6 tracking-tight text-center md:text-left">
              Pure Water. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700 md:from-blue-400 md:to-blue-200">
                Better Life.
              </span>
            </motion.h1>
            <motion.p variants={fadeIn} className="text-lg sm:text-xl md:text-xl text-black md:text-slate-200 mb-8 md:mb-10 leading-relaxed max-w-lg md:mx-0 font-bold md:font-medium text-center md:text-left">
              Experience the pinnacle of water purification technology. Our advanced RO + UV + UF systems ensure every drop you drink is 100% pure, healthy, and mineral-rich.
            </motion.p>
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 w-full md:w-auto justify-center md:justify-start">
              <Link href="/products" className="w-full sm:w-auto justify-center px-8 py-4 bg-blue-500 hover:bg-blue-600 md:bg-white/10 md:hover:bg-white/20 text-white rounded-full font-semibold md:backdrop-blur-md transition-all md:border md:border-white/20 flex items-center gap-2 shadow-md md:shadow-none">
                Explore Products <ArrowRight className="h-5 w-5" />
              </Link>
              <button
                onClick={() => setIsBookingOpen(true)}
                className="w-full sm:w-auto px-8 py-4 bg-white md:bg-white/10 hover:bg-slate-50 md:hover:bg-white/20 text-blue-500 md:text-white rounded-full font-semibold md:backdrop-blur-md transition-all border border-blue-200 md:border-white/20 shadow-sm md:shadow-none"
              >
                Book a Service
              </button>
            </motion.div>

            {/* Desktop Slider Dots Indicator */}
            <motion.div variants={fadeIn} className="hidden md:flex gap-2 mt-12">
              {heroImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImgIndex(i)}
                  className={`h-2 rounded-full transition-all duration-500 ${i === currentImgIndex ? 'w-8 bg-white/20 backdrop-blur-md border border-white/30' : 'w-2 bg-white/30'}`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn} className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Explore Our Categories</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Discover our range of premium home appliances designed to elevate your everyday living.</p>
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { title: "Water Purifiers", desc: "Advanced RO & UV Technology", video: "/videos/HP 1.mp4" },
              { title: "Air Purifiers", desc: "Breathe Clean, Fresh Air", video: "/videos/HM 2.mp4" },
              { title: "Kitchen Appliances", desc: "Smart Cooking Solutions", video: "/videos/HP 3.mp4" }
            ].map((cat, i) => (
              <motion.div 
                key={i} 
                variants={fadeIn} 
                onClick={() => handleCategoryClick(cat.title)}
                className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-lg"
              >
                <div className="aspect-[4/3] w-full relative bg-slate-900">
                  <video 
                    src={cat.video} 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <h3 className="text-2xl font-bold text-white mb-2">{cat.title}</h3>
                  <p className="text-slate-300 mb-4">{cat.desc}</p>
                  <div className="flex items-center text-blue-400 font-medium group-hover:text-blue-300 transition-colors">
                    View Range <ChevronRight className="h-5 w-5 ml-1" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Why Millions Trust NexaPure</h2>
              <p className="text-slate-600 mb-8 text-lg leading-relaxed">
                We combine cutting-edge technology with uncompromised quality to deliver products that protect your family's health and wellness. Our commitment to excellence has made us the preferred choice across the nation.
              </p>
              <div className="space-y-6">
                {[
                  { icon: ShieldCheck, title: "100% Pure & Safe", desc: "Multi-stage purification process removes all harmful impurities." },
                  { icon: Zap, title: "Smart Technology", desc: "IoT enabled devices that you can monitor from your smartphone." },
                  { icon: Star, title: "Award Winning Service", desc: "24/7 customer support and rapid service resolution." }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-1">{feature.title}</h4>
                      <p className="text-slate-600">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative z-10 bg-white flex items-center justify-center">
                {/* 3D Video of Purifier */}
                <video
                  src="/videos/3d-purifier.mp4..mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50 z-0"></div>
              <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-blue-200 rounded-full blur-3xl opacity-50 z-0"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Need a Repair or Maintenance?</h2>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
              Our expert technicians are just a click away. Book a service request today and ensure your appliances run flawlessly.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="px-8 py-4 bg-slate-900 text-white hover:bg-slate-800 rounded-full font-bold transition-all shadow-xl text-lg"
              >
                Book a Service Now
              </button>
              <Link href="/contact" className="px-8 py-4 bg-slate-900 text-white hover:bg-slate-800 rounded-full font-bold transition-all shadow-xl text-lg">
                Contact Support
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Book Service Modal Overlay */}
      <BookServiceModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}
