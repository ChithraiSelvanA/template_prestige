"use client";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Award, Eye, Heart, ListCollapse, Quote, ShieldCheck } from 'lucide-react';
import { TenantViewModel } from '@/core/viewmodels/tenant.viewmodel';
import SectionHeader from '../../components/SectionHeader';

interface AboutProps {
  data: TenantViewModel;
}

export default function About({ data }: AboutProps) {
  const chairman = data.leadership?.find(l => l.role === 'chairman') || {
    name: "Dr. K. Raghavan",
    designation: "Chairman, St. Thomas Educational and Charitable Trust",
    message: "Our mandate at St. Thomas Prestige Academy is clear: we seek to build a lineage of highly competent, compassionate, and cultured leaders. We achieve this not through simple testing regimes, but by sparking genuine intellectual wonderment and embedding deep moral standards based on South India's historic educational heritage. I invite all families to join us in this sublime undertaking.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400",
    signatureUrl: "",
  };

  const principal = data.leadership?.find(l => l.role === 'principal') || {
    name: "Mrs. S. Mythili",
    designation: "Principal, St. Thomas Prestige Academy",
    message: "It is an honor to lead a campus where every corner echoes with achievement, academic rigor, and creative zeal. Every child is a unique promise, and our incredibly experienced faculty works untiringly to nurture that promise. Through rigorous CBSE standards, vibrant hands-on labs, and an enriching slate of sports and arts, we make sure that our graduates set foot in the outer world as robust decision-makers.",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400",
  };

  const boardTrustMembers = [
    { name: "Dr. K. Raghavan", role: "Chairman / Managing Trustee", affiliation: "Former Syndicate Member, Anna University" },
    { name: "Mrs. S. Mythili", role: "Principal / Member Secretary", affiliation: "25+ Years in CBSE Administration" },
    { name: "Prof. M. Chandrasekaran", role: "Advisor / Educationist", affiliation: "Retd. Professor of Physics, IIT Madras" },
    { name: "Mr. Victor Samuel", role: "Teacher Representative", affiliation: "PGT Chemistry, STPA" }
  ];

  return (
    <div className="fade-in bg-[#FAF8F4] min-h-screen">
      
      {/* Page Hero Banner */}
      <section className="bg-[#1B3C8A] border-b-4 border-[#C9A84C] py-16 text-white text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center gap-2">
          <span className="text-[11px] uppercase tracking-widest text-[#C9A84C] font-bold">
            History & Leadership
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold">About Our School</h1>
          <div className="flex items-center gap-2 text-xs font-sans mt-2 text-slate-300">
            <Link href="/" className="hover:text-[#C9A84C]">Home</Link>
            <span>•</span>
            <span className="text-[#C9A84C] font-bold">About Us</span>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A84C]/5 rounded-full filter blur-3xl" />
      </section>

      {/* Origin & Foundation Story */}
      <section className="py-20 bg-white border-b border-[#C9A84C]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 flex flex-col gap-4 text-left">
              <span className="text-xs text-[#7B1F2B] font-bold uppercase tracking-wider block">
                Since {data.identity.foundedYear || 1987}
              </span>
              <h2 className="text-2xl md:text-4.5xl font-serif font-bold text-[#1B3C8A]">
                The Story Behind {data.school.name}
              </h2>
              <div className="h-1 w-16 bg-[#C9A84C] mb-4" />
              <p className="text-slate-600 text-sm md:text-base leading-relaxed font-sans">
                {data.identity.history || data.identity.aboutDescription}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-4">
                <div className="bg-[#FAF8F4] p-4 rounded-lg border border-[#C9A84C]/20 text-center">
                  <span className="text-2xl font-serif font-bold text-[#1B3C8A] block">35+</span>
                  <span className="text-[10px] text-gray-500 font-sans uppercase uppercase tracking-wider font-semibold">Years Experience</span>
                </div>
                <div className="bg-[#FAF8F4] p-4 rounded-lg border border-[#C9A84C]/20 text-center">
                  <span className="text-2xl font-serif font-bold text-[#1B3C8A] block">A1</span>
                  <span className="text-[10px] text-gray-500 font-sans uppercase uppercase tracking-wider font-semibold">Institutional Grade</span>
                </div>
                <div className="bg-[#FAF8F4] p-4 rounded-lg border border-[#C9A84C]/20 text-center">
                  <span className="text-2xl font-serif font-bold text-[#1B3C8A] block">CBSE</span>
                  <span className="text-[10px] text-gray-500 font-sans uppercase uppercase tracking-wider font-semibold">New Delhi Syllabus</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative h-96 w-full rounded-2xl overflow-hidden border-2 border-[#C9A84C] shadow-lg">
              <Image
                src={data.heroMedia?.[0]?.mediaUrl || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800"}
                alt="Institutional campus history"
                fill
                className="object-cover"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Vision & Mission Side-by-Side */}
      <section className="py-20 bg-[#FAF8F4] border-b border-[#C9A84C]/10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            title="Institutional Philosophy & Creed"
            subtitle="Focusing on intellectual competence, moral focus, and continuous leadership training."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            {/* Vision card */}
            <div className="bg-white border-t-4 border-[#C9A84C] rounded-xl shadow-md p-8 hover:shadow-lg transition duration-200">
              <div className="w-12 h-12 bg-[#FAF8F4] border border-[#C9A84C]/30 text-[#1B3C8A] rounded-full flex items-center justify-center mb-6">
                <Eye className="w-6 h-6 text-[#C9A84C]" />
              </div>
              <h3 className="font-serif font-bold text-2xl text-[#1B3C8A] mb-4">
                Our Vision Statement
              </h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed font-sans">
                {data.identity.vision || "To render top-tier holistic education enabling character refinement, intellectual depth, and leadership capability to navigate and lead in a rapidly changing world."}
              </p>
            </div>

            {/* Mission card */}
            <div className="bg-white border-t-4 border-[#7B1F2B] rounded-xl shadow-md p-8 hover:shadow-lg transition duration-200">
              <div className="w-12 h-12 bg-rose-50 border border-slate-200 text-[#7B1F2B] rounded-full flex items-center justify-center mb-6">
                <Heart className="w-6 h-6 text-[#7B1F2B]" />
              </div>
              <h3 className="font-serif font-bold text-2xl text-[#1B3C8A] mb-4">
                Our Deep Mission
              </h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed font-sans">
                {data.identity.mission || "To foster a nurturing, achievement-centered ecosystem where modern inquiry-based sciences merge flawlessly with classical Indian moral values, building persistent excellence."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chairman Message */}
      <section className="py-20 bg-white border-b border-[#C9A84C]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-64 h-64 rounded-2xl overflow-hidden border-2 border-[#C9A84C] shadow-md mb-4 bg-slate-100">
                <Image
                  src={chairman.imageUrl}
                  alt={chairman.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#1B3C8A]">{chairman.name}</h3>
              <span className="text-xs uppercase font-sans tracking-wider text-gray-500 font-semibold">{chairman.designation}</span>
            </div>

            <div className="lg:col-span-8 bg-[#FAF8F4] border border-[#C9A84C]/20 rounded-2xl p-8 md:p-10 relative">
              <Quote className="absolute top-6 right-6 w-12 h-12 text-[#C9A84C]/20 stroke-[1]" />
              <h4 className="font-serif font-bold text-xl text-[#1B3C8A] mb-4">Message from the Chairman</h4>
              <p className="text-slate-600 text-sm md:text-base italic leading-relaxed font-sans">
                "{chairman.message || data.identity.boardMessage}"
              </p>
              {chairman.signatureUrl && (
                <div className="mt-6 flex flex-col items-start gap-1">
                  <span className="text-xs font-bold font-serif text-[#1B3C8A] border-t border-[#C9A84C]/30 pt-2 shrink-0">
                    Dr. K. Raghavan, Chairman
                  </span>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Principal Message */}
      <section className="py-20 bg-[#FAF8F4] border-b border-[#C9A84C]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-8 bg-white border border-[#C9A84C]/20 rounded-2xl p-8 md:p-10 relative lg:order-1 order-2">
              <Quote className="absolute top-6 right-6 w-12 h-12 text-[#7B1F2B]/10 stroke-[1]" />
              <h4 className="font-serif font-bold text-xl text-[#1B3C8A] mb-4">From the Desk of the Principal</h4>
              <p className="text-slate-600 text-sm md:text-base italic leading-relaxed font-sans">
                "{principal.message}"
              </p>
              <div className="mt-6 flex flex-col items-start gap-1">
                <span className="text-xs font-bold font-serif text-[#1B3C8A] border-t border-[#C9A84C]/30 pt-2 shrink-0">
                  {principal.name}
                </span>
                <span className="text-[10px] uppercase text-gray-400 font-semibold tracking-wide">Principal Headmistress</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center text-center lg:order-2 order-1">
              <div className="relative w-64 h-64 rounded-2xl overflow-hidden border-2 border-[#7B1F2B] shadow-md mb-4 bg-slate-100">
                <Image
                  src={principal.imageUrl}
                  alt={principal.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#1B3C8A]">{principal.name}</h3>
              <span className="text-xs uppercase font-sans tracking-wider text-gray-500 font-semibold">{principal.designation}</span>
            </div>

          </div>
        </div>
      </section>

      {/* School Trust Committee Board Members Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            title="School Management Committee (SMC)"
            subtitle="The committee of distinguished academics, trust members, parents, and executive administrators."
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10">
            {boardTrustMembers.map((member, idx) => (
              <div key={idx} className="bg-[#FAF8F4] rounded-xl p-6 border hover:border-[#C9A84C]/20 transition duration-150">
                <div className="text-xs bg-[#1B3C8A]/10 text-[#1B3C8A] font-bold px-2 py-1 rounded inline-block mb-3 uppercase tracking-wider font-sans">
                  SMC Board
                </div>
                <h4 className="font-serif font-bold text-[#1B3C8A] text-lg mb-1 leading-snug">{member.name}</h4>
                <p className="text-xs font-semibold text-[#C9A84C] uppercase tracking-wide font-sans mb-3">{member.role}</p>
                <div className="border-t border-slate-200 pt-3">
                  <span className="text-[11px] text-gray-500 leading-normal block italic">{member.affiliation}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
