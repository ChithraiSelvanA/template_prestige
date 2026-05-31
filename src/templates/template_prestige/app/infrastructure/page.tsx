"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Snowflake, Video, HelpCircle } from 'lucide-react';
import { TenantViewModel } from '@/core/viewmodels/tenant.viewmodel';
import SectionHeader from '../../components/SectionHeader';
import Image from 'next/image';

interface InfrastructureProps {
  data: TenantViewModel;
}

export default function Infrastructure({ data }: InfrastructureProps) {
  const infraItems = data.infrastructure ?? [];
  const [selectedTag, setSelectedTag] = useState('all');

  // Filter keys
  const tags = ['all', ...Array.from(new Set(infraItems.map(item => item.tag.toLowerCase())))];

  const filteredItems = selectedTag === 'all'
    ? infraItems
    : infraItems.filter(item => item.tag.toLowerCase() === selectedTag);

  return (
    <div className="fade-in bg-[#FAF8F4] min-h-screen">
      
      {/* Page Hero Banner */}
      <section className="bg-[#1B3C8A] border-b-4 border-[#C9A84C] py-16 text-white text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center gap-2">
          <span className="text-[11px] uppercase tracking-widest text-[#C9A84C] font-bold">
            World-class Campus
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold">Our Infrastructure</h1>
          <div className="flex items-center gap-2 text-xs font-sans mt-2 text-slate-300">
            <Link href="/" className="hover:text-[#C9A84C]">Home</Link>
            <span>•</span>
            <span className="text-[#C9A84C] font-bold">Infrastructure</span>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#7B1F2B]/5 rounded-full filter blur-3xl" />
      </section>

      {/* Facilities categories filter tabs */}
      <section className="py-12 bg-white border-b border-[#C9A84C]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-2">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-150 focus:outline-none cursor-pointer ${
                  selectedTag === tag
                    ? 'bg-[#1B3C8A] text-[#C9A84C] border-[#1B3C8A] shadow-md'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid of campus facilities */}
      <section className="py-20 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            title="Explore Our State-of-the-Art Facilities"
            subtitle="Providing a pristine ecosystem where children enjoy scientific diagnostics, active physical trainings, and silent deep study spheres."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            {filteredItems.map((item, idx) => (
              <div
                key={item.key || idx}
                className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-100 flex flex-col lg:flex-row hover:shadow-xl transition-all duration-300"
              >
                {/* Left image */}
                <div className="relative h-60 lg:h-auto lg:w-2/5 shrink-0">
                  <Image
                    src={item.imageUrl || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=600"}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-[#7B1F2B] text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1.5 rounded">
                    {item.tag || "Facility"}
                  </div>
                </div>

                {/* Right text details */}
                <div className="p-8 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="font-serif font-bold text-xl text-[#1B3C8A] mb-3 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs md:text-sm text-gray-500 font-sans leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-400">
                    <span className="uppercase tracking-widest">Prestige Facility</span>
                    <span className="text-[#C9A84C] uppercase tracking-widest">Active</span>
                  </div>
                </div>
              </div>
            ))}
            {filteredItems.length === 0 && (
              <div className="col-span-full text-center py-6 text-slate-400">
                No facilities match this category selector.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Safety and Standards list callout */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <SectionHeader
            title="SMC Standards & Safety compliance"
            subtitle="The trust ensures world-class compliance in sanitation, emergency fire-escapes, and physical parameters."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="p-5 border border-slate-100 rounded-lg bg-[#FAF8F4]">
              <span className="text-xs font-bold text-[#7B1F2B] uppercase block mb-1">Water & Sanitation</span>
              <p className="text-xs text-gray-500 font-sans leading-relaxed">
                RO-purified drinking coolers installed across all academic corridors, complying with state health codes.
              </p>
            </div>
            <div className="p-5 border border-slate-100 rounded-lg bg-[#FAF8F4]">
              <span className="text-xs font-bold text-[#7B1F2B] uppercase block mb-1">CCTV Monitoring</span>
              <p className="text-xs text-gray-500 font-sans leading-relaxed">
                Over 120+ active surveillance cameras monitoring administrative, corridors, play-fields, and gates continuously.
              </p>
            </div>
            <div className="p-5 border border-slate-100 rounded-lg bg-[#FAF8F4]">
              <span className="text-xs font-bold text-[#7B1F2B] uppercase block mb-1">Fire Safety certified</span>
              <p className="text-xs text-gray-500 font-sans leading-relaxed">
                Full hydrants arrays, certified pressure extinguishers, and systematic mock evacuations every semester.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
