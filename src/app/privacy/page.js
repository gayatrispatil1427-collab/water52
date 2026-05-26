import Link from "next/link";
import { Shield, Lock, Eye, Server, ArrowLeft } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-24 relative">
      {/* Back Button */}
      <div className="absolute top-8 left-4 sm:left-8 z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors group bg-white/50 px-4 py-2 rounded-full shadow-sm backdrop-blur-md border border-slate-200">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back
        </Link>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-6">
            <Shield className="h-8 w-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Privacy Policy</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            At NexaPure, your privacy is our priority. This policy outlines how we collect, use, and protect your personal information.
          </p>
          <p className="text-sm text-slate-400 mt-4">Last Updated: May 2026</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="p-8 sm:p-12 space-y-12">
            
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <Eye className="h-6 w-6 text-blue-500" /> Information We Collect
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                We collect information that you provide directly to us when you:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-600">
                <li>Register for an account or purchase a product.</li>
                <li>Book a service or maintenance request.</li>
                <li>Subscribe to our newsletters or submit inquiries.</li>
                <li>Connect smart IoT-enabled NexaPure devices to your home network.</li>
              </ul>
              <p className="text-slate-600 leading-relaxed mt-4">
                This information may include your name, email address, phone number, shipping address, and payment details.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <Server className="h-6 w-6 text-blue-500" /> How We Use Your Information
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                The information we collect is used in the following ways:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-600">
                <li>To process and fulfill your orders, including sending you emails to confirm your order status and shipment.</li>
                <li>To provide customer support and schedule technician visits for installation or repair.</li>
                <li>To send periodic emails regarding updates, promotions, or changes to our policies.</li>
                <li>To improve our website functionality, product offerings, and overall customer experience.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <Lock className="h-6 w-6 text-blue-500" /> Data Protection & Security
              </h2>
              <p className="text-slate-600 leading-relaxed">
                We implement a variety of security measures to maintain the safety of your personal information. Your personal information is contained behind secured networks and is only accessible by a limited number of persons who have special access rights to such systems, and are required to keep the information confidential. All sensitive/credit information you supply is encrypted via Secure Socket Layer (SSL) technology.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Cookies</h2>
              <p className="text-slate-600 leading-relaxed">
                Our site uses "cookies" to enhance user experience. Your web browser places cookies on their hard drive for record-keeping purposes and sometimes to track information about them. You may choose to set your web browser to refuse cookies, or to alert you when cookies are being sent.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Contact Us</h2>
              <p className="text-slate-600 leading-relaxed">
                If there are any questions regarding this privacy policy, you may contact us using the information below:
              </p>
              <div className="bg-slate-50 p-6 rounded-xl mt-4 border border-slate-100">
                <p className="text-slate-700 font-medium">NexaPure Support</p>
                <p className="text-slate-600 mt-1">Email: <a href="mailto:privacy@nexapure.com" className="text-blue-600 hover:underline">privacy@nexapure.com</a></p>
                <p className="text-slate-600 mt-1">Phone: 1800 123 4567</p>
              </div>
            </section>

          </div>
        </div>


      </div>
    </div>
  );
}
