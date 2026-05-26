"use client";

import { motion } from "framer-motion";
import { Award, Users, Globe, ShieldCheck, HeartPulse, Droplets } from "lucide-react";
import Image from "next/image";

export default function About() {
  const stats = [
    { label: "Happy Customers", value: "2M+", icon: Users },
    { label: "Years of Trust", value: "25+", icon: Award },
    { label: "Service Centers", value: "1500+", icon: Globe },
    { label: "Quality Awards", value: "50+", icon: ShieldCheck },
  ];

  const values = [
    {
      title: "Purity First",
      desc: "We never compromise on the quality of water. Our technology ensures 100% safe drinking water.",
      icon: Droplets,
    },
    {
      title: "Health & Wellness",
      desc: "Our mission is to protect families from water-borne diseases and promote healthy living.",
      icon: HeartPulse,
    },
    {
      title: "Innovation",
      desc: "Continuous R&D to bring the most advanced and smart home appliances to your doorstep.",
      icon: Award,
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <div className="bg-slate-900 pt-20 pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/20 blur-3xl rounded-full translate-x-1/3 -translate-y-1/4 z-0" />
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About Us</h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Our journey, our mission, and our unwavering commitment to purity, health, and cutting-edge technology.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 mb-24">
        <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl shadow-slate-200/50 border border-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">
                Pioneering <span className="text-blue-600">Purity</span> for a Healthier World.
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
                NexaPure is India's leading healthcare brand, dedicated to providing technologically advanced water purifiers and home appliances that enhance the quality of life.
              </p>
              <div className="flex items-center gap-4 text-slate-900 font-bold">
                <div className="w-16 h-1 bg-blue-600 rounded-full"></div>
                Est. 1999
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative bg-slate-100">
                <video
                  src="/videos/aboutus.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-blue-900/10 pointer-events-none"></div>
              </div>
              <div className="absolute -bottom-5 -left-2 md:-bottom-8 md:-left-8 bg-white p-3 md:p-6 rounded-xl md:rounded-2xl shadow-xl flex items-center gap-3 md:gap-4 border border-slate-100 z-10">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                  <Award className="h-5 w-5 md:h-6 md:w-6" />
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-bold text-slate-900 leading-none mb-0.5">#1</div>
                  <div className="text-[11px] md:text-sm font-medium text-slate-500 leading-none">Trusted Brand</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center text-slate-900 hover:-translate-y-2 transition-transform duration-300 cursor-pointer"
              >
                <div className="w-16 h-16 mx-auto bg-white shadow-sm rounded-2xl flex items-center justify-center mb-4 border border-blue-100">
                  <stat.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-4xl font-bold mb-2 text-blue-900">{stat.value}</h3>
                <p className="text-blue-700 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Our Core Values</h2>
            <p className="text-lg text-slate-600">
              Everything we do at NexaPure is driven by our commitment to these fundamental principles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {values.map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:-translate-y-2 hover:shadow-xl hover:border-blue-200 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-600 mb-6">
                  <val.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{val.title}</h3>
                <p className="text-slate-600 leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
