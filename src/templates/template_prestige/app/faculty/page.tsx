"use client";
import React from 'react';
import Link from 'next/link';
import { Users, GraduationCap, Award, ShieldCheck, Heart } from 'lucide-react';
import { TenantViewModel } from '@/core/viewmodels/tenant.viewmodel';
import SectionHeader from '../../components/SectionHeader';
import Image from 'next/image';

interface FacultyProps {
  data: TenantViewModel;
}

export default function Faculty({ data }: FacultyProps) {
  const teachers = data.faculty ?? [];

  return (
    <div className="fade-in bg-[#FAF8F4] min-h-screen">
      
      {/* Page Hero Banner */}
      <section className="bg-[#1B3C8A] border-b-4 border-[#C9A84C] py-16 text-white text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center gap-2">
          <span className="text-[11px] uppercase tracking-widest text-[#C9A84C] font-bold">
            Certified Instructors
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold">Meet Our Educators</h1>
          <div className="flex items-center gap-2 text-xs font-sans mt-2 text-slate-300">
            <Link href="/" className="hover:text-[#C9A84C]">Home</Link>
            <span>•</span>
            <span className="text-[#C9A84C] font-bold">Our Faculty</span>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A84C]/5 rounded-full filter blur-3xl" />
      </section>

      {/* Teachers count & statistics bar */}
      <section className="bg-[#102760] text-white py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center justify-center">
            <Users className="w-6 h-6 text-[#C9A84C] mb-2" />
            <span className="text-2xl md:text-3.5xl font-extrabold font-serif text-[#C9A84C]">
              150+
            </span>
            <span className="text-[10px] text-slate-300 uppercase tracking-widest font-sans mt-1">Total Mentors</span>
          </div>
          <div className="flex flex-col items-center justify-center">
            <GraduationCap className="w-6 h-6 text-[#C9A84C] mb-2" />
            <span className="text-2xl md:text-3.5xl font-extrabold font-serif text-[#C9A84C]">
              100%
            </span>
            <span className="text-[10px] text-slate-300 uppercase tracking-widest font-sans mt-1">Post-Grad Qualified</span>
          </div>
          <div className="flex flex-col items-center justify-center">
            <Award className="w-6 h-6 text-[#C9A84C] mb-2" />
            <span className="text-2xl md:text-3.5xl font-extrabold font-serif text-[#C9A84C]">
              12.5 Yrs
            </span>
            <span className="text-[10px] text-slate-300 uppercase tracking-widest font-sans mt-1">Average experience</span>
          </div>
          <div className="flex flex-col items-center justify-center">
            <Heart className="w-6 h-6 text-[#C9A84C] mb-2" />
            <span className="text-2xl md:text-3.5xl font-extrabold font-serif text-[#C9A84C]">
              16:1
            </span>
            <span className="text-[10px] text-slate-300 uppercase tracking-widest font-sans mt-1">Student teacher ratio</span>
          </div>
        </div>
      </section>

      {/* Full Faculty List of school */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            title="Our Faculty Directory"
            subtitle="The backbone of St. Thomas Prestige Academy — highly credentialed, CBSE-certified instructors focused on leading students to their maximum capabilities."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
            {teachers.map((member, idx) => (
              <div
                key={member.key || idx}
                className="bg-[#FAF8F4] rounded-xl shadow-sm border p-6 text-center hover:shadow-lg hover:border-[#C9A84C]/30 transition duration-150 flex flex-col justify-between items-center"
              >
                <div className="flex flex-col items-center mb-4">
                  <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-[#C9A84C] mb-4 bg-slate-150">
                    <Image
                      src={member.imageUrl || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200"}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="font-serif font-bold text-[#1B3C8A] text-lg leading-tight mb-1">
                    {member.name}
                  </h3>
                  <span className="text-xs font-semibold text-[#C9A84C] uppercase tracking-wide block mb-1">
                    {member.designation}
                  </span>
                  <span className="text-[11px] text-slate-500 font-sans italic leading-tight">
                    {member.qualification}
                  </span>
                </div>

                <div className="border-t border-slate-200/60 w-full pt-3 mt-2">
                  <span className="text-[10px] uppercase font-bold tracking-widest bg-[#7B1F2B] text-white px-2.5 py-1 rounded">
                    {member.experienceYears} Years CBSE Experience
                  </span>
                </div>
              </div>
            ))}
            {teachers.length === 0 && (
              <div className="col-span-full text-center py-6 text-slate-400">
                Contact school director for complete faculty catalog.
              </div>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}
