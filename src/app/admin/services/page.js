"use client";

import { useEffect, useState } from "react";
import { db } from "@/firebase/config";
import { collection, getDocs, doc, updateDoc, addDoc, deleteDoc, query, orderBy } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { Wrench, Plus, Trash2, Pencil, Check, X, RefreshCw, ToggleLeft, ToggleRight, Tag, AlignLeft, IndianRupee } from "lucide-react";

const EMPTY_FORM = { title: "", description: "", price: "", icon: "Wrench", active: true };

const ICON_OPTIONS = ["Wrench", "ShieldCheck", "Droplets", "Toolbox", "Settings", "Zap", "Star", "Heart"];

export default function AdminServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [saving,  setSaving]    = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editId,   setEditId]   = useState(null);
  const [form, setForm]         = useState(EMPTY_FORM);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const snap = await getDocs(query(collection(db, "services"), orderBy("order", "asc")));
      setServices(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch {
      setServices([]);
    }
    setLoading(false);
  };

  useEffect(() => { fetchServices(); }, []);

  const openAdd = () => { setForm(EMPTY_FORM); setEditId(null); setShowForm(true); };
  const openEdit = (svc) => { setForm({ title: svc.title, description: svc.description, price: svc.price, icon: svc.icon, active: svc.active }); setEditId(svc.id); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditId(null); setForm(EMPTY_FORM); };

  const handleSave = async () => {
    if (!form.title.trim() || !form.price.trim()) return;
    setSaving(true);
    try {
      if (editId) {
        await updateDoc(doc(db, "services", editId), { ...form });
        setServices(prev => prev.map(s => s.id === editId ? { ...s, ...form } : s));
      } else {
        const ref = await addDoc(collection(db, "services"), { ...form, order: services.length });
        setServices(prev => [...prev, { id: ref.id, ...form, order: services.length }]);
      }
      closeForm();
    } catch (e) { console.error(e); }
    setSaving(false);
  };

  const toggleActive = async (svc) => {
    await updateDoc(doc(db, "services", svc.id), { active: !svc.active });
    setServices(prev => prev.map(s => s.id === svc.id ? { ...s, active: !s.active } : s));
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "services", id));
    setServices(prev => prev.filter(s => s.id !== id));
    setDeleteConfirm(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Services Management</h2>
          <p className="text-slate-500 text-sm mt-1">Add, edit or toggle services shown on the public Services page.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={fetchServices} className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 shadow-sm transition-colors">
            <RefreshCw className="h-4 w-4" /> Refresh
          </button>
          <button onClick={openAdd} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/25 transition-colors">
            <Plus className="h-4 w-4" /> Add Service
          </button>
        </div>
      </div>

      {/* Services Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[...Array(4)].map((_, i) => <div key={i} className="h-40 bg-white rounded-2xl animate-pulse border border-slate-100" />)}
        </div>
      ) : services.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 py-20 text-center text-slate-400">
          <Wrench className="h-14 w-14 mx-auto mb-4 opacity-20" />
          <p className="font-semibold">No services yet</p>
          <p className="text-sm mt-1">Click "Add Service" to create your first service.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((svc, i) => (
            <motion.div key={svc.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className={`bg-white rounded-2xl border shadow-sm p-5 flex flex-col gap-4 transition-all ${svc.active ? "border-slate-100" : "border-dashed border-slate-300 opacity-60"}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${svc.active ? "bg-blue-50 text-blue-600" : "bg-slate-100 text-slate-400"}`}>
                    <Wrench className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base leading-tight">{svc.title}</h3>
                    <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded mt-1 inline-block">₹ {svc.price}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => toggleActive(svc)} title={svc.active ? "Deactivate" : "Activate"}
                    className={`p-2 rounded-lg transition-colors ${svc.active ? "text-green-600 bg-green-50 hover:bg-green-100" : "text-slate-400 bg-slate-100 hover:bg-slate-200"}`}>
                    {svc.active ? <ToggleRight className="h-5 w-5" /> : <ToggleLeft className="h-5 w-5" />}
                  </button>
                  <button onClick={() => openEdit(svc)} className="p-2 rounded-lg text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors">
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button onClick={() => setDeleteConfirm(svc.id)} className="p-2 rounded-lg text-red-500 bg-red-50 hover:bg-red-100 transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{svc.description}</p>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${svc.active ? "bg-green-100 text-green-700" : "bg-slate-200 text-slate-500"}`}>
                  {svc.active ? "● Active" : "○ Inactive"}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Add / Edit Form Modal */}
      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm" onClick={closeForm} />
            <motion.div initial={{ opacity: 0, scale: 0.96, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
              className="relative bg-slate-900 border border-slate-800 text-white rounded-2xl shadow-2xl w-full max-w-lg z-10 overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
                <h3 className="font-bold text-white text-lg">{editId ? "Edit Service" : "Add New Service"}</h3>
                <button onClick={closeForm} className="p-2 rounded-lg text-slate-400 hover:bg-slate-850 hover:text-white transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-355 mb-1.5 flex items-center gap-1.5"><Tag className="h-3.5 w-3.5" /> Service Title *</label>
                  <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g. Filter Replacement"
                    className="w-full px-4 py-2.5 bg-slate-950/50 border border-slate-800 text-white placeholder-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-355 mb-1.5 flex items-center gap-1.5"><AlignLeft className="h-3.5 w-3.5" /> Description *</label>
                  <textarea rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Brief description of the service..."
                    className="w-full px-4 py-2.5 bg-slate-950/50 border border-slate-800 text-white placeholder-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-355 mb-1.5 flex items-center gap-1.5"><IndianRupee className="h-3.5 w-3.5" /> Price / Starting From *</label>
                  <input value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} placeholder="e.g. From ₹899 or Free with purchase"
                    className="w-full px-4 py-2.5 bg-slate-950/50 border border-slate-800 text-white placeholder-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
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

              <div className="flex gap-3 px-6 pb-6">
                <button onClick={closeForm} className="flex-1 py-2.5 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white rounded-xl text-sm font-semibold transition-colors">Cancel</button>
                <button onClick={handleSave} disabled={saving || !form.title.trim() || !form.price.trim()}
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-blue-600/25">
                  {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Check className="h-4 w-4" />}
                  {editId ? "Save Changes" : "Create Service"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirm */}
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
                <h4 className="font-bold text-white text-lg">Delete Service?</h4>
                <p className="text-slate-400 text-sm mt-1">This action cannot be undone.</p>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white rounded-xl text-sm font-semibold transition-colors">Cancel</button>
                <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-bold transition-colors">Delete</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
