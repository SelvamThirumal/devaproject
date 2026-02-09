import React from 'react';
import { Link } from 'react-router-dom';

const Terms = () => {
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
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-4">Terms & Conditions</h1>
          <p className="text-slate-600 text-lg">Effective Date: January 1, 2026</p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 space-y-12">
          
          {/* Acceptance Section */}
          <section className="bg-gradient-to-r from-orange-500 to-amber-500 text-white p-8 rounded-2xl">
            <h2 className="text-2xl font-black mb-4">Acceptance of Terms</h2>
            <p className="text-lg">
              By accessing and using DaivaSankalpam's services, you acknowledge that you have read, understood, and agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, you must not use our services.
            </p>
          </section>

          {/* Services Overview */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-6">1. Services Offered</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Vedic Astrology",
                  points: [
                    "Janma Kundali Analysis",
                    "Marriage Compatibility (36 Gun Milan)",
                    "Business Muhurtha Selection",
                    "Remedial Solutions"
                  ]
                },
                {
                  title: "Event Management",
                  points: [
                    "Wedding Planning & Execution",
                    "Corporate Events",
                    "House Warming Ceremonies",
                    "Social Gatherings"
                  ]
                },
                {
                  title: "Equipment Rentals",
                  points: [
                    "Professional Camera Gear",
                    "Lighting Equipment",
                    "Audio Systems",
                    "Production Support"
                  ]
                }
              ].map((service, index) => (
                <div key={index} className="bg-orange-50 p-6 rounded-2xl">
                  <h3 className="text-xl font-bold text-slate-800 mb-4">{service.title}</h3>
                  <ul className="space-y-2">
                    {service.points.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-orange-600 mt-1">•</span>
                        <span className="text-slate-700">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* User Responsibilities */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-6">2. User Responsibilities</h2>
            <div className="space-y-6">
              <div className="bg-slate-50 p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-slate-800 mb-3">Accuracy of Information</h3>
                <p className="text-slate-700">
                  You are responsible for providing accurate and complete information for astrology consultations. Incorrect birth details may lead to inaccurate predictions.
                </p>
              </div>
              
              <div className="bg-slate-50 p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-slate-800 mb-3">Event Details</h3>
                <p className="text-slate-700">
                  For event management services, you must provide all necessary details, venue information, and requirements at least 30 days in advance.
                </p>
              </div>
              
              <div className="bg-slate-50 p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-slate-800 mb-3">Equipment Usage</h3>
                <p className="text-slate-700">
                  Rental equipment must be used responsibly and returned in the same condition. You are liable for any damage, loss, or theft during the rental period.
                </p>
              </div>
            </div>
          </section>

          {/* Payment Terms */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-6">3. Payment Terms</h2>
            <div className="bg-slate-900 text-white p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-6 text-orange-400">Razorpay Payment Processing</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h4 className="text-lg font-bold mb-4 text-orange-300">Payment Methods Accepted</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <span className="bg-white/20 p-2 rounded-lg">💳</span>
                      <span>Credit/Debit Cards (Visa, MasterCard, Rupay)</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="bg-white/20 p-2 rounded-lg">🏦</span>
                      <span>Net Banking (All major Indian banks)</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="bg-white/20 p-2 rounded-lg">📱</span>
                      <span>UPI (PhonePe, Google Pay, Paytm)</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="bg-white/20 p-2 rounded-lg">💰</span>
                      <span>Wallets (Paytm, Amazon Pay, Mobikwik)</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-lg font-bold mb-4 text-orange-300">Payment Security</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <span className="bg-white/20 p-2 rounded-lg">🔒</span>
                      <span>PCI DSS Level 1 Certified</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="bg-white/20 p-2 rounded-lg">🛡️</span>
                      <span>256-bit SSL Encryption</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="bg-white/20 p-2 rounded-lg">📊</span>
                      <span>Advanced Fraud Detection</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="bg-white/20 p-2 rounded-lg">🔐</span>
                      <span>Tokenization for Card Safety</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="bg-slate-800 p-6 rounded-xl">
                <h4 className="text-lg font-bold mb-3">Important Payment Notes</h4>
                <ul className="space-y-2 text-slate-300">
                  <li>• All payments are processed securely through Razorpay</li>
                  <li>• We do not store your complete payment card details</li>
                  <li>• Transaction receipts are automatically generated</li>
                  <li>• For event services, 50% advance payment is required</li>
                  <li>• For rentals, security deposit + full payment required</li>
                  <li>• GST of 18% applies to all services</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Pricing & Quotes */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-6">4. Pricing & Quotations</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-orange-50">
                    <th className="border border-orange-200 p-4 text-left font-bold">Service Type</th>
                    <th className="border border-orange-200 p-4 text-left font-bold">Pricing Basis</th>
                    <th className="border border-orange-200 p-4 text-left font-bold">Advance Payment</th>
                    <th className="border border-orange-200 p-4 text-left font-bold">GST Applicable</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-orange-200 p-4">Astrology Consultation</td>
                    <td className="border border-orange-200 p-4">Fixed or Package-based</td>
                    <td className="border border-orange-200 p-4">100%</td>
                    <td className="border border-orange-200 p-4">Yes (18%)</td>
                  </tr>
                  <tr>
                    <td className="border border-orange-200 p-4">Wedding Events</td>
                    <td className="border border-orange-200 p-4">Custom Quote based on requirements</td>
                    <td className="border border-orange-200 p-4">50%</td>
                    <td className="border border-orange-200 p-4">Yes (18%)</td>
                  </tr>
                  <tr>
                    <td className="border border-orange-200 p-4">Corporate Events</td>
                    <td className="border border-orange-200 p-4">Custom Quote with detailed breakdown</td>
                    <td className="border border-orange-200 p-4">50%</td>
                    <td className="border border-orange-200 p-4">Yes (18%)</td>
                  </tr>
                  <tr>
                    <td className="border border-orange-200 p-4">Equipment Rentals</td>
                    <td className="border border-orange-200 p-4">Daily/Weekly/Monthly rates</td>
                    <td className="border border-orange-200 p-4">Security Deposit + 100%</td>
                    <td className="border border-orange-200 p-4">Yes (18%)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Cancellation Policy */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-6">5. Cancellation Policy</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
                <h3 className="text-xl font-bold text-red-800 mb-3">Non-Refundable Services</h3>
                <ul className="space-y-2 text-red-700">
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-1">•</span>
                    <span>Completed astrology consultations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-1">•</span>
                    <span>Services already rendered</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-1">•</span>
                    <span>Customized services/procured items</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200">
                <h3 className="text-xl font-bold text-amber-800 mb-3">Partial Refunds (If Applicable)</h3>
                <ul className="space-y-2 text-amber-700">
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-1">•</span>
                    <span>Cancellation 30+ days before event: 75% refund</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-1">•</span>
                    <span>Cancellation 15-30 days before event: 50% refund</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold mt-1">•</span>
                    <span>Cancellation 7-14 days before event: 25% refund</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Limitations & Disclaimers */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-6">6. Limitations & Disclaimers</h2>
            <div className="space-y-6">
              <div className="bg-slate-900 text-white p-6 rounded-2xl">
                <h3 className="text-xl font-bold mb-3 text-orange-300">Astrology Services Disclaimer</h3>
                <p>
                  Astrology consultations are based on traditional Vedic principles and are meant for guidance purposes only. We do not guarantee specific outcomes or results. Our services should not be considered as substitutes for professional medical, legal, or financial advice.
                </p>
              </div>
              
              <div className="bg-slate-900 text-white p-6 rounded-2xl">
                <h3 className="text-xl font-bold mb-3 text-orange-300">Event Services Disclaimer</h3>
                <p>
                  While we strive for perfection, we cannot control external factors such as weather conditions, venue restrictions, power failures, or third-party vendor delays. We shall not be held liable for circumstances beyond our reasonable control.
                </p>
              </div>
              
              <div className="bg-slate-900 text-white p-6 rounded-2xl">
                <h3 className="text-xl font-bold mb-3 text-orange-300">Rental Services Disclaimer</h3>
                <p>
                  Equipment is provided on an "as-is" basis. We conduct thorough checks before delivery, but technical issues may occur. We provide technical support but are not liable for lost footage, data, or opportunities due to equipment failure.
                </p>
              </div>
            </div>
          </section>

          {/* Intellectual Property */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-6">7. Intellectual Property</h2>
            <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-slate-800 mb-4">Ownership Rights</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold mb-2 text-slate-700">We Own</h4>
                  <ul className="space-y-2 text-slate-600">
                    <li>• Website content and design</li>
                    <li>• Brand name and logo</li>
                    <li>• Service methodologies</li>
                    <li>• Marketing materials</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-2 text-slate-700">You Own</h4>
                  <ul className="space-y-2 text-slate-600">
                    <li>• Your personal information</li>
                    <li>• Event photographs/videos (rights shared)</li>
                    <li>• Custom astrology reports</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Termination */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-6">8. Termination</h2>
            <div className="bg-red-50 p-6 rounded-2xl">
              <p className="text-slate-700">
                We reserve the right to terminate or suspend access to our services immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
              </p>
            </div>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-6">9. Governing Law</h2>
            <div className="bg-slate-900 text-white p-6 rounded-2xl">
              <p>
                These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions. Any disputes shall be subject to the exclusive jurisdiction of the courts in Bangalore, Karnataka.
              </p>
            </div>
          </section>

          {/* Contact */}
          <section className="text-center">
            <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white p-8 rounded-2xl">
              <h2 className="text-2xl font-black mb-4">Contact Information</h2>
              <p className="mb-4">For any questions about these Terms & Conditions, please contact us at:</p>
              <p className="text-lg font-bold">Email: anjankumarbytebridge@gmail.com
                  </p>
              <p className="text-lg font-bold">Phone: +91 70227 38588</p>
              <p className="mt-4">Byte Bridge Enterprises • GSTIN: 29ABFFB957M1ZN</p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Terms;