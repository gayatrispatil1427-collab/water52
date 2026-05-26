import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/layout/ClientLayout";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "NexaPure | Premium Water Purifiers & Home Electronics",
  description: "World-class water purification systems and smart home appliances for a healthier life.",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="overflow-x-hidden">
      <body className={`${inter.className} min-h-screen bg-white text-slate-900 overflow-x-hidden`}>
        <AuthProvider>
          <CartProvider>
            <div className="flex flex-col min-h-screen w-full overflow-x-hidden relative">
              <ClientLayout>
                {children}
              </ClientLayout>
            </div>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
