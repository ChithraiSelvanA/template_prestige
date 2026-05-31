"use client";
import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { isValidImageUrl } from '@/core/utils/url';
import SchoolCrest from './SchoolCrest';

interface FooterProps {
  school: {
    name: string;
    logoUrl?: string;
    slogan?: string;
    phone?: string;
    email?: string;
    address?: string;
  };
  contactDetails?: Array<{
    phone: string;
    email: string;
    address: string;
    facebook?: string;
    instagram?: string;
    youtube?: string;
    officeHours?: string;
  }>;
}

export default function Footer({ school, contactDetails = [] }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const contact = contactDetails?.[0] || {
    phone: school?.phone || "044-24567890",
    email: school?.email || "admissions@stthomasprestige.edu.in",
    address: school?.address || "12, Grand Southern Trunk Road, Guindy, Chennai",
    facebook: "",
    instagram: "",
    youtube: "",
    officeHours: "Monday - Saturday: 8:30 AM - 4:00 PM",
  };

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Academics', href: '/academics' },
    { label: 'Admissions', href: '/admission' },
    { label: 'School Events', href: '/events' },
    { label: 'Photo Gallery', href: '/gallery' },
    { label: 'Mandatory Disclosure', href: '/disclosure' },
  ];

  const cleanPhone = (contact.phone || "").replace(/\D/g, '');

  return (
    <footer className="bg-[#1B3C8A] text-white border-t-4 border-[#C9A84C] relative overflow-hidden">
      
      {/* Upper footer grid */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Column 1: Branding & Slogan */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <SchoolCrest className="w-13 h-13 shrink-0" />
            <h3 className="font-serif text-lg font-bold tracking-tight text-white">
              {school?.name || "St. Thomas Prestige"}
            </h3>
          </div>
          {school?.slogan && (
            <p className="text-gray-300 text-sm italic leading-relaxed">
              "{school.slogan}"
            </p>
          )}
          <p className="text-xs text-slate-400 leading-snug mt-2">
            A premier CBSE & Matriculation Senior Secondary Academy catering to excellence in academic lore and physical diligence.
          </p>
          <div className="text-xs text-slate-400 mt-2 font-semibold">
            Powered by <span className="text-[#C9A84C]">eddesk SaaS</span>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider mb-6">
            Quick Links
          </h4>
          <ul className="flex flex-col gap-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-gray-300 hover:text-[#C9A84C] text-sm transition duration-150 flex items-center gap-1.5 focus:outline-none"
                >
                  <span className="text-[#C9A84C]/50 text-xs">■</span> {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact details */}
        <div>
          <h4 className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider mb-6">
            Get In Touch
          </h4>
          <div className="flex flex-col gap-4 text-sm text-gray-300">
            <div className="flex gap-3 items-start">
              <MapPin className="w-5 h-5 text-[#C9A84C] shrink-0 mt-0.5" />
              <span>{contact.address || school?.address}</span>
            </div>
            
            <div className="flex gap-3 items-center">
              <Phone className="w-4 h-4 text-[#C9A84C] shrink-0" />
              <a href={`tel:${contact.phone}`} className="hover:text-[#C9A84C] transition duration-150">
                {contact.phone}
              </a>
            </div>

            <div className="flex gap-3 items-center">
              <Mail className="w-4 h-4 text-[#C9A84C] shrink-0" />
              <a href={`mailto:${contact.email}`} className="hover:text-[#C9A84C] transition duration-150 break-all">
                {contact.email}
              </a>
            </div>

            {cleanPhone && (
              <a
                href={`https://wa.me/91${cleanPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600/50 transition duration-200 px-3 py-2 rounded-lg text-xs font-semibold w-fit mt-1"
              >
                <MessageCircle className="w-4 h-4" />
                Chat with Admissions
              </a>
            )}
          </div>
        </div>

        {/* Column 4: Social Accounts & Office Timings */}
        <div>
          <h4 className="text-[#C9A84C] font-semibold text-sm uppercase tracking-wider mb-6">
            Connecting With Us
          </h4>
          <div className="flex flex-col gap-4 text-sm text-gray-300">
            <p className="text-xs leading-relaxed text-slate-400">
              For updates, announcements, and celebration reports, follow our verified handles:
            </p>
            <div className="flex gap-3">
              {contact.facebook && (
                <a
                  href={contact.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-slate-800 hover:bg-[#1B3C8A]/50 border border-[#C9A84C]/20 hover:border-[#C9A84C] text-slate-300 hover:text-[#C9A84C] rounded-full transition duration-150 cursor-pointer"
                  aria-label="Facebook Link"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {contact.instagram && (
                <a
                  href={contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-slate-800 hover:bg-[#1B3C8A]/50 border border-[#C9A84C]/20 hover:border-[#C9A84C] text-slate-300 hover:text-[#C9A84C] rounded-full transition duration-150 cursor-pointer"
                  aria-label="Instagram Link"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {contact.youtube && (
                <a
                  href={contact.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-slate-800 hover:bg-[#1B3C8A]/50 border border-[#C9A84C]/20 hover:border-[#C9A84C] text-slate-300 hover:text-[#C9A84C] rounded-full transition duration-150 cursor-pointer"
                  aria-label="YouTube Link"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              )}
            </div>
            {contact.officeHours && (
              <div className="mt-4 pt-4 border-t border-slate-700/50">
                <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider mb-1">
                  Office Hours:
                </span>
                <p className="text-xs text-gray-300 leading-snug">
                  {contact.officeHours}
                </p>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Bottom Bar: Copyrights & Attribution */}
      <div className="bg-[#102760] border-t border-[#C9A84C]/20 py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            © {currentYear} {school?.name || "St. Thomas Prestige Academy"}. All Rights Reserved.
          </p>
          <p className="text-[11px]">
            Website designed and implemented by <span className="text-white font-medium">eddesk SaaS Engine</span>
          </p>
        </div>
      </div>

    </footer>
  );
}
