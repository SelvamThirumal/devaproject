import React from 'react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <Link to="/legal" className="inline-flex items-center text-orange-600 font-bold mb-6 hover:text-orange-700">
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Legal Portal
          </Link>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-4">Privacy Policy</h1>
          <p className="text-slate-600 text-lg">Last Updated: January 1, 2024</p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 space-y-10">
          
          {/* Introduction */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">1. Introduction</h2>
            <p className="text-slate-700 leading-relaxed">
              At DaivaSankalpam (operated by Byte Bridge Enterprises), we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>
          </section>

          {/* Information Collection */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">2. Information We Collect</h2>
            <div className="space-y-6">
              <div className="bg-orange-50 p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-slate-800 mb-3">Personal Information</h3>
                <ul className="list-disc pl-6 space-y-2 text-slate-700">
                  <li>Full name, email address, phone number</li>
                  <li>Date, time, and place of birth (for astrology services)</li>
                  <li>Payment information (processed securely via Razorpay)</li>
                  <li>Event details and preferences</li>
                  <li>Photographs/videos from events (with consent)</li>
                </ul>
              </div>
              
              <div className="bg-orange-50 p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-slate-800 mb-3">Automatically Collected Information</h3>
                <ul className="list-disc pl-6 space-y-2 text-slate-700">
                  <li>IP address and device information</li>
                  <li>Browser type and version</li>
                  <li>Pages visited and time spent</li>
                  <li>Referring website addresses</li>
                </ul>
              </div>
            </div>
          </section>

          {/* How We Use Information */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">3. How We Use Your Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "To provide and maintain our services",
                "To process your payments through Razorpay",
                "To send astrology reports and consultations",
                "To plan and execute events as requested",
                "To communicate updates about your bookings",
                "To improve our website and services",
                "To comply with legal obligations",
                "To prevent fraud and ensure security"
              ].map((use, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
                  <span className="text-orange-600 font-bold">{index + 1}.</span>
                  <span className="text-slate-700">{use}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Data Security */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">4. Data Security</h2>
            <div className="space-y-6">
              <p className="text-slate-700 leading-relaxed">
                We implement industry-standard security measures to protect your personal information. All sensitive data is encrypted using SSL technology. Payment transactions are processed securely through Razorpay, and we do not store your complete payment card details on our servers.
              </p>
              
              <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-6 rounded-2xl text-white">
                <h3 className="text-xl font-bold mb-3">Security Measures</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="bg-white/20 p-2 rounded-lg">🔒</span>
                    <span>256-bit SSL encryption for all data transfers</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="bg-white/20 p-2 rounded-lg">🛡️</span>
                    <span>Regular security audits and vulnerability assessments</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="bg-white/20 p-2 rounded-lg">🔑</span>
                    <span>Secure access controls and authentication</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="bg-white/20 p-2 rounded-lg">📊</span>
                    <span>Data backup and disaster recovery systems</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Razorpay Payment Information */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">5. Payment Processing with Razorpay</h2>
            <div className="bg-slate-900 text-white p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 text-orange-400">Secure Payment Gateway</h3>
              <p className="mb-6">
                We use <strong>Razorpay</strong> as our payment processing partner. Razorpay is PCI DSS Level 1 certified, which is the highest level of security certification in the payments industry.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-slate-800 p-6 rounded-xl">
                  <h4 className="font-bold mb-2 text-orange-300">PCI DSS Compliant</h4>
                  <p className="text-sm text-slate-300">Highest security standard for payment processing</p>
                </div>
                <div className="bg-slate-800 p-6 rounded-xl">
                  <h4 className="font-bold mb-2 text-orange-300">256-bit Encryption</h4>
                  <p className="text-sm text-slate-300">Bank-level security for all transactions</p>
                </div>
                <div className="bg-slate-800 p-6 rounded-xl">
                  <h4 className="font-bold mb-2 text-orange-300">Tokenization</h4>
                  <p className="text-sm text-slate-300">Your card details are never stored on our servers</p>
                </div>
              </div>
              
              <p className="text-slate-300">
                When you make a payment, your payment information is processed directly by Razorpay. We only receive confirmation of the transaction and do not have access to your complete payment details. All transactions are protected by Razorpay's fraud detection systems.
              </p>
            </div>
          </section>

          {/* Data Retention */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">6. Data Retention</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-orange-50">
                    <th className="border border-orange-200 p-4 text-left font-bold">Data Type</th>
                    <th className="border border-orange-200 p-4 text-left font-bold">Retention Period</th>
                    <th className="border border-orange-200 p-4 text-left font-bold">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-orange-200 p-4">Booking Information</td>
                    <td className="border border-orange-200 p-4">7 years</td>
                    <td className="border border-orange-200 p-4">Legal and tax compliance</td>
                  </tr>
                  <tr>
                    <td className="border border-orange-200 p-4">Astrology Charts</td>
                    <td className="border border-orange-200 p-4">5 years</td>
                    <td className="border border-orange-200 p-4">Service records and follow-ups</td>
                  </tr>
                  <tr>
                    <td className="border border-orange-200 p-4">Payment Records</td>
                    <td className="border border-orange-200 p-4">10 years</td>
                    <td className="border border-orange-200 p-4">Financial auditing</td>
                  </tr>
                  <tr>
                    <td className="border border-orange-200 p-4">Communication Logs</td>
                    <td className="border border-orange-200 p-4">3 years</td>
                    <td className="border border-orange-200 p-4">Service quality improvement</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Your Rights */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">7. Your Rights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { right: "Access", desc: "Request copies of your personal data" },
                { right: "Rectification", desc: "Request correction of inaccurate data" },
                { right: "Erasure", desc: "Request deletion of your personal data" },
                { right: "Restriction", desc: "Request limitation of data processing" },
                { right: "Portability", desc: "Request transfer of your data to another organization" },
                { right: "Objection", desc: "Object to processing of your personal data" }
              ].map((item, index) => (
                <div key={index} className="bg-gradient-to-br from-orange-50 to-amber-50 p-6 rounded-2xl border border-orange-100">
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{item.right}</h3>
                  <p className="text-slate-700">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Contact Information */}
          <section className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-4">8. Contact Us</h2>
            <div className="space-y-4">
              <p>For privacy-related inquiries or to exercise your rights, please contact:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-bold mb-2 text-orange-300">Data Protection Officer</h3>
                  <p>Email: anjankumarbytebridge@gmail.com</p>
                  <p>Phone: +91 70227 38588</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2 text-orange-300">Legal Address</h3>
                  <p>Byte Bridge Enterprises</p>
                  <p>Bangalore, Karnataka, India</p>
                  <p>GSTIN: 29ABFFB957M1ZN</p>
                </div>
              </div>
            </div>
          </section>

          {/* Updates */}
          <section>
            <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl">
              <h3 className="text-xl font-bold text-slate-800 mb-3">Policy Updates</h3>
              <p className="text-slate-700">
                We may update this Privacy Policy periodically. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;