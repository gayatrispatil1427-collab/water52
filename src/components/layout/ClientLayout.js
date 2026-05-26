"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  
  // Routes where we don't want the public Navbar and Footer
  const isDashboardRoute = pathname?.startsWith("/admin") || pathname?.startsWith("/technician");
  const isProductDetailRoute = pathname?.startsWith("/products/") && pathname !== "/products";
  const isFaqRoute = pathname === "/faq";
  const isLegalRoute = pathname === "/privacy" || pathname === "/terms";

  return (
    <>
      {!isDashboardRoute && !isProductDetailRoute && !isFaqRoute && !isLegalRoute && <Navbar />}
      <main className="flex-grow">
        {children}
      </main>
      {!isDashboardRoute && <Footer />}
    </>
  );
}
