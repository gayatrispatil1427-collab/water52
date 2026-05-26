"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { techAuth as auth, techDb as db } from "@/firebase/config";
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";
import { collection, getDocs, doc, updateDoc, query, where, orderBy } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, Lock, LogOut, CheckCircle2, Wrench, Phone, Mail, 
  MapPin, Calendar, Clock, AlertCircle, Loader2, Sparkles, 
  Check, Play, ClipboardList, ShieldAlert, Award
} from "lucide-react";

// Wrap search params in a Suspense boundary for NextJS compilation
function TechnicianPageContent() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [techProfile, setTechProfile] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loadingData, setLoadingData] = useState(false);
  const [actionLoading, setActionLoading] = useState(null);
  const [activeTab, setActiveTab] = useState("active"); // active, completed

  // Monitor Firebase Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        await fetchTechnicianProfile(currentUser.email);
      } else {
        setUser(null);
        setTechProfile(null);
        setBookings([]);
        router.replace("/login");
      }
    });
    return () => unsubscribe();
  }, [router]);

  // Fetch Profile from Firestore
  const fetchTechnicianProfile = async (userEmail) => {
    setLoadingData(true);
    try {
      const q = query(collection(db, "technicians"), where("email", "==", userEmail));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const profile = { id: snap.docs[0].id, ...snap.docs[0].data() };
        if (profile.active) {
          setTechProfile(profile);
          await fetchAssignedBookings(profile.id);
        } else {
          await signOut(auth);
          router.replace("/login");
        }
      } else {
        // Not a technician, so they are the Admin!
        // Instantly sign them out of techAuth to prevent session conflict and redirect to Admin panel!
        await signOut(auth);
        router.replace("/admin");
      }
    } catch (e) {
      console.error(e);
    }
    setLoadingData(false);
  };

  // Fetch Assigned Bookings
  const fetchAssignedBookings = async (techId) => {
    try {
      const q = query(
        collection(db, "bookings"),
        where("assignedTechnicianId", "==", techId)
      );
      const snap = await getDocs(q);
      const loaded = snap.docs.map(d => {
        const data = d.data();
        return { ...data, docId: d.id, id: data.id || d.id };
      });
      // Sort in memory by createdAt desc
      loaded.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      setBookings(loaded);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  // Handle Sign out
  const handleSignOut = async () => {
    await signOut(auth);
    router.replace("/login");
  };

  // Start a job
  const handleStartJob = async (bookingDocId) => {
    setActionLoading(bookingDocId);
    try {
      await updateDoc(doc(db, "bookings", bookingDocId), { status: "In Progress" });
      setBookings(prev => prev.map(b => b.docId === bookingDocId ? { ...b, status: "In Progress" } : b));
    } catch (err) {
      console.error("Error starting service:", err);
    }
    setActionLoading(null);
  };

  // Complete a job
  const handleCompleteJob = async (bookingDocId) => {
    setActionLoading(bookingDocId);
    try {
      await updateDoc(doc(db, "bookings", bookingDocId), { status: "Completed" });
      setBookings(prev => prev.map(b => b.docId === bookingDocId ? { ...b, status: "Completed" } : b));
    } catch (err) {
      console.error("Error completing service:", err);
    }
    setActionLoading(null);
  };

  // Separate active and completed tasks
  const activeTasks = bookings.filter(b => b.status !== "Completed");
  const completedTasks = bookings.filter(b => b.status === "Completed");

  const TIME_LABEL = { morning: "9 AM–12 PM", afternoon: "12 PM–3 PM", evening: "3 PM–6 PM" };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 flex flex-col selection:bg-blue-600 selection:text-white relative">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />
      </div>

      {/* 1. Loader while validating session */}
      {!user || !techProfile ? (
        <div className="flex-1 flex items-center justify-center p-4 relative z-10 py-24">
          <div className="text-center space-y-4">
            <Loader2 className="h-10 w-10 animate-spin text-blue-650 mx-auto" />
            <p className="text-slate-500 text-sm font-semibold">Verifying secure session...</p>
          </div>
        </div>
      ) : (
        /* 2. Main Technician Portal View */
        <div className="flex-1 flex flex-col relative z-10">
          
          {/* Header Navbar */}
          <header className="bg-white/80 border-b border-slate-200/80 backdrop-blur-md sticky top-0 z-40">
            <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center font-bold text-white shadow shadow-blue-600/10">
                  N
                </div>
                <div>
                  <h1 className="font-extrabold text-sm text-slate-900 leading-tight">NexaPure Portal</h1>
                  <span className="text-[10px] text-blue-600 font-bold tracking-widest uppercase">Field Engineer</span>
                </div>
              </div>
              
              <button 
                onClick={handleSignOut}
                className="flex items-center gap-2 px-3.5 py-2 border border-slate-250 hover:border-red-500/30 text-slate-600 hover:text-red-500 bg-slate-50 rounded-xl text-xs font-bold transition-all"
              >
                Sign Out <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          </header>

          {/* Body Content */}
          <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8 space-y-8">
            
            {/* Profile Overview Card */}
            <motion.div 
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-white via-white to-blue-50/15 border border-slate-200 rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-blue-50 border-2 border-blue-100 flex items-center justify-center text-blue-600 text-2xl font-black shadow-sm">
                  {techProfile.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    {techProfile.name}
                  </h2>
                  <div className="flex gap-2 flex-wrap items-center mt-1">
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {techProfile.specialization}
                    </span>
                    <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2.5 py-0.5 rounded-full tracking-wide flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Active Duty
                    </span>
                  </div>
                </div>
              </div>

              {/* Stats overview boxes */}
              <div className="flex gap-3">
                <div className="bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3 text-center shrink-0 min-w-[100px] shadow-sm">
                  <span className="text-2xl font-black text-amber-550">{activeTasks.length}</span>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">Assigned</p>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3 text-center shrink-0 min-w-[100px] shadow-sm">
                  <span className="text-2xl font-black text-green-600">{completedTasks.length}</span>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">Completed</p>
                </div>
              </div>
            </motion.div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-slate-200">
              <button 
                onClick={() => setActiveTab("active")}
                className={`px-5 py-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === "active" 
                    ? "border-blue-600 text-blue-600 bg-blue-50/30 font-black" 
                    : "border-transparent text-slate-400 hover:text-slate-600"
                }`}
              >
                <ClipboardList className="h-4 w-4" /> Active Work ({activeTasks.length})
              </button>
              <button 
                onClick={() => setActiveTab("completed")}
                className={`px-5 py-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === "completed" 
                    ? "border-blue-600 text-blue-600 bg-blue-50/30 font-black" 
                    : "border-transparent text-slate-400 hover:text-slate-600"
                }`}
              >
                <CheckCircle2 className="h-4 w-4" /> History ({completedTasks.length})
              </button>
            </div>

            {/* Tasks Panel */}
            <div className="space-y-5">
              {loadingData ? (
                // Loading shimmers
                [...Array(3)].map((_, i) => (
                  <div key={i} className="h-48 bg-white border border-slate-200 rounded-3xl animate-pulse" />
                ))
              ) : (
                <AnimatePresence mode="wait">
                  {activeTab === "active" ? (
                    // 2a. Active tasks list
                    activeTasks.length === 0 ? (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="bg-white border border-slate-200 rounded-3xl py-16 text-center text-slate-400 shadow-sm"
                      >
                        <Award className="h-12 w-12 text-slate-350 mx-auto mb-3 animate-bounce" />
                        <h4 className="font-bold text-slate-700 text-sm">All cleared up!</h4>
                        <p className="text-xs text-slate-500 mt-1">No bookings are currently assigned to you. Take a break!</p>
                      </motion.div>
                    ) : (
                      activeTasks.map((task, i) => (
                        <motion.div 
                          key={task.docId}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col gap-5 hover:border-slate-300 transition-colors shadow-sm"
                        >
                          {/* Booking header badge */}
                          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Booking Reference</span>
                              <span className="text-sm font-black text-slate-900">{task.id}</span>
                            </div>
                            <div className="flex gap-2">
                              {task.status === "In Progress" ? (
                                <span className="bg-blue-50 text-blue-600 border border-blue-100 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
                                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-ping" /> In Progress
                                </span>
                              ) : (
                                <span className="bg-amber-50 text-amber-600 border border-amber-100 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5">
                                  ● Pending Assignment
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Customer & Address Details */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-3">
                              <div>
                                <h3 className="font-bold text-slate-900 text-base leading-snug">{task.customerName}</h3>
                                <p className="text-xs text-blue-600 font-bold mt-0.5">{task.serviceTitle}</p>
                              </div>
                              <div className="space-y-1.5 text-xs text-slate-650">
                                <a href={`tel:${task.phone}`} className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors">
                                  <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                                  <span>{task.phone}</span>
                                </a>
                                <a href={`mailto:${task.email}`} className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors truncate">
                                  <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                                  <span className="truncate">{task.email}</span>
                                </a>
                              </div>
                            </div>

                            <div className="space-y-3">
                              <div className="flex items-start gap-2 text-xs text-slate-700">
                                <MapPin className="h-4 w-4 text-slate-405 shrink-0 mt-0.5" />
                                <div>
                                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Address</span>
                                  <span className="leading-relaxed text-slate-600">{task.address}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 text-xs text-slate-700">
                                <Calendar className="h-4 w-4 text-slate-405 shrink-0" />
                                <div>
                                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Schedule Target</span>
                                  <span className="font-semibold text-slate-600">{task.preferredDate} · {TIME_LABEL[task.preferredTime] || task.preferredTime}</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {task.notes && (
                            <div className="bg-slate-50 rounded-xl px-4 py-3 border border-slate-100 text-xs text-slate-500 leading-relaxed italic">
                              "{task.notes}"
                            </div>
                          )}

                          {/* Completion & progress triggers */}
                          <div className="flex gap-3 pt-3 border-t border-slate-100">
                            {task.status !== "In Progress" ? (
                              <button 
                                onClick={() => handleStartJob(task.docId)}
                                disabled={actionLoading !== null}
                                className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-sm shadow-blue-650/10"
                              >
                                {actionLoading === task.docId ? (
                                  <Loader2 className="h-4 w-4 animate-spin text-white" />
                                ) : (
                                  <>
                                    <Play className="h-3.5 w-3.5 fill-current" /> Start Job Operation
                                  </>
                                )}
                              </button>
                            ) : (
                              <button 
                                onClick={() => handleCompleteJob(task.docId)}
                                disabled={actionLoading !== null}
                                className="flex-1 py-3 bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-sm shadow-green-650/10"
                              >
                                {actionLoading === task.docId ? (
                                  <Loader2 className="h-4 w-4 animate-spin text-white" />
                                ) : (
                                  <>
                                    <Check className="h-4 w-4" /> Complete & Close Booking
                                  </>
                                )}
                              </button>
                            )}
                          </div>
                        </motion.div>
                      ))
                    )
                  ) : (
                    // 2b. Completed tasks list
                    completedTasks.length === 0 ? (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="bg-white border border-slate-200 rounded-3xl py-16 text-center text-slate-400 shadow-sm"
                      >
                        <ShieldAlert className="h-12 w-12 text-slate-350 mx-auto mb-3" />
                        <h4 className="font-bold text-slate-700 text-sm">No finished works yet</h4>
                        <p className="text-xs text-slate-500 mt-1">Completed bookings will appear in this history list.</p>
                      </motion.div>
                    ) : (
                      completedTasks.map((task, i) => (
                        <motion.div 
                          key={task.docId}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col gap-4 shadow-sm"
                        >
                          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <div>
                              <span className="text-[10px] text-slate-400 block">Booking Reference</span>
                              <span className="text-xs font-bold text-slate-500">{task.id}</span>
                            </div>
                            <span className="bg-green-50 text-green-600 border border-green-100 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase flex items-center gap-1">
                              <CheckCircle2 className="h-3 w-3" /> Completed
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                            <div>
                              <h3 className="font-bold text-slate-900 text-sm">{task.customerName}</h3>
                              <p className="text-xs text-blue-600 font-bold mt-0.5">{task.serviceTitle}</p>
                            </div>
                            <div className="text-slate-600 space-y-1">
                              <p><span className="font-bold text-slate-400">Finished On:</span> {task.preferredDate}</p>
                              <p className="truncate"><span className="font-bold text-slate-400">Location:</span> {task.address}</p>
                            </div>
                          </div>
                        </motion.div>
                      ))
                    )
                  )}
                </AnimatePresence>
              )}
            </div>
          </main>
        </div>
      )}
    </div>
  );
}

export default function TechnicianPage() {
  return (
    <Suspense fallback={
      <div className="bg-slate-50 min-h-screen text-slate-800 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
      </div>
    }>
      <TechnicianPageContent />
    </Suspense>
  );
}
