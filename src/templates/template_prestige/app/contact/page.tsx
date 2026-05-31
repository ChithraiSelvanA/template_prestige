"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Clock, MessageCircle, Send, CheckCircle } from 'lucide-react';
import { TenantViewModel } from '@/core/viewmodels/tenant.viewmodel';
import SectionHeader from '../../components/SectionHeader';

interface ContactProps {
  data: TenantViewModel;
}

export default function Contact({ data }: ContactProps) {
  const [msgSent, setMsgSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', msg: '' });

  const contact = data.contactDetails?.[0] || {
    phone: data.school.phone,
    email: data.school.email,
    address: data.school.address,
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15545.4!2d80.2078!3d12.9902!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52671!2sGuindy%2C%20Chennai!5e0!3m2!1sen!2sin!4v1",
    officeHours: "Monday - Saturday: 8:30 AM - 4:00 PM (Closed on Sundays)",
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Name and Phone Number are required.");
      return;
    }
    setMsgSent(true);
  };

  const cleanPhone = (contact.phone || "").replace(/\D/g, '');

  return (
    <div className="fade-in bg-[#FAF8F4] min-h-screen">
      
      {/* Page Hero Banner */}
      <section className="bg-[#1B3C8A] border-b-4 border-[#C9A84C] py-16 text-white text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center gap-2">
          <span className="text-[11px] uppercase tracking-widest text-[#C9A84C] font-bold">
            Connect With Office
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold">Contact Directory</h1>
          <div className="flex items-center gap-2 text-xs font-sans mt-2 text-slate-300">
            <Link href="/" className="hover:text-[#C9A84C]">Home</Link>
            <span>•</span>
            <span className="text-[#C9A84C] font-bold">Contact Us</span>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A84C]/5 rounded-full filter blur-3xl" />
      </section>

      {/* Primary columns block */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            title="School Administrative Offices"
            subtitle="Plan a visit, coordinate dialogue with coordinators, or connect for details during our standard operational timings."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-10">
            
            {/* Left Column: Contact details */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              <div className="bg-[#FAF8F4] border border-[#C9A84C]/25 rounded-2xl p-6 flex items-start gap-4 shadow-sm">
                <div className="p-3 bg-[#1B3C8A]/10 text-[#1B3C8A] rounded-xl border border-[#1B3C8A]/10 shrink-0 mt-1">
                  <MapPin className="w-5 h-5 text-[#C9A84C]" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-[#1B3C8A] mb-1">Administrative Center</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    {contact.address || data.school.address}
                  </p>
                </div>
              </div>

              <div className="bg-[#FAF8F4] border border-[#C9A84C]/25 rounded-2xl p-6 flex items-start gap-4 shadow-sm">
                <div className="p-3 bg-[#1B3C8A]/10 text-[#1B3C8A] rounded-xl border border-[#1B3C8A]/10 shrink-0 mt-1">
                  <Phone className="w-5 h-5 text-[#C9A84C]" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-[#1B3C8A] mb-1">Direct Help Desk</h4>
                  <a href={`tel:${contact.phone || data.school.phone}`} className="text-xs text-[#1B3C8A] font-sans font-bold hover:underline block">
                    {contact.phone || data.school.phone}
                  </a>
                  <span className="text-[10px] text-gray-400 font-sans">Registrar / admissions line</span>
                </div>
              </div>

              <div className="bg-[#FAF8F4] border border-[#C9A84C]/25 rounded-2xl p-6 flex items-start gap-4 shadow-sm">
                <div className="p-3 bg-[#1B3C8A]/10 text-[#1B3C8A] rounded-xl border border-[#1B3C8A]/10 shrink-0 mt-1">
                  <Mail className="w-5 h-5 text-[#C9A84C]" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-[#1B3C8A] mb-1">Electronic Support</h4>
                  <a href={`mailto:${contact.email || data.school.email}`} className="text-xs text-[#1B3C8A] font-sans font-bold hover:underline block break-all">
                    {contact.email || data.school.email}
                  </a>
                </div>
              </div>

              <div className="bg-[#FAF8F4] border border-[#C9A84C]/25 rounded-2xl p-6 flex items-start gap-4 shadow-sm">
                <div className="p-3 bg-[#1B3C8A]/10 text-[#1B3C8A] rounded-xl border border-[#1B3C8A]/10 shrink-0 mt-1">
                  <Clock className="w-5 h-5 text-[#C9A84C]" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-[#1B3C8A] mb-1">Operational Hours</h4>
                  <p className="text-xs text-slate-600 font-sans leading-relaxed">
                    {contact.officeHours}
                  </p>
                </div>
              </div>

              {cleanPhone && (
                <a
                  href={`https://wa.me/91${cleanPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 px-6 rounded-xl shadow focus:outline-none flex items-center justify-center gap-2.5 text-xs uppercase tracking-widest font-sans mt-2 hover:scale-103 cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" /> Chat via WhatsApp Connect
                </a>
              )}

            </div>

            {/* Right Column: Google Maps Integrator */}
            <div className="lg:col-span-8 rounded-2xl overflow-hidden border-2 border-[#C9A84C] relative shadow-md h-[430px]">
              {contact.mapUrl ? (
                <iframe
                  title="St Thomas Prestige Location Map"
                  src={contact.mapUrl}
                  className="w-full h-full border-none"
                  allowFullScreen
                  loading="lazy"
                />
              ) : (
                <div className="bg-slate-100 flex flex-col justify-center items-center h-full text-slate-400">
                  <span>Google Maps loader unconfigured</span>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Floating contact query form */}
      <section className="py-20 bg-[#FAF8F4] border-b border-[#C9A84C]/10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white rounded-2xl shadow-md border p-8 md:p-10">
            <h3 className="font-serif font-bold text-2xl text-[#1B3C8A] mb-2 text-center">
              Direct Administrative Query
            </h3>
            <p className="text-xs text-gray-500 text-center font-sans mb-8 max-w-xl mx-auto">
              Have specific questions regarding Class streams, bus routes, or trust regulations? Send a direct dispatch to our registrar desk.
            </p>

            {msgSent ? (
              <div className="bg-yellow-50/50 border border-[#C9A84C] rounded-xl p-8 text-center">
                <CheckCircle className="w-12 h-12 text-[#C9A84C] mx-auto mb-3" />
                <h4 className="font-serif font-bold text-[#1B3C8A] text-xl mb-1">Message Dispatched!</h4>
                <p className="text-xs text-gray-600 font-sans mb-4 leading-relaxed">
                  Thank you! Your query has been filed under ID: #STP-{Math.floor(Math.random() * 9000 + 1000)}. Our school secretariat will connect with you shortly.
                </p>
                <button
                  onClick={() => setMsgSent(false)}
                  className="text-xs text-[#7B1F2B] font-bold hover:underline"
                >
                  Submit Another Question
                </button>
              </div>
            ) : (
              <form onSubmit={handleSend} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-650 mb-1 font-sans">Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., Harini S."
                      className="w-full border rounded-lg px-4 py-2 text-sm bg-[#FAF8F4] focus:outline-none focus:ring-1 focus:ring-[#1B3C8A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-650 mb-1 font-sans">Contact Phone *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g., +91 93245 XXXXX"
                      className="w-full border rounded-lg px-4 py-2 text-sm bg-[#FAF8F4] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-650 mb-1 font-sans">Your Message</label>
                  <textarea
                    rows={4}
                    value={formData.msg}
                    onChange={(e) => setFormData({ ...formData, msg: e.target.value })}
                    placeholder="Describe your doubts regarding administrative procedures..."
                    className="w-full border rounded-lg px-4 py-2 text-sm bg-[#FAF8F4] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#1B3C8A] text-[#C9A84C] font-bold py-3 px-6 rounded-lg shadow hover:bg-[#102760] transition cursor-pointer text-center text-xs uppercase tracking-widest font-sans inline-flex items-center justify-center gap-2 mt-2"
                >
                  <Send className="w-4 h-4" /> Dispatch Administrative Query
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}
