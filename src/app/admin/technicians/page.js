"use client";

import { useEffect, useState } from "react";
import { db } from "@/firebase/config";
import { collection, getDocs, addDoc, updateDoc, doc, deleteDoc, query, orderBy } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { UserCog, Plus, Trash2, Pencil, Check, X, RefreshCw, Mail, Phone, MapPin, ToggleLeft, ToggleRight, Briefcase, ClipboardList, Calendar } from "lucide-react";
import { initializeApp, deleteApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signOut, signInWithEmailAndPassword, deleteUser } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAwt7UcpjXpLGxbjXrxElIqA_sVdrHnj0I",
  authDomain: "water-525f7.firebaseapp.com",
  projectId: "water-525f7",
  storageBucket: "water-525f7.firebasestorage.app",
  messagingSenderId: "331475764214",
  appId: "1:331475764214:web:2690a88590db2c653f7dd7",
  measurementId: "G-E7K0G4M5BG"
};

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  password: "",
  specialization: "General",
  address: "",
  active: true
};

const SPECIALIZATIONS = ["General", "RO Specialist", "Air Purifier Tech", "Kitchen Appliances"];

export default function TechniciansPage() {
  const [technicians, setTechnicians] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [historyTech, setHistoryTech] = useState(null);

  const fetchTechnicians = async () => {
    setLoading(true);
    try {
      const [techSnap, bookingsSnap] = await Promise.all([
        getDocs(query(collection(db, "technicians"), orderBy("name", "asc"))),
        getDocs(collection(db, "bookings"))
      ]);
      setTechnicians(techSnap.docs.map(d => ({ id: d.id, ...d.data() })));
      setBookings(bookingsSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (err) {
      console.error("Error loading technicians page data:", err);
      setTechnicians([]);
      setBookings([]);
    }
    setLoading(false);
  };

  useEffect(() => { fetchTechnicians(); }, []);

  const openAdd = () => { setForm(EMPTY_FORM); setEditId(null); setShowForm(true); };
  const openEdit = (tech) => { setForm({ ...EMPTY_FORM, ...tech, password: tech.password || "" }); setEditId(tech.id); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditId(null); setForm(EMPTY_FORM); };

  const handleSave = async () => {
    if (!(form.name || "").trim() || !(form.email || "").trim() || !(form.phone || "").trim() || !(form.password || "").trim()) return;
    setSaving(true);
    try {
      if (editId) {
        const oldTech = technicians.find(t => t.id === editId);
        let newAuthUid = oldTech?.uid || "";
        
        // 1. Delete old authentication user
        if (oldTech && oldTech.email && oldTech.password) {
          let secondaryAppDel = null;
          try {
            secondaryAppDel = initializeApp(firebaseConfig, "SecondaryApp_UpdateDel_" + Date.now());
            const secondaryAuth = getAuth(secondaryAppDel);
            const userCred = await signInWithEmailAndPassword(secondaryAuth, oldTech.email, oldTech.password);
            if (userCred.user) {
              await deleteUser(userCred.user);
              console.log("Successfully deleted old technician authentication user during edit");
            }
          } catch (authError) {
            console.error("Firebase Auth old user deletion error during edit:", authError);
          } finally {
            if (secondaryAppDel) {
              try {
                await deleteApp(secondaryAppDel);
              } catch (err) {
                console.error("Error cleaning up secondary app during edit delete:", err);
              }
            }
          }
        }

        // 2. Create brand new authentication user with updated credentials
        let secondaryAppCreate = null;
        try {
          secondaryAppCreate = initializeApp(firebaseConfig, "SecondaryApp_UpdateCreate_" + Date.now());
          const secondaryAuth = getAuth(secondaryAppCreate);
          const userCred = await createUserWithEmailAndPassword(secondaryAuth, form.email, form.password);
          newAuthUid = userCred.user.uid;
          await signOut(secondaryAuth);
          console.log("Successfully created updated technician authentication user during edit");
        } catch (authError) {
          console.error("Firebase Auth new user creation error during edit:", authError);
        } finally {
          if (secondaryAppCreate) {
            try {
              await deleteApp(secondaryAppCreate);
            } catch (err) {
              console.error("Error cleaning up secondary app during edit create:", err);
            }
          }
        }

        // 3. Save new values and new uid to Firestore
        const payload = { ...form, uid: newAuthUid };
        await updateDoc(doc(db, "technicians", editId), payload);
        setTechnicians(prev => prev.map(t => t.id === editId ? { ...t, ...payload } : t));
      } else {
        // Create technician user in Firebase Auth using a secondary instance to preserve admin session
        let authUid = "";
        let secondaryApp = null;
        try {
          secondaryApp = initializeApp(firebaseConfig, "SecondaryApp_" + Date.now());
          const secondaryAuth = getAuth(secondaryApp);
          const userCred = await createUserWithEmailAndPassword(secondaryAuth, form.email, form.password);
          authUid = userCred.user.uid;
          await signOut(secondaryAuth);
        } catch (authError) {
          console.error("Firebase Auth creation error (may already exist):", authError);
        } finally {
          if (secondaryApp) {
            try {
              await deleteApp(secondaryApp);
            } catch (err) {
              console.error("Error cleaning up secondary app:", err);
            }
          }
        }

        const payload = { ...form, uid: authUid, joinedAt: new Date().toISOString() };
        const ref = await addDoc(collection(db, "technicians"), payload);
        setTechnicians(prev => [...prev, { id: ref.id, ...payload }]);
      }
      closeForm();
    } catch (e) {
      console.error("Save error:", e);
    }
    setSaving(false);
  };

  const toggleActive = async (tech) => {
    await updateDoc(doc(db, "technicians", tech.id), { active: !tech.active });
    setTechnicians(prev => prev.map(t => t.id === tech.id ? { ...t, active: !t.active } : t));
  };

  const handleDelete = async (id) => {
    setSaving(true);
    const tech = technicians.find(t => t.id === id);
    if (tech && tech.email && tech.password) {
      let secondaryApp = null;
      try {
        secondaryApp = initializeApp(firebaseConfig, "SecondaryApp_Delete_" + Date.now());
        const secondaryAuth = getAuth(secondaryApp);
        // Sign in as the technician to delete their own account from Firebase Auth
        const userCred = await signInWithEmailAndPassword(secondaryAuth, tech.email, tech.password);
        if (userCred.user) {
          await deleteUser(userCred.user);
          console.log("Successfully deleted technician authentication user");
        }
      } catch (authError) {
        console.error("Failed to delete technician from Firebase Authentication:", authError);
      } finally {
        if (secondaryApp) {
          try {
            await deleteApp(secondaryApp);
          } catch (err) {
            console.error("Error cleaning up secondary app during delete:", err);
          }
        }
      }
    }

    try {
      await deleteDoc(doc(db, "technicians", id));
      setTechnicians(prev => prev.filter(t => t.id !== id));
    } catch (e) {
      console.error("Error deleting Firestore doc:", e);
    }
    setSaving(false);
    setDeleteConfirm(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <UserCog className="h-6 w-6 text-blue-600" /> Technicians
          </h2>
          <p className="text-slate-500 text-sm mt-1">Manage service technicians, assign specializations, and update their statuses.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={fetchTechnicians} className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 shadow-sm transition-colors">
            <RefreshCw className="h-4 w-4" /> Refresh
          </button>
          <button onClick={openAdd} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/25 transition-colors">
            <Plus className="h-4 w-4" /> Add Technician
          </button>
        </div>
      </div>

      {/* Technicians Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => <div key={i} className="h-48 bg-white rounded-2xl animate-pulse border border-slate-100" />)}
        </div>
      ) : technicians.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 py-20 text-center text-slate-400">
          <UserCog className="h-14 w-14 mx-auto mb-4 opacity-20" />
          <p className="font-semibold">No technicians added yet</p>
          <p className="text-sm mt-1">Click "Add Technician" to enroll your staff.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {technicians.map((tech, i) => {
            const assignedBookings = bookings.filter(b => b.assignedTechnicianId === tech.id);
            const totalAssigned = assignedBookings.length;
            const completedBookings = assignedBookings.filter(b => b.status === "Completed");
            const totalCompleted = completedBookings.length;
            const inProgressBookings = assignedBookings.filter(b => b.status === "In Progress");
            const totalInProgress = inProgressBookings.length;

            return (
              <motion.div key={tech.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className={`bg-white rounded-2xl border shadow-sm p-5 flex flex-col gap-4 transition-all ${tech.active ? "border-slate-100" : "border-dashed border-slate-300 opacity-60"}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 font-bold text-lg ${tech.active ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-500"}`}>
                      {tech.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base leading-tight">{tech.name}</h3>
                      <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase mt-1 inline-block">{tech.specialization}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button onClick={() => toggleActive(tech)} title={tech.active ? "Deactivate" : "Activate"}
                      className={`p-1.5 rounded-lg transition-colors ${tech.active ? "text-green-600 hover:bg-green-50" : "text-slate-400 hover:bg-slate-100"}`}>
                      {tech.active ? <ToggleRight className="h-5 w-5" /> : <ToggleLeft className="h-5 w-5" />}
                    </button>
                    <button onClick={() => setHistoryTech(tech)} className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors" title="View Full Service History">
                      <ClipboardList className="h-4.5 w-4.5" />
                    </button>
                    <button onClick={() => openEdit(tech)} className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button onClick={() => setDeleteConfirm(tech.id)} className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <a href={`tel:${tech.phone}`} className="flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600 transition-colors"><Phone className="h-3.5 w-3.5 text-slate-400" /> {tech.phone}</a>
                  <a href={`mailto:${tech.email}`} className="flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600 transition-colors truncate"><Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" /> {tech.email}</a>
                  {tech.address && <p className="flex items-start gap-2 text-sm text-slate-600 line-clamp-2"><MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" /> {tech.address}</p>}
                </div>

                {/* Service Record Work Stats */}
                <div className="pt-3.5 border-t border-slate-100 space-y-2.5 flex-1">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Service Record</h4>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-2">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Assigned</p>
                      <p className="text-base font-black text-slate-800 mt-0.5">{totalAssigned}</p>
                    </div>
                    <div className="bg-blue-50/40 border border-blue-100/30 rounded-xl p-2">
                      <p className="text-[10px] text-blue-500 font-bold uppercase">Active</p>
                      <p className="text-base font-black text-blue-600 mt-0.5">{totalInProgress}</p>
                    </div>
                    <div className="bg-green-50/40 border border-green-100/30 rounded-xl p-2">
                      <p className="text-[10px] text-green-500 font-bold uppercase">Done</p>
                      <p className="text-base font-black text-green-600 mt-0.5">{totalCompleted}</p>
                    </div>
                  </div>

                  {totalCompleted > 0 && (
                    <div className="space-y-1.5 mt-2 max-h-[85px] overflow-y-auto pr-1">
                      {completedBookings.slice(0, 2).map((cb) => (
                        <div key={cb.id} className="text-[11px] bg-slate-50/70 border border-slate-100/60 rounded-lg px-2 py-1.5 flex justify-between items-center text-slate-600">
                          <span className="font-bold truncate max-w-[120px]">{cb.customerName}</span>
                          <span className="text-slate-400 text-[10px] font-medium">
                            {cb.createdAt ? new Date(cb.createdAt).toLocaleDateString("en-IN", { day: 'numeric', month: 'short' }) : "Recently"}
                          </span>
                        </div>
                      ))}
                      {totalCompleted > 2 && (
                        <p className="text-[10px] text-slate-400 font-semibold text-right">+ {totalCompleted - 2} more completed tasks</p>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-slate-100 shrink-0">
                  <span className={`text-[11px] font-bold px-2 py-1 rounded-full ${tech.active ? "bg-green-100 text-green-700" : "bg-slate-200 text-slate-500"}`}>
                    {tech.active ? "● Active" : "○ Inactive"}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Form Modal */}
      {/* Add / Edit Form Modal */}
      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm" onClick={closeForm} />
            <motion.div initial={{ opacity: 0, scale: 0.96, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
              className="relative bg-slate-900 border border-slate-800 text-white rounded-2xl shadow-2xl w-full max-w-lg z-10 overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 shrink-0">
                <h3 className="font-bold text-white text-lg">{editId ? "Edit Technician" : "Add New Technician"}</h3>
                <button onClick={closeForm} className="p-2 rounded-lg text-slate-400 hover:bg-slate-850 hover:text-white transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>
 
              <div className="p-6 space-y-4 overflow-y-auto">
                <div>
                  <label className="block text-xs font-bold text-slate-350 mb-1.5 flex items-center gap-1.5">Full Name *</label>
                  <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Ramesh Kumar"
                    className="w-full px-4 py-2.5 bg-slate-950/50 border border-slate-800 text-white placeholder-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-355 mb-1.5 flex items-center gap-1.5">Phone Number *</label>
                    <input type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value.replace(/\D/g, "").slice(0, 10) }))} placeholder="10-digit mobile"
                      className="w-full px-4 py-2.5 bg-slate-950/50 border border-slate-800 text-white placeholder-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-355 mb-1.5 flex items-center gap-1.5">Email Address *</label>
                    <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="tech@nexapure.com"
                      className="w-full px-4 py-2.5 bg-slate-950/50 border border-slate-800 text-white placeholder-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                  </div>
                </div>
 
                <div>
                  <label className="block text-xs font-bold text-slate-355 mb-1.5 flex items-center gap-1.5">Login Password *</label>
                  <input type="text" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} placeholder="Set a strong password"
                    className="w-full px-4 py-2.5 bg-slate-950/50 border border-slate-800 text-white placeholder-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                </div>
 
                <div>
                  <label className="block text-xs font-bold text-slate-355 mb-1.5 flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5" /> Specialization</label>
                  <select value={form.specialization} onChange={e => setForm(f => ({ ...f, specialization: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-slate-950/50 border border-slate-800 text-white rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                    {SPECIALIZATIONS.map(s => <option key={s} value={s} className="bg-slate-900 text-white">{s}</option>)}
                  </select>
                </div>
 
                <div>
                  <label className="block text-xs font-bold text-slate-355 mb-1.5 flex items-center gap-1.5">Residential Address</label>
                  <textarea rows={2} value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} placeholder="City, Area details..."
                    className="w-full px-4 py-2.5 bg-slate-950/50 border border-slate-800 text-white placeholder-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none transition-all" />
                </div>
                
                <div className="flex items-center gap-3">
                  <label className="text-xs font-bold text-slate-355">Status:</label>
                  <button type="button" onClick={() => setForm(f => ({ ...f, active: !f.active }))}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all border ${
                      form.active 
                        ? "bg-green-500/10 text-green-400 border-green-500/20 hover:bg-green-500/20" 
                        : "bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800"
                    }`}
                  >
                    {form.active ? <><ToggleRight className="h-4 w-4" /> Active</> : <><ToggleLeft className="h-4 w-4" /> Inactive</>}
                  </button>
                </div>
              </div>
 
              <div className="flex gap-3 px-6 py-4 border-t border-slate-800 shrink-0">
                <button onClick={closeForm} className="flex-1 py-2.5 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white rounded-xl text-sm font-semibold transition-colors">Cancel</button>
                <button onClick={handleSave} disabled={saving || !(form.name || "").trim() || !(form.email || "").trim() || !(form.phone || "").trim() || !(form.password || "").trim()}
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-blue-600/25">
                  {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Check className="h-4 w-4" />}
                  {editId ? "Save Changes" : "Enroll Technician"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
 
      {/* Delete Confirm Modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm" onClick={() => setDeleteConfirm(null)} />
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
              className="relative bg-slate-900 border border-slate-800 text-white rounded-2xl shadow-2xl w-full max-w-sm z-10 p-6 text-center space-y-4"
            >
              <div className="w-14 h-14 bg-red-500/10 rounded-full flex items-center justify-center mx-auto border border-red-500/20">
                <Trash2 className="h-7 w-7 text-red-400" />
              </div>
              <div>
                <h4 className="font-bold text-white text-lg">Remove Technician?</h4>
                <p className="text-slate-400 text-sm mt-1">This will permanently delete this technician's profile. You cannot undo this action.</p>
              </div>
              <div className="flex gap-3">
                <button 
                  disabled={saving}
                  onClick={() => setDeleteConfirm(null)} 
                  className="flex-1 py-2.5 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white rounded-xl text-sm font-semibold transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button 
                  disabled={saving}
                  onClick={() => handleDelete(deleteConfirm)} 
                  className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 disabled:bg-red-800 text-white rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : "Remove"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Full Service History Modal */}
      <AnimatePresence>
        {historyTech && (() => {
          const techBookings = bookings.filter(b => b.assignedTechnicianId === historyTech.id);
          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm" onClick={() => setHistoryTech(null)} />
              <motion.div initial={{ opacity: 0, scale: 0.96, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
                className="relative bg-slate-900 border border-slate-800 text-white rounded-2xl shadow-2xl w-full max-w-2xl z-10 overflow-hidden max-h-[90vh] flex flex-col"
              >
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 shrink-0">
                  <div>
                    <h3 className="font-bold text-white text-lg">Work History: {historyTech.name}</h3>
                    <p className="text-slate-400 text-xs mt-0.5">{historyTech.specialization} • {techBookings.length} total tasks</p>
                  </div>
                  <button onClick={() => setHistoryTech(null)} className="p-2 rounded-lg text-slate-400 hover:bg-slate-850 hover:text-white transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="p-6 overflow-y-auto space-y-4 flex-1">
                  {techBookings.length === 0 ? (
                    <div className="text-center py-16 text-slate-500">
                      <Briefcase className="h-12 w-12 mx-auto mb-3 opacity-25" />
                      <p className="font-semibold text-sm">No work records found</p>
                      <p className="text-xs mt-1">This technician hasn't been assigned any bookings yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {techBookings.map((b) => (
                        <div key={b.id} className="bg-slate-950 border border-slate-850 rounded-xl p-4 space-y-2.5">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <span className="text-[10px] font-bold text-blue-400 tracking-wider uppercase">{b.serviceTitle || "General Service"}</span>
                              <h4 className="font-bold text-white text-sm mt-0.5">{b.customerName}</h4>
                            </div>
                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                              b.status === "Completed" ? "bg-green-500/10 text-green-400 border border-green-500/20" :
                              b.status === "In Progress" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" :
                              "bg-slate-800 text-slate-400 border border-slate-700/50"
                            }`}>
                              {b.status}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-slate-400 pt-2.5 border-t border-slate-850">
                            <p className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5 text-slate-600" /> {b.phone}</p>
                            <p className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5 text-slate-650 truncate" /> {b.email}</p>
                            {b.createdAt && (
                              <p className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-slate-650" /> {new Date(b.createdAt).toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                            )}
                            {b.address && (
                              <p className="flex items-start gap-1.5 col-span-2"><MapPin className="h-3.5 w-3.5 text-slate-650 shrink-0 mt-0.5" /> <span>{b.address}</span></p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="px-6 py-4 border-t border-slate-800 shrink-0 flex justify-end">
                  <button onClick={() => setHistoryTech(null)} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-755 text-white rounded-xl text-sm font-semibold transition-colors">
                    Close History
                  </button>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}
