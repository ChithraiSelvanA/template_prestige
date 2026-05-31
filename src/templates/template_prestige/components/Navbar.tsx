"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Award, ChevronRight, Phone } from 'lucide-react';
import { isValidImageUrl } from '@/core/utils/url';
import { motion, AnimatePresence } from 'motion/react';
import SchoolCrest from './SchoolCrest';

interface NavbarProps {
  school: {
    name: string;
    logoUrl?: string;
    phone?: string;
    slug?: string;
  };
  activePath?: string;
  announcements?: Array<{
    key: string;
    title: string;
    message: string;
    isActive: boolean;
  }>;
}

export default function Navbar({ school, activePath = '/', announcements = [] }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Academics', href: '/academics' },
    { label: 'Activities', href: '/activities' },
    { label: 'Admission', href: '/admission' },
    { label: 'Events', href: '/events' },
    { label: 'Faculty', href: '/faculty' },
    { label: 'Infrastructure', href: '/infrastructure' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Disclosure', href: '/disclosure' },
  ];

  const activeAnnouncements = (announcements ?? []).filter(a => a.isActive);

  // Helper to determine if a link is active
  const isActive = (href: string) => {
    if (href === '/') {
      return activePath === '/' || activePath === '';
    }
    return activePath === href;
  };

  return (
    <header className="sticky top-0 z-50 w-full flex flex-col shadow-md">
      {/* Primary Navigation Bar */}
      <nav className="bg-[#1B3C8A] border-b border-[#C9A84C]/20 w-full text-white transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Left: School Logo & Branding */}
          <Link href="/" className="flex items-center gap-3 group focus:outline-none">
            <SchoolCrest className="w-13 h-13 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shrink-0" />
            <div className="flex flex-col animate-fadeIn">
              <span className="font-serif leading-tight font-bold text-base md:text-lg tracking-tight group-hover:text-[#C9A84C] transition duration-200">
                {school?.name || "St. Thomas Prestige Academy"}
              </span>
              <span className="text-[10px] uppercase font-sans tracking-widest text-slate-300 leading-none">
                Tamil Nadu • CBSE Affiliated
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1.5 xl:gap-3">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-2.5 py-1.5 text-xs xl:text-sm font-medium tracking-tight rounded-md transition-colors duration-300 hover:text-[#C9A84C] focus:outline-none ${
                    active ? 'text-[#C9A84C]' : 'text-slate-100'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  {active && (
                    <motion.span
                      layoutId="activeNavbarUnderline"
                      className="absolute bottom-0 left-1 right-1 h-[2.5px] bg-[#C9A84C] rounded-full"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right: Admission Action Button */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/admission"
              className="bg-[#C9A84C] text-[#1B3C8A] font-sans font-bold text-xs xl:text-sm px-4.5 py-2.5 rounded-lg border border-[#C9A84C] hover:bg-transparent hover:text-[#C9A84C] transition-all duration-300 shadow-md focus:outline-none hover:shadow-lg hover:scale-105 active:scale-95"
            >
              Admission Enquiry
            </Link>
          </div>

          {/* Mobile hamburger menu trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-100 hover:text-[#C9A84C] rounded-lg transition duration-200 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile Menu Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="block lg:hidden bg-[#1B3C8A]/98 border-b-2 border-[#C9A84C] w-full text-white backdrop-blur-md overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-2">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ delay: idx * 0.03, duration: 0.25 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition duration-150 font-medium text-sm ${
                      isActive(link.href)
                        ? 'bg-[#FAF8F4]/10 text-[#C9A84C] border-l-2 border-[#C9A84C]'
                        : 'text-slate-100 hover:bg-[#FAF8F4]/5'
                    }`}
                  >
                    {link.label}
                    <ChevronRight className="w-4 h-4 opacity-70" />
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ delay: navLinks.length * 0.03, duration: 0.3 }}
                className="mt-4 pt-4 border-t border-slate-700/50 flex flex-col gap-3"
              >
                <Link
                  href="/admission"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center bg-[#C9A84C] text-[#1B3C8A] font-bold text-sm py-3 rounded-lg block hover:bg-yellow-500 transition-colors duration-200"
                >
                  Admission Enquiry
                </Link>
                {school?.phone && (
                  <a
                    href={`tel:${school.phone}`}
                    className="flex items-center justify-center gap-2 text-xs text-slate-300 py-1"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C9A84C]" />
                    Call Office: {school.phone}
                  </a>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Announcement Scrolling Marquee Block */}
      {activeAnnouncements.length > 0 && (
        <div className="bg-[#FAF8F4] border-b border-[#C9A84C]/30 h-10 w-full flex items-center overflow-hidden">
          <div className="bg-[#7B1F2B] text-white text-xs px-4 h-full flex items-center font-bold tracking-wider shrink-0 uppercase z-10 border-r border-[#C9A84C]/40">
            Announcements
          </div>
          <div className="relative w-full overflow-hidden flex items-center h-full">
            <div className="absolute whitespace-nowrap flex gap-12 items-center text-xs font-semibold text-[#1B3C8A] animate-marquee">
              {activeAnnouncements.map((announce, idx) => (
                <span key={announce.key || idx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7B1F2B]" />
                  <span className="text-[#7B1F2B] font-bold mr-1">[{announce.title}]</span>
                  <span>{announce.message}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
