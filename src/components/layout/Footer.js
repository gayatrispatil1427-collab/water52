import Link from "next/link";
import { Droplets, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative text-slate-700 border-t border-slate-300 overflow-hidden bg-slate-100">
      <img
        src="/images/footerimg.png"
        alt="Footer Background"
        className="absolute inset-0 w-full h-full object-cover object-right z-0"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-8 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <Droplets className="h-8 w-8 text-slate-900 md:text-blue-600" />
              <span className="font-bold text-2xl tracking-tight text-slate-900">
                NEXA<span className="text-slate-900 md:text-blue-600">PURE</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Premium water purification systems and smart home appliances designed to ensure your family's health and wellbeing with cutting-edge technology.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-500 hover:text-blue-600 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" /></svg>
              </a>
              <a href="#" className="text-slate-500 hover:text-blue-400 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 5.8a8.49 8.49 0 0 1-2.36.66 4.13 4.13 0 0 0 1.81-2.27 8.21 8.21 0 0 1-2.61 1 4.1 4.1 0 0 0-7 3.74 11.64 11.64 0 0 1-8.45-4.28 4.1 4.1 0 0 0 1.27 5.49 4.08 4.08 0 0 1-1.87-.5v.05a4.1 4.1 0 0 0 3.3 4.03 4.1 4.1 0 0 1-1.86.07 4.1 4.1 0 0 0 3.83 2.85A8.23 8.23 0 0 1 2 18.4 11.6 11.6 0 0 0 8.29 20c7.55 0 11.67-6.25 11.67-11.67 0-.18 0-.35-.01-.53A8.34 8.34 0 0 0 22 5.8z" /></svg>
              </a>
              <a href="#" className="text-slate-500 hover:text-pink-500 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85C2.38 3.86 3.9 2.32 7.15 2.17 8.42 2.11 8.8 2.1 12 2.1m0-2.1c-3.26 0-3.66.01-4.94.07-4.35.2-6.78 2.62-7 6.96-.06 1.28-.07 1.68-.07 4.94s.01 3.66.07 4.94c.2 4.34 2.61 6.77 6.96 6.96 1.28.06 1.68.07 4.94.07s3.66-.01 4.94-.07c4.35-.2 6.77-2.62 6.96-6.96.06-1.28.07-1.68.07-4.94s-.01-3.66-.07-4.94c-.2-4.35-2.62-6.78-6.96-7C15.66.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zm0 10.22A4.06 4.06 0 1 1 16.06 12 4.06 4.06 0 0 1 12 16.06zM18.4 4.16a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" /></svg>
              </a>
              <a href="#" className="text-slate-500 hover:text-blue-700 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.56c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.3zM5.34 7.45a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM3.55 20.45h3.56V9H3.55v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" /></svg>
              </a>
            </div>
            <div className="pt-4">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-4 py-2 bg-slate-300 hover:bg-slate-400 text-slate-700 text-sm font-semibold rounded-lg transition-colors shadow-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                  <polyline points="10 17 15 12 10 7" />
                  <line x1="15" y1="12" x2="3" y2="12" />
                </svg>
                Admin Login
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-slate-900 font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/about" className="text-slate-900 font-bold md:text-slate-700 md:font-normal hover:text-slate-900 transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-slate-900 font-bold md:text-slate-700 md:font-normal hover:text-slate-900 transition-colors text-sm">
                  Our Products
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-900 font-bold md:text-slate-700 md:font-normal hover:text-slate-900 transition-colors text-sm">
                  Services & AMC
                </Link>
              </li>

              <li>
                <Link href="/contact" className="text-slate-900 font-bold md:text-slate-700 md:font-normal hover:text-slate-900 transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-slate-900 font-semibold text-lg mb-6">Get in Touch</h3>
            <ul className="space-y-4 text-slate-900 font-bold md:text-slate-700 md:font-normal">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="h-5 w-5 text-slate-900 md:text-blue-600 shrink-0 mt-0.5" />
                <span>123 Purification Avenue, Crystal Tech Park, Mumbai - 400001, India</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="h-5 w-5 text-slate-900 md:text-blue-600 shrink-0" />
                <span>1800 123 4567 (Toll Free)</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="h-5 w-5 text-slate-900 md:text-blue-600 shrink-0" />
                <span>support@nexapure.com</span>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-slate-900 font-semibold text-lg mb-6">Customer Support</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/faq" className="text-slate-900 font-bold md:text-slate-700 md:font-normal hover:text-slate-900 transition-colors text-sm">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/book-service" className="text-slate-900 font-bold md:text-slate-700 md:font-normal hover:text-slate-900 transition-colors text-sm">
                  Book a Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-600">
            &copy; {currentYear} NexaPure India. All rights reserved. | Design by <a href="https://www.infoyashonand.com/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors font-semibold">INFOYASHONAND TECHNOLOGY</a>
          </p>
          <div className="flex gap-6 text-sm text-slate-600">
            <Link href="/privacy" className="hover:text-slate-900 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-900 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
