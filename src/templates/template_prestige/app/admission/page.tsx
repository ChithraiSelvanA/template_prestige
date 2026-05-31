"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { BadgeCheck, ClipboardCheck, PhoneCall, CheckSquare } from 'lucide-react';
import { TenantViewModel } from '@/core/viewmodels/tenant.viewmodel';
import SectionHeader from '../../components/SectionHeader';

interface AdmissionsProps {
  data: TenantViewModel;
}

export default function Admissions({ data }: AdmissionsProps) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    applyingClass: 'lkg',
    phone: '',
    email: '',
    desc: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.parentName || !formData.childName || !formData.phone) {
      alert("Please fill in parent name, child name, and contact phone number.");
      return;
    }
    setFormSubmitted(true);
  };

  const fees = [
    { class: "LKG - UKG", termFee: "₹18,500", tuition: "₹24,000", total: "₹42,500" },
    { class: "Class I - V", termFee: "₹22,000", tuition: "₹28,000", total: "₹50,000" },
    { class: "Class VI - VIII", termFee: "₹24,500", tuition: "₹31,500", total: "₹56,000" },
    { class: "Class IX - X", termFee: "₹26,000", tuition: "₹34,000", total: "₹60,000" },
    { class: "Class XI - XII", termFee: "₹29,000", tuition: "₹39,000", total: "₹68,000" }
  ];

  return (
    <div className="fade-in bg-[#FAF8F4] min-h-screen">
      
      {/* Page Hero Banner */}
      <section className="bg-[#1B3C8A] border-b-4 border-[#C9A84C] py-16 text-white text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center gap-2">
          <span className="text-[11px] uppercase tracking-widest text-[#C9A84C] font-bold">
            Enrollment 2026-27
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold">Admissions Enquiry</h1>
          <div className="flex items-center gap-2 text-xs font-sans mt-2 text-slate-300">
            <Link href="/" className="hover:text-[#C9A84C]">Home</Link>
            <span>•</span>
            <span className="text-[#C9A84C] font-bold">Admissions</span>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A84C]/5 rounded-full filter blur-3xl" />
      </section>

      {/* Steps of admission process */}
      <section className="py-20 bg-white border-b border-[#C9A84C]/10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            title="Step-by-Step Admissions Procedure"
            subtitle="Understand our transparent and simple enrollment workflow centered at St. Thomas Prestige Academy, Chennai."
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-10">
            
            {/* Step 1 */}
            <div className="text-center bg-[#FAF8F4] border border-[#C9A84C]/20 rounded-xl p-6 relative">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#1B3C8A] text-[#C9A84C] font-bold flex items-center justify-center border-2 border-[#C9A84C] text-sm">
                01
              </div>
              <h3 className="font-serif font-bold text-lg text-[#1B3C8A] mt-6 mb-2">Online Enquiry</h3>
              <p className="text-gray-500 text-xs font-sans leading-relaxed">
                Submit our simple online inquiry form (below) or call our administrative center at GST Road.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center bg-[#FAF8F4] border border-[#C9A84C]/20 rounded-xl p-6 relative">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#1B3C8A] text-[#C9A84C] font-bold flex items-center justify-center border-2 border-[#C9A84C] text-sm">
                02
              </div>
              <h3 className="font-serif font-bold text-lg text-[#1B3C8A] mt-6 mb-2">Campus Dialogue</h3>
              <p className="text-gray-500 text-xs font-sans leading-relaxed">
                Receive an immediate callback, book a physical campus walkthrough, and interact with academic coordinators.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center bg-[#FAF8F4] border border-[#C9A84C]/20 rounded-xl p-6 relative">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#1B3C8A] text-[#C9A84C] font-bold flex items-center justify-center border-2 border-[#C9A84C] text-sm">
                03
              </div>
              <h3 className="font-serif font-bold text-lg text-[#1B3C8A] mt-6 mb-2">Assessment Review</h3>
              <p className="text-gray-500 text-xs font-sans leading-relaxed">
                Scholars undergo an interactive diagnostic writing/logic review sheet for appropriate class matching.
              </p>
            </div>

            {/* Step 4 */}
            <div className="text-center bg-[#FAF8F4] border border-[#C9A84C]/20 rounded-xl p-6 relative">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#1B3C8A] text-[#C9A84C] font-bold flex items-center justify-center border-2 border-[#C9A84C] text-sm">
                04
              </div>
              <h3 className="font-serif font-bold text-lg text-[#1B3C8A] mt-6 mb-2">Fee Submission</h3>
              <p className="text-gray-500 text-xs font-sans leading-relaxed">
                Approve document verify, configure fee structures, pay easily, and trigger campus alerts.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Two columns layout: Forms (Left) + Checklists & Sidebars (Right) */}
      <section className="py-20 bg-[#FAF8F4] border-b border-[#C9A84C]/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Admissions form */}
          <div className="lg:col-span-7 bg-white rounded-2xl shadow-md border p-8 md:p-10">
            <h3 className="font-serif font-bold text-2xl text-[#1B3C8A] mb-2">
              Admissions Online Enquiry
            </h3>
            <p className="text-xs text-gray-500 font-sans mb-8">
              Enquire now to block seats for the upcoming academic operations. No fees required for initial enquiry.
            </p>

            {formSubmitted ? (
              <div className="bg-[#1B3C8A]/5 border-2 border-[#C9A84C] rounded-xl p-8 text-center animate-bounce-short">
                <BadgeCheck className="w-16 h-16 text-[#C9A84C] mx-auto mb-4" />
                <h4 className="font-serif font-bold text-[#1B3C8A] text-2xl mb-2">Submission Successful!</h4>
                <p className="text-sm text-slate-600 leading-relaxed font-sans mb-4">
                  Thank you, Parent / Guardian! Your official enquiry for <strong className="text-[#7B1F2B]">{formData.childName}</strong> has been successfully received by the Admissions Directorate of <span className="font-serif font-semibold">{data.school.name}</span>.
                </p>
                <div className="text-xs font-bold text-[#1B3C8A] bg-yellow-50 py-2 border border-[#C9A84C]/30 rounded">
                  Our admissions officer will call you back on {formData.phone} shortly.
                </div>
                <button
                  onClick={() => { setFormSubmitted(false); setFormData({ parentName: '', childName: '', applyingClass: 'lkg', phone: '', email: '', desc: '' }) }}
                  className="mt-6 text-xs text-[#7B1F2B] font-bold hover:underline"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-650 mb-1.5 font-sans">
                      Parent / Guardian Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      placeholder="e.g., Swaminathan K."
                      className="w-full border rounded-lg px-4 py-2.5 text-sm bg-[#FAF8F4] focus:outline-none focus:ring-1 focus:ring-[#1B3C8A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-650 mb-1.5 font-sans">
                      Child's Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.childName}
                      onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                      placeholder="e.g., Harish Swaminathan"
                      className="w-full border rounded-lg px-4 py-2.5 text-sm bg-[#FAF8F4] focus:outline-none focus:ring-1 focus:ring-[#1B3C8A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-650 mb-1.5 font-sans">
                      Applying for Class *
                    </label>
                    <select
                      value={formData.applyingClass}
                      onChange={(e) => setFormData({ ...formData, applyingClass: e.target.value })}
                      className="w-full border rounded-lg px-4 py-2.5 text-sm bg-[#FAF8F4] focus:outline-none"
                    >
                      <option value="lkg">LKG / UKG</option>
                      <option value="class1-5">Class I - V</option>
                      <option value="class6-8">Class VI - VIII</option>
                      <option value="class9">Class IX</option>
                      <option value="class11-sci">Class XI (Science Stream)</option>
                      <option value="class11-com">Class XI (Commerce Stream)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-650 mb-1.5 font-sans">
                      Contact Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g., 98456 12345"
                      className="w-full border rounded-lg px-4 py-2.5 text-sm bg-[#FAF8F4] focus:outline-none focus:ring-1 focus:ring-[#1B3C8A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-650 mb-1.5 font-sans">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g., parent@gmail.com"
                    className="w-full border rounded-lg px-4 py-2.5 text-sm bg-[#FAF8F4] focus:outline-none focus:ring-1 focus:ring-[#1B3C8A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-650 mb-1.5 font-sans">
                    Secondary Remarks / Specific Aspirations or Boards
                  </label>
                  <textarea
                    rows={4}
                    value={formData.desc}
                    onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                    placeholder="Mention previous school details, sports honors, language, etc."
                    className="w-full border rounded-lg px-4 py-2.5 text-sm bg-[#FAF8F4] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#1B3C8A] text-[#C9A84C] font-bold py-3.5 px-6 rounded-lg shadow hover:bg-[#102760] transition cursor-pointer text-center text-sm font-sans uppercase tracking-widest mt-2"
                >
                  Submit Official Admissions Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Right: Checklists & Sidebars */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* Checklist of required documents */}
            <div className="bg-white border border-[#C9A84C]/25 rounded-2xl p-6 md:p-8">
              <h4 className="font-serif font-bold text-lg text-[#1B3C8A] mb-4 flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5 text-[#C9A84C]" /> Required Documents Checklist
              </h4>
              <ul className="flex flex-col gap-3.5 text-xs text-slate-600 font-sans leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-[#C9A84C] font-bold">✓</span>
                  <span>Corporation / Municipal Authority Birth Certificate copy</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9A84C] font-bold">✓</span>
                  <span>Previous school Transfer Certificate (TC) original copy (for Class II and above)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9A84C] font-bold">✓</span>
                  <span>Previous Academic Marks sheet copy</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9A84C] font-bold">✓</span>
                  <span>Passport size photograph of the child (4 copies) and parents (2 copies each)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9A84C] font-bold">✓</span>
                  <span>Aadhar Card copy of child and parents (Address Validation)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9A84C] font-bold">✓</span>
                  <span>Community certificate copy (for reservation/scholarship records)</span>
                </li>
              </ul>
            </div>

            {/* Helpline banner */}
            <div className="bg-[#1B3C8A] text-white rounded-2xl border border-[#C9A84C]/30 p-6 flex items-center gap-4">
              <div className="p-3 bg-white/10 rounded-full text-[#C9A84C]">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] bg-[#C9A84C] text-[#1B3C8A] font-bold uppercase tracking-wider px-2 py-0.5 rounded">Admissions Helpline</span>
                <span className="text-base font-bold font-serif block mt-1">{data.school.phone}</span>
                <span className="text-[11px] text-slate-300 block">Direct Line: Monday - Saturday 8:30 AM to 4:00 PM</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Fee structure table */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            title="SMC Sanctioned Fee Framework"
            subtitle="The annual educational fees approved by the school management trust, maintaining proportional transparency."
          />

          <div className="bg-white rounded-xl shadow-md border overflow-hidden max-w-4xl mx-auto mt-10">
            {/* Headers */}
            <div className="bg-[#1B3C8A] text-white py-4 px-6 md:grid md:grid-cols-4 text-sm font-semibold text-center hidden">
              <div className="md:text-left md:pl-6">Class Wing</div>
              <div>Term Assessment Fee</div>
              <div>Annual Tuition Fee</div>
              <div>Total Tuition (Year)</div>
            </div>

            {/* Rows */}
            <div className="divide-y text-slate-700 text-sm">
              {fees.map((fee, idx) => (
                <div
                  key={idx}
                  className="p-5 md:p-4 text-center grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-0 items-center hover:bg-slate-50 transition"
                >
                  <div className="font-bold font-serif text-[#1B3C8A] md:text-left md:pl-6">{fee.class}</div>
                  <div className="text-xs md:text-sm">{fee.termFee}</div>
                  <div className="text-xs md:text-sm">{fee.tuition}</div>
                  <div className="font-bold text-[#7B1F2B] text-base md:text-sm">{fee.total}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-6">
            <p className="text-[11px] text-gray-500 max-w-xl mx-auto">
              Note: Admissions Registration fee (non-refundable) of ₹500 is charged at enrollment. All school uniforms and book list supplies are sold separately at the campus cooperative depot.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
