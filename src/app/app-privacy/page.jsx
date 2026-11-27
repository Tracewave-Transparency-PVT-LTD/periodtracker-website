import React from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { 
  Database, 
  Activity, 
  Lock, 
  Share2, 
  ShieldCheck, 
  Mail, 
  LockKeyhole
} from 'lucide-react';

export const metadata = {
  title: 'App Privacy Policy | Period Tracker Ovulation Cycle',
  description: 'Privacy Policy for the Period Tracker Ovulation Cycle mobile application. Learn how we collect, use, and safeguard your health and cycle data.',
  alternates: {
    canonical: 'https://trackperiods.com/app-privacy',
  },
};

export default function AppPrivacyPage() {
  const jumpLinks = [
    { id: 'information-we-collect', label: '1. Info We Collect' },
    { id: 'how-we-use-your-information', label: '2. How We Use It' },
    { id: 'data-storage-and-security', label: '3. Data Security' },
    { id: 'sharing-your-data', label: '4. Sharing Your Data' },
    { id: 'gdpr-ccpa', label: '5. GDPR & EU Rep' },
    { id: 'contact-us', label: '6. Contact Us' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#FAF8F9] to-white selection:bg-[#FF5E8C]/20 selection:text-[#FF5E8C] scroll-smooth">
      <Navbar />

      <main className="flex-1 w-full relative pb-8 sm:pb-12">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 w-72 h-72 bg-[#FF5E8C]/10 rounded-full blur-3xl opacity-70 animate-pulse" />
          <div className="absolute top-40 right-10 w-96 h-96 bg-[#FF8C69]/10 rounded-full blur-3xl opacity-70 animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        {/* Header Section */}
        <div className="relative pt-6 sm:pt-10 pb-4 px-4 sm:px-6 z-10">
          <div className="max-w-4xl mx-auto text-center space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#FF5E8C]/20 text-[#FF5E8C] font-bold text-xs uppercase tracking-wider mx-auto shadow-sm transition-transform hover:scale-105">
              <ShieldCheck className="w-4 h-4" />
              <span>The Privacy Promise</span>
            </div>
            <h1 className="font-bold text-[#1A1819] text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight">
              App Privacy Policy
            </h1>
            <p className="text-sm sm:text-base text-[#706B6E] max-w-2xl mx-auto font-medium">
              We do not sell, rent, or trade your personal health data to third-party brokers, advertisers, or data aggregators. Period.
            </p>
            <div className="text-sm font-bold text-gray-400">Last Updated: June 12, 2026</div>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 sm:mt-5 flex flex-col lg:flex-row gap-10 relative z-10">
          
          {/* Sidebar Jump Navigation (Desktop) */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-28 bg-white/90 backdrop-blur-xl rounded-2xl border border-[#FF5E8C]/15 p-5 shadow-lg shadow-pink-900/5">
              <h3 className="text-xs font-bold text-gray-500 uppercase mb-4 tracking-wider">Quick Navigation</h3>
              <nav className="space-y-1">
                {jumpLinks.map(link => (
                  <a key={link.id} href={`#${link.id}`} className="block px-3 py-2 text-sm font-medium text-[#706B6E] rounded-lg hover:bg-pink-50 hover:text-[#FF5E8C] transition-colors">
                    {link.label}
                  </a>
                ))}
              </nav>
              
              <div className="mt-8 pt-6 border-t border-pink-50">
                <div className="flex items-center gap-2 text-sm font-bold text-[#1A1819] mb-2">
                  <LockKeyhole className="w-4 h-4 text-emerald-500" />
                  AES-256 Secured
                </div>
                <p className="text-[#706B6E] text-xs font-medium leading-relaxed">Your data remains encrypted and safe inside the application.</p>
              </div>
            </div>
          </aside>

          {/* Main Content Card */}
          <div className="flex-1 bg-white/60 backdrop-blur-md rounded-3xl p-6 sm:p-12 shadow-lg shadow-pink-900/5 border border-[#FF5E8C]/15">
            <div className="text-[#706B6E] space-y-8 text-sm sm:text-base font-medium">
              
              <div className="leading-relaxed">
                <p>
                  At <strong className="text-[#1A1819]">Period Tracker Ovulation Cycle</strong> ("App", "we", "our", or "us"), we respect your privacy and are committed to protecting your personal and health data. This Privacy Policy explains how we collect, use, and safeguard your information when you use our mobile application.
                </p>
              </div>

              <hr className="border-gray-100" />

              {/* Section 1 */}
              <div id="information-we-collect" className="space-y-3 leading-relaxed scroll-mt-24">
                <h3 className="text-lg sm:text-xl font-bold text-[#1A1819] flex items-center gap-2.5">
                  <Database className="w-5 h-5 text-[#FF5E8C]" />
                  1. Information We Collect
                </h3>
                <p>We only collect information that is necessary to provide you with cycle predictions and health tracking.</p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>
                    <strong className="text-[#1A1819]">Health Data (Sensitive Information):</strong> This includes your cycle start/end dates, symptoms (cramps, headache, acne, etc.), mood logs, sexual activity, and cervical mucus details that you choose to log.
                  </li>
                  <li>
                    <strong className="text-[#1A1819]">Account Information:</strong> When you sign up or log into the App (using email, Google, Apple, or other social login), we collect your name and email address.
                  </li>
                  <li>
                    <strong className="text-[#1A1819]">Usage Data:</strong> We collect non-personal analytics (e.g., app crashes, feature usage) to improve performance and stability.
                  </li>
                </ul>
              </div>

              {/* Section 2 */}
              <div id="how-we-use-your-information" className="space-y-3 leading-relaxed scroll-mt-24">
                <h3 className="text-lg sm:text-xl font-bold text-[#1A1819] flex items-center gap-2.5">
                  <Activity className="w-5 h-5 text-[#FF5E8C]" />
                  2. How We Use Your Information
                </h3>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>To predict your period, fertile window, and ovulation.</li>
                  <li>To display personalized health articles reviewed by medical experts.</li>
                  <li>To sync your data across devices securely.</li>
                </ul>
                <div className="bg-rose-50/80 border border-rose-100 p-4 rounded-2xl text-rose-900 font-bold uppercase text-xs sm:text-sm tracking-wide leading-relaxed shadow-sm mt-4">
                  WE DO NOT SELL YOUR HEALTH OR PERSONAL DATA TO ADVERTISERS OR THIRD PARTIES.
                </div>
              </div>

              {/* Section 3 */}
              <div id="data-storage-and-security" className="space-y-3 leading-relaxed scroll-mt-24">
                <h3 className="text-lg sm:text-xl font-bold text-[#1A1819] flex items-center gap-2.5">
                  <Lock className="w-5 h-5 text-[#FF5E8C]" />
                  3. Data Storage and Security
                </h3>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>We use industry-standard encryption protocols (SSL/TLS) to secure your data in transit and at rest.</li>
                  <li>Your account details and logged health data are stored securely on our encrypted servers to ensure you do not lose your logs if you switch or reset devices.</li>
                </ul>
              </div>

              {/* Section 4 */}
              <div id="sharing-your-data" className="space-y-3 leading-relaxed scroll-mt-24">
                <h3 className="text-lg sm:text-xl font-bold text-[#1A1819] flex items-center gap-2.5">
                  <Share2 className="w-5 h-5 text-[#FF5E8C]" />
                  4. Sharing Your Data
                </h3>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li><strong className="text-[#1A1819]">With Your Doctor:</strong> You can choose to export your health reports to share with your doctor. This is done entirely at your discretion.</li>
                  <li><strong className="text-[#1A1819]">Legal Requirements:</strong> We may disclose your information only if required to do so by law or court order.</li>
                </ul>
              </div>

              {/* Section 5 */}
              <div id="gdpr-ccpa" className="space-y-3 leading-relaxed scroll-mt-24">
                <h3 className="text-lg sm:text-xl font-bold text-[#1A1819] flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#FF5E8C]" />
                  5. Your Rights (GDPR / CCPA)
                </h3>
                <p>Depending on your location, you have the right to:</p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>Access the personal data we hold about you.</li>
                  <li>Request the correction or deletion of your data.</li>
                  <li>Opt-out of any non-essential data processing.</li>
                  <li>To delete your account and all associated health data, you can do so directly via the App settings or by contacting our support team.</li>
                </ul>

                <div className="bg-gray-50/80 border border-gray-100 p-5 rounded-2xl space-y-2 text-[#706B6E] shadow-sm mt-5">
                  <h4 className="font-bold text-[#1A1819] mb-2 text-base">EU Representative (Article 27 GDPR)</h4>
                  <p className="text-sm leading-relaxed mb-3">
                    For individuals located in the European Union or European Economic Area, where applicable under Article 27 of the General Data Protection Regulation (GDPR), you can contact our designated representative regarding your data privacy rights at:
                  </p>
                  <p className="text-sm">
                    <strong className="text-[#1A1819]">Email:</strong> <a href="mailto:support@tracewavetransparency.com" className="text-[#FF5E8C] hover:underline font-bold">support@tracewavetransparency.com</a>
                  </p>
                </div>
              </div>

              {/* Section 6 */}
              <div id="contact-us" className="space-y-3 leading-relaxed scroll-mt-24">
                <h3 className="text-lg sm:text-xl font-bold text-[#1A1819] flex items-center gap-2.5">
                  <Mail className="w-5 h-5 text-[#FF5E8C]" />
                  6. Contact Us
                </h3>
                <p>For any privacy-related queries, please write to us at:</p>
                <div className="inline-block bg-white/80 backdrop-blur-sm px-5 py-3 rounded-xl border border-pink-100 shadow-sm mt-2">
                  <strong className="text-[#1A1819] block mb-1">Email:</strong>
                  <a href="mailto:support@tracewavetransparency.com" className="text-[#FF5E8C] hover:underline font-bold sm:text-lg">
                    support@tracewavetransparency.com
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
