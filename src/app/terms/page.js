import Link from "next/link";
import { FileText, CheckCircle, AlertTriangle, ArrowLeft } from "lucide-react";

export default function TermsOfService() {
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
            <FileText className="h-8 w-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Terms of Service</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Please read these terms and conditions carefully before using the NexaPure website and purchasing our products.
          </p>
          <p className="text-sm text-slate-400 mt-4">Last Updated: May 2026</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="p-8 sm:p-12 space-y-12">
            
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <CheckCircle className="h-6 w-6 text-blue-500" /> 1. Acceptance of Terms
              </h2>
              <p className="text-slate-600 leading-relaxed">
                By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <FileText className="h-6 w-6 text-blue-500" /> 2. Products and Services
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                NexaPure reserves the right to modify or discontinue products, services, or pricing at any time without prior notice.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-600">
                <li>All product descriptions, specifications, and pricing are subject to change.</li>
                <li>We reserve the right to limit the quantities of any products or services that we offer.</li>
                <li>Standard warranties apply as described in the product documentation. Annual Maintenance Contracts (AMC) are governed by their specific terms.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <AlertTriangle className="h-6 w-6 text-blue-500" /> 3. Limitation of Liability
              </h2>
              <p className="text-slate-600 leading-relaxed">
                In no event shall NexaPure, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from (i) your access to or use of or inability to access or use the Service; (ii) any conduct or content of any third party on the Service; (iii) any content obtained from the Service; and (iv) unauthorized access, use or alteration of your transmissions or content.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. User Accounts</h2>
              <p className="text-slate-600 leading-relaxed">
                If you create an account on our website, you are responsible for maintaining the security of your account, and you are fully responsible for all activities that occur under the account. You must immediately notify NexaPure of any unauthorized uses of your account or any other breaches of security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Governing Law</h2>
              <p className="text-slate-600 leading-relaxed">
                These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
              </p>
            </section>

          </div>
        </div>


      </div>
    </div>
  );
}
