"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { auth, db, signOut, onAuthStateChanged } from "@/firebase/config";
import { collection, query, where, getDocs } from "firebase/firestore";
import { LayoutDashboard, MessageSquare, Wrench, Package, LogOut, Menu, X, Droplets, ExternalLink, ChevronRight, Settings, Inbox, UserCog } from "lucide-react";

const navItems = [
  { label: "Dashboard",           href: "/admin",             icon: LayoutDashboard, exact: true },
  { label: "Contact Enquiry",     href: "/admin/messages",    icon: Inbox },
  { label: "Product Inquiries",   href: "/admin/inquiries",   icon: MessageSquare },
  { label: "Service Bookings",    href: "/admin/bookings",    icon: Wrench },
  { label: "Technicians",         href: "/admin/technicians", icon: UserCog },
  { label: "Services Management", href: "/admin/services",    icon: Settings },
  { label: "Products Management", href: "/admin/products",    icon: Package },
];

export default function AdminLayout({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (u) {
        try {
          // Confirm if the user is a registered technician
          const q = query(collection(db, "technicians"), where("email", "==", u.email));
          const snap = await getDocs(q);
          if (!snap.empty) {
            // Technicians are not allowed inside the Admin Panel!
            // Instantly sign them out of default auth to prevent session conflict and send them to the Technician Portal
            await signOut(auth);
            router.replace("/technician");
          } else {
            // Authorized admin user
            setUser(u);
          }
        } catch (e) {
          console.error("Error validating admin role:", e);
          setUser(u);
        }
      } else {
        router.replace("/login");
      }
      setAuthLoading(false);
    });
    return () => unsub();
  }, [router]);

  // Prevent background scrolling when admin mobile menu is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [sidebarOpen]);

  const handleLogout = async () => { await signOut(auth); router.push("/"); };

  const active = (href, exact) => exact ? pathname === href : pathname.startsWith(href);

  if (authLoading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="text-center space-y-4">
        <div className="w-14 h-14 mx-auto border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
        <p className="text-slate-400 text-sm">Verifying access…</p>
      </div>
    </div>
  );

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* ── Sidebar ── */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 flex flex-col transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
        style={{ background: "linear-gradient(170deg,#0f172a 0%,#1e1b4b 60%,#0f172a 100%)" }}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/40">
              <Droplets className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-white font-extrabold text-base leading-none">NEXA<span className="text-blue-400">PURE</span></p>
              <p className="text-slate-500 text-[11px] mt-0.5 font-medium">Admin Panel</p>
            </div>
          </div>
          <button className="lg:hidden text-slate-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {navItems.map(item => {
            const on = active(item.href, item.exact);
            return (
              <Link key={item.href} href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all
                  ${on ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                    : "text-slate-400 hover:bg-white/8 hover:text-white"}`}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                <span className="flex-1">{item.label}</span>
                {on && <ChevronRight className="h-4 w-4 opacity-70" />}
              </Link>
            );
          })}

          <div className="pt-4 mt-4 border-t border-white/10">
            <Link href="/" target="_blank"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/8 text-sm font-semibold transition-all"
            >
              <ExternalLink className="h-5 w-5 shrink-0" />
              View Website
            </Link>
          </div>
        </nav>

        {/* User */}
        <div className="px-3 py-4 border-t border-white/10 space-y-2">
          <div className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
              {user.email?.[0]?.toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-white text-sm font-bold leading-none">Admin</p>
              <p className="text-slate-400 text-xs mt-0.5 truncate">{user.email}</p>
            </div>
          </div>
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-400/10 text-sm font-semibold transition-all"
          >
            <LogOut className="h-5 w-5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* ── Main Area ── */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen min-w-0 w-full overflow-x-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-20 px-4 md:px-6 h-16 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <button className="lg:hidden text-slate-500 hover:text-slate-700" onClick={() => setSidebarOpen(true)}>
              <Menu className="h-6 w-6" />
            </button>
            <h1 className="text-lg font-bold text-slate-900 truncate max-w-[200px] sm:max-w-xs">
              {navItems.find(i => active(i.href, i.exact))?.label ?? "Admin"}
            </h1>
          </div>
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
            {user.email?.[0]?.toUpperCase()}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-6 min-w-0 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
