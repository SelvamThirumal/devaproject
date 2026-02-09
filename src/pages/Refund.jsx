import React from 'react';
import { Link } from 'react-router-dom';

const Refund = () => {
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
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-4">Refund & Cancellation Policy</h1>
          <p className="text-slate-600 text-lg">Effective Date: January 1, 2024</p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 space-y-12">
          
          {/* Introduction */}
          <section className="bg-gradient-to-r from-orange-500 to-amber-500 text-white p-8 rounded-2xl">
            <h2 className="text-2xl font-black mb-4">Our Refund Philosophy</h2>
            <p className="text-lg">
              At DaivaSankalpam, we believe in fair and transparent financial policies. This Refund & Cancellation Policy outlines the circumstances under which refunds may be issued and the procedures involved.
            </p>
          </section>

          {/* Important Notice */}
          <section className="bg-red-50 border border-red-200 p-8 rounded-2xl">
            <div className="flex items-start gap-4">
              <div className="text-3xl text-red-600">⚠️</div>
              <div>
                <h3 className="text-xl font-bold text-red-800 mb-3">Important Notice</h3>
                <p className="text-red-700">
                  Once a service has been initiated or delivered, the payment becomes <strong>NON-REFUNDABLE</strong>. This includes but is not limited to: completed astrology consultations, services already rendered, and customized preparations.
                </p>
              </div>
            </div>
          </section>

          {/* General Refund Rules */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-6">1. General Refund Rules</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
                <h3 className="text-xl font-bold text-green-800 mb-3">When Refunds MAY Be Considered</h3>
                <ul className="space-y-3">
                  {[
                    "Service not yet initiated or started",
                    "Double payment for same service",
                    "Technical error in payment processing",
                    "Service cancellation by DaivaSankalpam",
                    "Force majeure circumstances"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-green-600 font-bold mt-1">✓</span>
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
                <h3 className="text-xl font-bold text-red-800 mb-3">When Refunds Are NOT Possible</h3>
                <ul className="space-y-3">
                  {[
                    "Service already delivered/completed",
                    "Change of mind after service initiation",
                    "Personal schedule conflicts",
                    "Found better price elsewhere",
                    "Dissatisfaction with astrological predictions"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-red-600 font-bold mt-1">✗</span>
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Service-Specific Refund Policies */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-6">2. Service-Specific Refund Policies</h2>
            
            {/* Astrology Services */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-slate-800 mb-4">A. Astrology Services</h3>
              <div className="bg-orange-50 p-6 rounded-2xl">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-orange-100">
                        <th className="border border-orange-200 p-4 text-left font-bold">Service Type</th>
                        <th className="border border-orange-200 p-4 text-left font-bold">Refund Eligibility</th>
                        <th className="border border-orange-200 p-4 text-left font-bold">Refund Amount</th>
                        <th className="border border-orange-200 p-4 text-left font-bold">Processing Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-orange-200 p-4">Kundali Analysis</td>
                        <td className="border border-orange-200 p-4">Before report generation</td>
                        <td className="border border-orange-200 p-4">90% (10% processing fee)</td>
                        <td className="border border-orange-200 p-4">7-10 business days</td>
                      </tr>
                      <tr>
                        <td className="border border-orange-200 p-4">Marriage Matching</td>
                        <td className="border border-orange-200 p-4">Before analysis begins</td>
                        <td className="border border-orange-200 p-4">80% (20% processing fee)</td>
                        <td className="border border-orange-200 p-4">7-10 business days</td>
                      </tr>
                      <tr>
                        <td className="border border-orange-200 p-4">Remedial Solutions</td>
                        <td className="border border-orange-200 p-4">No refund after consultation</td>
                        <td className="border border-orange-200 p-4">0%</td>
                        <td className="border border-orange-200 p-4">Not applicable</td>
                      </tr>
                      <tr>
                        <td className="border border-orange-200 p-4">Yearly Predictions</td>
                        <td className="border border-orange-200 p-4">Before report delivery</td>
                        <td className="border border-orange-200 p-4">70% (30% processing fee)</td>
                        <td className="border border-orange-200 p-4">7-10 business days</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Event Management Services */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-slate-800 mb-4">B. Event Management Services</h3>
              <div className="bg-purple-50 p-6 rounded-2xl">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-purple-100">
                        <th className="border border-purple-200 p-4 text-left font-bold">Cancellation Timeline</th>
                        <th className="border border-purple-200 p-4 text-left font-bold">Refund Percentage</th>
                        <th className="border border-purple-200 p-4 text-left font-bold">Deductions</th>
                        <th className="border border-purple-200 p-4 text-left font-bold">Non-Refundable Amounts</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-purple-200 p-4">60+ days before event</td>
                        <td className="border border-purple-200 p-4">85% refund</td>
                        <td className="border border-purple-200 p-4">15% processing fee</td>
                        <td className="border border-purple-200 p-4">Advance to vendors</td>
                      </tr>
                      <tr>
                        <td className="border border-purple-200 p-4">30-59 days before event</td>
                        <td className="border border-purple-200 p-4">70% refund</td>
                        <td className="border border-purple-200 p-4">30% cancellation fee</td>
                        <td className="border border-purple-200 p-4">Vendor commitments</td>
                      </tr>
                      <tr>
                        <td className="border border-purple-200 p-4">15-29 days before event</td>
                        <td className="border border-purple-200 p-4">50% refund</td>
                        <td className="border border-purple-200 p-4">50% cancellation fee</td>
                        <td className="border border-purple-200 p-4">Booked services</td>
                      </tr>
                      <tr>
                        <td className="border border-purple-200 p-4">1-14 days before event</td>
                        <td className="border border-purple-200 p-4">25% refund</td>
                        <td className="border border-purple-200 p-4">75% cancellation fee</td>
                        <td className="border border-purple-200 p-4">All non-recoverable costs</td>
                      </tr>
                      <tr>
                        <td className="border border-purple-200 p-4">Day of event/no show</td>
                        <td className="border border-purple-200 p-4">0% refund</td>
                        <td className="border border-purple-200 p-4">100% cancellation fee</td>
                        <td className="border border-purple-200 p-4">Entire payment</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Equipment Rentals */}
            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">C. Equipment Rentals</h3>
              <div className="bg-blue-50 p-6 rounded-2xl">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-blue-100">
                        <th className="border border-blue-200 p-4 text-left font-bold">Cancellation Time</th>
                        <th className="border border-blue-200 p-4 text-left font-bold">Refund Policy</th>
                        <th className="border border-blue-200 p-4 text-left font-bold">Security Deposit</th>
                        <th className="border border-blue-200 p-4 text-left font-bold">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-blue-200 p-4">7+ days before pickup</td>
                        <td className="border border-blue-200 p-4">Full refund of rental amount</td>
                        <td className="border border-blue-200 p-4">100% refundable</td>
                        <td className="border border-blue-200 p-4">No cancellation fee</td>
                      </tr>
                      <tr>
                        <td className="border border-blue-200 p-4">3-6 days before pickup</td>
                        <td className="border border-blue-200 p-4">50% of rental amount</td>
                        <td className="border border-blue-200 p-4">100% refundable</td>
                        <td className="border border-blue-200 p-4">50% cancellation fee</td>
                      </tr>
                      <tr>
                        <td className="border border-blue-200 p-4">48 hours before pickup</td>
                        <td className="border border-blue-200 p-4">25% of rental amount</td>
                        <td className="border border-blue-200 p-4">100% refundable</td>
                        <td className="border border-blue-200 p-4">75% cancellation fee</td>
                      </tr>
                      <tr>
                        <td className="border border-blue-200 p-4">Less than 24 hours</td>
                        <td className="border border-blue-200 p-4">No refund</td>
                        <td className="border border-blue-200 p-4">100% refundable</td>
                        <td className="border border-blue-200 p-4">100% cancellation fee</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* Refund Processing via Razorpay */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-6">3. Refund Processing through Razorpay</h2>
            <div className="bg-slate-900 text-white p-8 rounded-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-white/20 p-4 rounded-xl">
                  <span className="text-3xl">💰</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-orange-400">Secure Refund Processing</h3>
                  <p className="text-slate-300">All refunds are processed through our secure payment gateway partner</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h4 className="text-lg font-bold mb-4 text-orange-300">Refund Process Flow</h4>
                  <ol className="space-y-4">
                    {[
                      "Refund request submission via email/phone",
                      "Verification and approval by our team",
                      "Refund initiation in Razorpay dashboard",
                      "Processing by Razorpay's banking partners",
                      "Credit to original payment method",
                      "Confirmation email sent to customer"
                    ].map((step, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-1">
                          {index + 1}
                        </span>
                        <span className="text-slate-300">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                
                <div>
                  <h4 className="text-lg font-bold mb-4 text-orange-300">Processing Timeframes</h4>
                  <div className="space-y-4">
                    <div className="bg-slate-800 p-4 rounded-xl">
                      <h5 className="font-bold mb-2 text-green-400">Credit/Debit Cards</h5>
                      <p className="text-sm text-slate-300">5-10 business days</p>
                    </div>
                    <div className="bg-slate-800 p-4 rounded-xl">
                      <h5 className="font-bold mb-2 text-blue-400">Net Banking</h5>
                      <p className="text-sm text-slate-300">3-7 business days</p>
                    </div>
                    <div className="bg-slate-800 p-4 rounded-xl">
                      <h5 className="font-bold mb-2 text-purple-400">UPI</h5>
                      <p className="text-sm text-slate-300">Instant to 24 hours</p>
                    </div>
                    <div className="bg-slate-800 p-4 rounded-xl">
                      <h5 className="font-bold mb-2 text-amber-400">Wallets</h5>
                      <p className="text-sm text-slate-300">24-48 hours</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-800 p-6 rounded-xl">
                <h4 className="text-lg font-bold mb-3 text-orange-300">Important Notes about Razorpay Refunds</h4>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400 font-bold mt-1">•</span>
                    <span>Refunds are processed to the original payment method only</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400 font-bold mt-1">•</span>
                    <span>Bank processing times vary and are beyond our control</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400 font-bold mt-1">•</span>
                    <span>Transaction fees (if any) are non-refundable</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400 font-bold mt-1">•</span>
                    <span>International payment refunds may take 10-15 business days</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400 font-bold mt-1">•</span>
                    <span>Refund status can be tracked via Razorpay payment ID</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* How to Request a Refund */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-6">4. How to Request a Refund</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl">
                <h3 className="text-xl font-bold text-slate-800 mb-4">Required Information</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="bg-orange-100 text-orange-600 rounded-lg p-2">1</span>
                    <div>
                      <h4 className="font-bold text-slate-700">Payment Details</h4>
                      <p className="text-sm text-slate-600">Razorpay Payment ID, Transaction ID, Amount</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-orange-100 text-orange-600 rounded-lg p-2">2</span>
                    <div>
                      <h4 className="font-bold text-slate-700">Service Details</h4>
                      <p className="text-sm text-slate-600">Service type, Date, Booking reference</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-orange-100 text-orange-600 rounded-lg p-2">3</span>
                    <div>
                      <h4 className="font-bold text-slate-700">Customer Details</h4>
                      <p className="text-sm text-slate-600">Full name, Email, Phone number</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-orange-100 text-orange-600 rounded-lg p-2">4</span>
                    <div>
                      <h4 className="font-bold text-slate-700">Reason for Refund</h4>
                      <p className="text-sm text-slate-600">Detailed explanation with supporting documents</p>
                    </div>
                  </li>
                </ul>
              </div>
              
              <div className="bg-slate-900 text-white p-8 rounded-2xl">
                <h3 className="text-xl font-bold mb-4 text-orange-400">Contact Methods</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold mb-2 text-orange-300">Email Refund Request</h4>
                    <p className="text-slate-300">Send to: anjankumarbytebridge@gmail.com</p>
                    <p className="text-sm text-slate-400 mt-1">Include subject: "Refund Request - [Your Name]"</p>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2 text-orange-300">Phone Request</h4>
                    <p className="text-slate-300">Call: +91 70227 38588
 
</p>
                    <p className="text-sm text-slate-400 mt-1">Available Mon-Sat, 10 AM - 6 PM IST</p>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2 text-orange-300">Response Time</h4>
                    <p className="text-slate-300">Initial response within 24 hours</p>
                    <p className="text-sm text-slate-400 mt-1">Complete processing: 3-7 business days</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Special Circumstances */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-6">5. Special Circumstances</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Medical Emergency",
                  icon: "🏥",
                  desc: "Full refund with valid medical certificate. Must be submitted within 7 days.",
                  color: "bg-red-50 border-red-200"
                },
                {
                  title: "Force Majeure",
                  icon: "🌪️",
                  desc: "Natural disasters, pandemics, government restrictions. Case-by-case review.",
                  color: "bg-blue-50 border-blue-200"
                },
                {
                  title: "Service Failure",
                  icon: "❌",
                  desc: "If we fail to deliver promised service. Full investigation conducted.",
                  color: "bg-amber-50 border-amber-200"
                }
              ].map((item, index) => (
                <div key={index} className={`p-6 rounded-2xl border ${item.color}`}>
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h3>
                  <p className="text-slate-700">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Contact & Support */}
          <section className="text-center">
            <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white p-8 rounded-2xl">
              <h2 className="text-2xl font-black mb-4">Need Help with Refunds?</h2>
              <p className="mb-6">Our dedicated support team is here to assist you</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white/20 p-4 rounded-xl">
                  <h3 className="font-bold mb-2">Email Support</h3>
                  <p>refunds@daivasankalpam.com</p>
                </div>
                <div className="bg-white/20 p-4 rounded-xl">
                  <h3 className="font-bold mb-2">Phone Support</h3>
                  <p>+91 98765 43210</p>
                </div>
                <div className="bg-white/20 p-4 rounded-xl">
                  <h3 className="font-bold mb-2">Working Hours</h3>
                  <p>Mon-Sat: 10 AM - 6 PM IST</p>
                </div>
              </div>
              
              <div className="bg-white/10 p-6 rounded-xl">
                <h3 className="font-bold mb-3">Byte Bridge Enterprises</h3>
                <p>GSTIN: 29ABFFB957M1ZN • Bangalore, Karnataka</p>
                <p className="text-sm mt-2 text-orange-200">All refunds processed securely through Razorpay</p>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Refund;