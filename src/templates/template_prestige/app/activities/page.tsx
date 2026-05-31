"use client";
import React from 'react';
import Link from 'next/link';
import { Target, Trophy, Music, HelpCircle } from 'lucide-react';
import { TenantViewModel } from '@/core/viewmodels/tenant.viewmodel';
import SectionHeader from '../../components/SectionHeader';

interface ActivitiesProps {
  data: TenantViewModel;
}

export default function Activities({ data }: ActivitiesProps) {
  const activities = (data.achievements ?? []).filter(ach => ach.category.toLowerCase() !== 'academic');

  const defaults = [
    {
      title: "Vocal Carnatic Music & Mridangam Training",
      description: "Rooted in Tamil Nadu's majestic classical heritage, scholars undergo rigorous vocal scales training and rhythm structures under veteran experts.",
      tag: "Culture"
    },
    {
      title: "Tamil Literary & Debate Association",
      description: "Sharpening critical speech, public dialogues, essay metrics, and state level oratorical tournament representations weekly.",
      tag: "Arts"
    },
    {
      title: "Prestige Elite Football & Athletic Zonal Hub",
      description: "Clay courts, trained tactical guidance, standard layout grids. Direct representations in school sports boards, state leagues, CBSE championships.",
      tag: "Sports"
    }
  ];

  return (
    <div className="fade-in bg-[#FAF8F4] min-h-screen">
      
      {/* Page Hero Banner */}
      <section className="bg-[#1B3C8A] border-b-4 border-[#C9A84C] py-16 text-white text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center gap-2">
          <span className="text-[11px] uppercase tracking-widest text-[#C9A84C] font-bold">
            Co-curricular Prowess
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold">Activities & Clubs</h1>
          <div className="flex items-center gap-2 text-xs font-sans mt-2 text-slate-300">
            <Link href="/" className="hover:text-[#C9A84C]">Home</Link>
            <span>•</span>
            <span className="text-[#C9A84C] font-bold">Club Activities</span>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A84C]/5 rounded-full filter blur-3xl" />
      </section>

      {/* Structured extracurricular offerings */}
      <section className="py-20 bg-white border-b border-[#C9A84C]/10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            title="SMC Guided Clubs & Creative Hubs"
            subtitle="Encouraging aesthetic refinement, athletic endurance, and cognitive growth beyond syllabus boundaries."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            
            {/* Club 1 */}
            <div className="border border-slate-150 rounded-xl bg-[#FAF8F4] p-8 flex flex-col justify-between">
              <div>
                <div className="p-3 bg-red-50 text-[#7B1F2B] border border-rose-200 rounded-xl mb-6 w-fit">
                  <Music className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-xl text-[#1B3C8A] mb-3">Arts & Cultural Societies</h3>
                <p className="text-xs md:text-sm text-gray-500 font-sans leading-relaxed">
                  Traditional Carnatic disciplines, Bharatanatyam mudra workshops, canvas paintings, clay crafts, and regional South Indian folk instrumental programs.
                </p>
              </div>
              <span className="text-[10px] text-[#C9A84C] font-bold uppercase tracking-widest mt-6">Meetings: Every Thu Afternoon</span>
            </div>

            {/* Club 2 */}
            <div className="border border-slate-150 rounded-xl bg-[#FAF8F4] p-8 flex flex-col justify-between">
              <div>
                <div className="p-3 bg-yellow-50 text-[#C9A84C] border border-[#C9A84C]/30 rounded-xl mb-6 w-fit">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-xl text-[#1B3C8A] mb-3">Athletics & Physical Training</h3>
                <p className="text-xs md:text-sm text-gray-500 font-sans leading-relaxed">
                  Systematic training programs targeting interscholastic sports meets. Dedicated coaches for track and field, archery, volleyball, clay basketball courts, and yogic stretching.
                </p>
              </div>
              <span className="text-[10px] text-[#C9A84C] font-bold uppercase tracking-widest mt-6">Training: Daily Slots post-3 PM</span>
            </div>

            {/* Club 3 */}
            <div className="border border-slate-150 rounded-xl bg-[#FAF8F4] p-8 flex flex-col justify-between">
              <div>
                <div className="p-3 bg-[#1B3C8A]/10 text-[#1B3C8A] border border-[#1B3C8A]/10 rounded-xl mb-6 w-fit">
                  <Trophy className="w-6 h-6 text-[#C9A84C]" />
                </div>
                <h3 className="font-serif font-bold text-xl text-[#1B3C8A] mb-3">Tamil Literary & Public Speech</h3>
                <p className="text-xs md:text-sm text-gray-500 font-sans leading-relaxed">
                  Honing oratorical skills, English debates, creative essays writing, school journal editors cell, and spelling guilds to target regional merit tournaments.
                </p>
              </div>
              <span className="text-[10px] text-[#C9A84C] font-bold uppercase tracking-widest mt-6">Meetings: Every Mon (Zonals)</span>
            </div>

          </div>
        </div>
      </section>

      {/* List of active student accomplishments */}
      <section className="py-20 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            title="Non-Academic Honors & Triumphs"
            subtitle="Celebrating recent trophies and shields earned by our outstanding student clubs and athletic units in Tamil Nadu."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            {activities.map((ach, idx) => (
              <div key={idx} className="bg-white border rounded-xl p-6 shadow-sm flex flex-col justify-between border-slate-150">
                <div>
                  <span className="text-[10px] bg-[#7B1F2B] text-white px-2.5 py-1 rounded font-bold uppercase tracking-widest">
                    {ach.year} • {ach.awardLevel}
                  </span>
                  <h3 className="font-serif font-bold text-base text-[#1B3C8A] mt-4 mb-2 leading-snug">
                    {ach.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans line-clamp-3">
                    {ach.description}
                  </p>
                </div>
                <div className="border-t pt-3 mt-4 flex items-center justify-between text-[11px] font-bold">
                  <span className="text-[#C9A84C] uppercase tracking-wide">Category</span>
                  <span className="text-[#7B1F2B] uppercase tracking-wide">{ach.category}</span>
                </div>
              </div>
            ))}

            {activities.length === 0 && defaults.map((item, key) => (
              <div key={key} className="bg-white border rounded-xl p-6 shadow-sm flex flex-col justify-between border-slate-150">
                <div>
                  <span className="text-[10px] bg-[#1B3C8A] text-white px-2.5 py-1 rounded font-bold uppercase tracking-widest">
                    Permanent Club
                  </span>
                  <h3 className="font-serif font-bold text-base text-[#1B3C8A] mt-4 mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>
                <div className="border-t pt-3 mt-4 flex items-center justify-between text-[11px] font-bold">
                  <span className="text-[#C9A84C] uppercase tracking-wide">Category</span>
                  <span className="text-[#1B3C8A] uppercase tracking-wide">{item.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
