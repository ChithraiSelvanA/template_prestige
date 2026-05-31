"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Calendar as CalIcon, Clock, MapPin, Grid, Flame } from 'lucide-react';
import { TenantViewModel } from '@/core/viewmodels/tenant.viewmodel';
import SectionHeader from '../../components/SectionHeader';
import Image from 'next/image';

interface EventsProps {
  data: TenantViewModel;
}

export default function Events({ data }: EventsProps) {
  const allEvents = data.events ?? [];
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['all', 'culture', 'sports', 'academic'];

  const filteredEvents = activeCategory === 'all'
    ? allEvents
    : allEvents.filter(e => e.category.toLowerCase() === activeCategory);

  return (
    <div className="fade-in bg-[#FAF8F4] min-h-screen">
      
      {/* Page Hero Banner */}
      <section className="bg-[#1B3C8A] border-b-4 border-[#C9A84C] py-16 text-white text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center gap-2">
          <span className="text-[11px] uppercase tracking-widest text-[#C9A84C] font-bold">
            Campus Calendar
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold">Latest School Events</h1>
          <div className="flex items-center gap-2 text-xs font-sans mt-2 text-slate-300">
            <Link href="/" className="hover:text-[#C9A84C]">Home</Link>
            <span>•</span>
            <span className="text-[#C9A84C] font-bold">School Events</span>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A84C]/5 rounded-full filter blur-3xl" />
      </section>

      {/* Category tabs filters */}
      <section className="py-10 bg-white border-b border-[#C9A84C]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition duration-150 focus:outline-none cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#1B3C8A] text-[#C9A84C] border-[#1B3C8A] shadow-sm'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid of actual events listing */}
      <section className="py-20 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            title="SMC Sanctioned Academic & Extracurricular Events"
            subtitle="Follow our student activities reports, athletic meets schedule, and cultural celebrations."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            {filteredEvents.map((event, idx) => (
              <div
                key={event.key || idx}
                className="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition duration-200 flex flex-col h-full hover:border-[#C9A84C]/40"
              >
                <div className="relative h-48 w-full shrink-0 bg-slate-100">
                  <Image
                    src={event.imageUrl || "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=85&w=600"}
                    alt={event.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-[#7B1F2B] text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1.5 rounded shadow">
                    {event.category || "Event"}
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex items-center gap-2 text-[#7B1F2B] text-xs font-medium mb-3">
                      <Clock className="w-3.5 h-3.5" />
                      <span>
                        {new Date(event.eventDate).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-[#1B3C8A] text-lg mb-2 leading-snug">
                      {event.title}
                    </h3>
                    <p className="text-gray-500 text-xs font-sans line-clamp-3 leading-relaxed mb-4">
                      {event.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] text-gray-500 border-t pt-3 mt-auto">
                    <MapPin className="w-3.5 h-3.5 text-[#C9A84C]" />
                    <span className="truncate">{event.location}</span>
                  </div>
                </div>
              </div>
            ))}
            {filteredEvents.length === 0 && (
              <div className="col-span-full text-center py-6 text-slate-400">
                No scheduled activities found. Check CBSE Academic calendar.
              </div>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}
