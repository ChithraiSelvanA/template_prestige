"use client";
import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Award,
  Users,
  CheckSquare,
  GraduationCap,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Zap,
  Lock,
  ArrowRight,
  Smartphone,
  Star,
  MessageSquare,
  Clock,
  MapPin,
  Flame,
  Plus
} from 'lucide-react';
import { TenantViewModel } from '@/core/viewmodels/tenant.viewmodel';
import { isValidImageUrl } from '@/core/utils/url';
import SectionHeader from '../components/SectionHeader';
import ScrollReveal from '../components/ScrollReveal';
import AnimatedCounter from '../components/AnimatedCounter';
import SchoolCrest from '../components/SchoolCrest';
import { motion, AnimatePresence } from 'motion/react';

interface HomeProps {
  data: TenantViewModel;
}

export default function Home({ data }: HomeProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = (data.heroMedia ?? []).filter(item => item.isActive);
  const primaryHero = slides?.[0] || {
    headline: "Refining Character, Excelling Academics",
    subheadline: `Welcome to ${data.school?.name || 'St. Thomas Prestige Academy'}. Empowering Tamil Nadu's next generation with excellence under CBSE framework.`,
    mediaType: "image",
    mediaUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1600",
    primaryButtonText: "Admission Enquiry 2026-27",
    primaryButtonUrl: "/admission",
    secondaryButtonText: "Explore Campus",
    secondaryButtonUrl: "/infrastructure",
  };

  // Rotating slide logic
  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const results = data.academicResult || {
    year: 2025,
    passPercentage: 100,
    tenthPassPercentage: 100,
    plusTwoPassPercentage: 100,
    legacyQuote: "Our board results stand testimony to the tireless labor of our highly accomplished faculty and the persistent concentration of our students."
  };

  const whyChooseUsList = data.whyChooseUs || [
    { id: "1", title: "Affiliated CBSE Boarding standards", description: "Top academic honors, professional coaching structures, and systematic moral evaluations daily.", icon: "Award" },
    { id: "2", title: "Highly Seasoned Senior PGTs", description: "Average master degree credentials and 12+ years teaching CBSE and Matriculation formats.", icon: "Users" },
    { id: "3", title: "Ultra-Modern Technical Labs", description: "Full diagnostics, hands-on scientific setups, advanced computer terminals, and high school robotics hubs.", icon: "FlaskConical" },
    { id: "4", title: "Cultural & Sports Excellence", description: "Vocal Carnatic arrays, debate sessions, archery, standard clay fields, and active basketball coaching.", icon: "Heart" }
  ];

  const firstThreeEvents = (data.events ?? []).slice(0, 3);
  const featuredAchievements = (data.achievements ?? []).filter(a => a.isFeatured).slice(0, 3);
  const fallbackAchievements = [
    { key: "fb_ach_1", title: "CBSE Regional Science Exhibition Gold Winner", description: "Secured first rank among participating senior high schools in agricultural innovation robotics design.", awardLevel: "National Level", year: 2025, category: "Academic" },
    { key: "fb_ach_2", title: "Tamil Nadu School Football Shield Winners", description: "Won the definitive state championship title after defeating local teams 3-1 in an outstanding play-off.", awardLevel: "State Level", year: 2025, category: "Sports" },
    { key: "fb_ach_3", title: "Interschool Tamil Debate Grand prize", description: "Earned the first place shield for classical oratorical excellence on regional development ethics.", awardLevel: "Zonal Level", year: 2025, category: "Culture" }
  ];

  const displayAchievements = featuredAchievements.length > 0 ? featuredAchievements : fallbackAchievements;

  return (
    <div className="fade-in">
      {/* SECTION 1: HERO SLIDER CAROUSEL */}
      <section className="relative w-full min-h-[85vh] lg:h-[90vh] bg-[#102760] overflow-hidden flex items-center">
        <AnimatePresence mode="wait">
          {slides.map((slide, index) => index === activeSlide && (
            <motion.div
              key={slide.key}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: 'easeInOut' }}
              className="absolute inset-0 w-full h-full"
            >
              {/* Background image or overlay with subtle scale-up effect */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <motion.div
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 6, ease: "easeOut" }}
                  className="w-full h-full relative"
                >
                  <Image
                    src={slide.mediaUrl}
                    alt={slide.headline || data.school.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </motion.div>
                {/* Premium dark navy gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#1B3C8A]/90 via-[#102760]/80 to-transparent mix-blend-multiply" />
                <div className="absolute inset-0 bg-[#1B3C8A]/40 mix-blend-color" />
              </div>

              {/* Slide Content */}
              <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center py-20 text-white">
                <div className="max-w-3xl flex flex-col gap-5 items-start">
                  <motion.span
                    initial={{ opacity: 0, y: -15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#C9A84C] text-[#1B3C8A] text-xs font-bold uppercase tracking-widest rounded-md animate-pulse"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Est. {data.identity?.foundedYear || "1987"} • Boarding & Day School
                  </motion.span>
                  <motion.h1
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, type: "spring", stiffness: 90, damping: 14 }}
                    className="text-4xl md:text-5xl lg:text-6xl font-black font-serif tracking-tight leading-tight md:leading-shorter drop-shadow-md"
                  >
                    {slide.headline}
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55 }}
                    className="text-base md:text-xl text-slate-200 max-w-xl font-normal leading-relaxed drop-shadow-sm font-sans"
                  >
                    {slide.subheadline}
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4"
                  >
                    <Link
                      href={slide.primaryButtonUrl || "/admission"}
                      className="bg-[#C9A84C] text-[#1B3C8A] font-bold text-center px-8 py-4 rounded-lg hover:bg-yellow-500 transition-all duration-300 shadow-lg text-sm sm:text-base border border-[#C9A84C] hover:scale-105 active:scale-95"
                    >
                      {slide.primaryButtonText || "Admission Enquiry"}
                    </Link>
                    {data.school?.phone && (
                      <a
                        href={`https://wa.me/91${data.school.phone.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-500 text-white font-bold text-center px-8 py-4 rounded-lg hover:bg-emerald-600 transition-all duration-300 shadow-lg flex items-center justify-center gap-2.5 text-sm sm:text-base hover:scale-105 active:scale-95 cursor-pointer"
                      >
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12.004 2C6.51 2 2.014 6.5 2.014 12c0 2.158.687 4.154 1.855 5.803l-1.157 4.225 4.318-1.13c1.564.912 3.323 1.411 5.214 1.411 5.495 0 9.99-4.5 9.99-10S17.499 2 12.004 2zm5.795 14.18c-.244.693-1.218 1.258-1.745 1.341-.47.073-.918.06-2.585-.601-2.13-.846-3.488-3.018-3.593-3.159-.107-.141-.859-1.144-.859-2.181 0-1.037.534-1.547.724-1.758.19-.211.412-.266.55-.266h.392c.119 0 .278-.046.435.334.161.386.552 1.353.599 1.45.048.097.078.21.013.342-.065.132-.097.214-.194.327-.098.113-.204.254-.291.35-.1.109-.205.228-.088.428.118.201.524.869 1.127 1.411.777.697 1.431.913 1.633 1.013.201.1.32.083.439-.055.12-.138.514-.6.652-.803.138-.203.276-.172.464-.103.19.069 1.206.569 1.414.673.208.103.347.155.397.241.05.086.05.498-.194 1.191z" />
                        </svg>
                        Chat on WhatsApp
                      </a>
                    )}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {/* If static slide fallback or empty slider */}
        {slides.length === 0 && (
          <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-white">
            <div className="max-w-2xl flex flex-col gap-4 items-start">
              <span className="px-3 py-1 bg-[#C9A84C] text-[#1B3C8A] text-xs font-semibold tracking-widest uppercase rounded">
                Est. {data.identity?.foundedYear || "1987"}
              </span>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold font-serif leading-tight">
                {primaryHero.headline}
              </h1>
              <p className="text-lg text-slate-100 max-w-xl leading-relaxed">
                {primaryHero.subheadline}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
                <Link
                  href={primaryHero.primaryButtonUrl || "/admission"}
                  className="bg-[#C9A84C] text-[#1B3C8A] font-bold text-center px-8 py-4 rounded-lg hover:bg-[#FAF8F4] transition duration-300"
                >
                  {primaryHero.primaryButtonText}
                </Link>
                {data.school?.phone && (
                  <a
                    href={`https://wa.me/91${data.school.phone.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-500 text-white font-bold text-center px-8 py-4 rounded-lg hover:bg-emerald-600 transition flex items-center gap-2 justify-center"
                  >
                    Chat on WhatsApp
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Carousel indicators */}
        {slides.length > 1 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`w-3.5 h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeSlide ? 'bg-[#C9A84C] w-7' : 'bg-slate-400/50'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </section>

      {/* SECTION 2: STATS BAR */}
      <section className="bg-[#1B3C8A] py-10 text-white relative z-20 border-b border-[#C9A84C]/30 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 items-center">
          {/* Stat 1 */}
          <div className="flex flex-col items-center text-center px-4 relative after:hidden md:after:block after:absolute after:right-0 after:top-1/4 after:bottom-1/4 after:w-[1px] after:bg-[#C9A84C]/40 last:after:hidden">
            <Award className="w-7 h-7 text-[#C9A84C] mb-2 font-bold hover:scale-110 transition-transform duration-300" />
            <span className="text-3xl md:text-4xl font-extrabold font-serif text-[#C9A84C] tracking-tight">
              <AnimatedCounter value={39} suffix="+" />
            </span>
            <span className="text-xs font-sans tracking-wide text-slate-300 mt-1 uppercase">
              Years of Legacy
            </span>
          </div>
          {/* Stat 2 */}
          <div className="flex flex-col items-center text-center px-4 relative after:hidden md:after:block after:absolute after:right-0 after:top-1/4 after:bottom-1/4 after:w-[1px] after:bg-[#C9A84C]/40 last:after:hidden">
            <Users className="w-7 h-7 text-[#C9A84C] mb-2 font-bold hover:scale-110 transition-transform duration-300" />
            <span className="text-3xl md:text-4xl font-extrabold font-serif text-[#C9A84C] tracking-tight">
              <AnimatedCounter value={2400} suffix="+" />
            </span>
            <span className="text-xs font-sans tracking-wide text-slate-300 mt-1 uppercase">
              Active Scholars
            </span>
          </div>
          {/* Stat 3 */}
          <div className="flex flex-col items-center text-center px-4 relative after:hidden md:after:block after:absolute after:right-0 after:top-1/4 after:bottom-1/4 after:w-[1px] after:bg-[#C9A84C]/40 last:after:hidden">
            <CheckSquare className="w-7 h-7 text-[#C9A84C] mb-2 font-bold hover:scale-110 transition-transform duration-300" />
            <span className="text-3xl md:text-4xl font-extrabold font-serif text-[#C9A84C] tracking-tight">
              <AnimatedCounter value={150} suffix="+" />
            </span>
            <span className="text-xs font-sans tracking-wide text-slate-300 mt-1 uppercase">
              Certified Instructors
            </span>
          </div>
          {/* Stat 4 */}
          <div className="flex flex-col items-center text-center px-4 last:after:hidden">
            <GraduationCap className="w-8 h-8 text-[#C9A84C] mb-1.5 font-bold hover:scale-110 transition-transform duration-300" />
            <span className="text-3xl md:text-4xl font-extrabold font-serif text-[#C9A84C] tracking-tight">
              <AnimatedCounter value={100} suffix="%" />
            </span>
            <span className="text-xs font-sans tracking-wide text-slate-300 mt-1 uppercase">
              Board Pass Rate
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 3: BOARD RESULTS */}
      <section className="bg-[#FAF8F4] py-20 border-b border-[#C9A84C]/10 w-full font-sans">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal variant="fadeInUp">
            <SectionHeader
              title="Academic Excellence Showcase"
              subtitle="St. Thomas Prestige Academy continues its legacy of leading Tamil Nadu CBSE schools with unprecedented academic outcomes annually."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            {/* Card 1 */}
            <ScrollReveal variant="fadeInUp" delay={0.0} className="h-full flex flex-col">
              <div className="bg-white border-t-4 border-[#C9A84C] rounded-xl shadow-md p-8 text-center flex flex-col justify-between hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full min-h-[380px]">
                <div>
                  <span className="text-xs bg-[#7B1F2B] text-white font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                    Session {results.year}
                  </span>
                  <h3 className="font-serif font-bold text-xl text-[#1B3C8A] mt-4 mb-2">
                    Class X Secondary Board
                  </h3>
                  <p className="text-slate-500 text-xs mb-6 font-sans">
                    All India Secondary School Exam (AISSE)
                  </p>
                </div>
                <div className="my-4">
                  <span className="text-5xl font-black text-[#1B3C8A] font-serif">
                    {results.tenthPassPercentage}%
                  </span>
                  <span className="text-sm font-semibold text-[#C9A84C] block mt-1">
                    Absolute Passing Rate
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans mt-2">
                  42 scorers secured scores &gt; 95% aggregate
                </p>
              </div>
            </ScrollReveal>

            {/* Card 2 */}
            <ScrollReveal variant="fadeInUp" delay={0.15} className="h-full flex flex-col">
              <div className="bg-white border-t-4 border-[#C9A84C] rounded-xl shadow-md p-8 text-center flex flex-col justify-between hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full min-h-[380px]">
                <div>
                  <span className="text-xs bg-[#7B1F2B] text-white font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                    Session {results.year}
                  </span>
                  <h3 className="font-serif font-bold text-xl text-[#1B3C8A] mt-4 mb-2">
                    Class XII Senior Secondary
                  </h3>
                  <p className="text-slate-500 text-xs mb-6 font-sans">
                    All India Senior School Certificate Exam (AISSCE)
                  </p>
                </div>
                <div className="my-4">
                  <span className="text-5xl font-black text-[#1B3C8A] font-serif">
                    {results.plusTwoPassPercentage}%
                  </span>
                  <span className="text-sm font-semibold text-[#C9A84C] block mt-1">
                    Absolute Passing Rate
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans mt-2">
                  92% of chemistry-bio students placed in distinction
                </p>
              </div>
            </ScrollReveal>

            {/* Card 3 */}
            <ScrollReveal variant="fadeInUp" delay={0.3} className="h-full flex flex-col">
              <div className="bg-white border-t-4 border-[#7B1F2B] rounded-xl shadow-md p-8 text-center flex flex-col justify-between hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full min-h-[380px]">
                <div>
                  <span className="text-xs bg-[#C9A84C] text-[#1B3C8A] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Combined Grade
                  </span>
                  <h3 className="font-serif font-bold text-xl text-[#1B3C8A] mt-4 mb-2">
                    Overall Institutional Rank
                  </h3>
                  <p className="text-slate-500 text-xs mb-6 font-sans">
                    CBSE National Merit Commendation
                  </p>
                </div>
                <div className="my-4">
                  <span className="text-5xl font-black text-[#7B1F2B] font-serif">
                    A1
                  </span>
                  <span className="text-sm font-semibold text-[#C9A84C] block mt-1">
                    Excellent Center Rating
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans mt-2">
                  Consecutive 100% board pass rates since 1998
                </p>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="fadeIn" delay={0.4}>
            <div className="text-center mt-12 bg-[#1B3C8A]/5 border border-[#C9A84C]/30 rounded-xl p-6 max-w-4xl mx-auto">
              <p className="text-sm md:text-base italic text-[#1B3C8A] font-serif leading-relaxed">
                "{results.legacyQuote}"
              </p>
              <span className="text-xs font-bold text-[#7B1F2B] uppercase tracking-wider block mt-3 font-sans">
                — Academic Affairs Directorate • St. Thomas Prestige
              </span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 4: ABOUT SNIPPET */}
      <section className="bg-white py-20 border-b border-[#C9A84C]/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Text */}
          <ScrollReveal variant="fadeInLeft" className="w-full">
            <div className="flex flex-col gap-5 items-start">
              <span className="text-xs text-[#7B1F2B] font-bold uppercase tracking-widest bg-[#7B1F2B]/10 px-3 py-1.5 rounded">
                Institutional Heritage
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3C8A] leading-tight">
                {data.identity.aboutTitle || `About St. Thomas Prestige Academy`}
              </h2>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed font-sans mt-1">
                {data.identity.history || data.identity.aboutDescription}
              </p>
              
              {/* Highlights bullet checks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-2">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-[#FAF8F4] text-[#C9A84C] rounded-full border border-[#C9A84C]/30 shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-[#1B3C8A] uppercase tracking-wide">
                    Established in {data.identity.foundedYear || 1987}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-[#FAF8F4] text-[#C9A84C] rounded-full border border-[#C9A84C]/30 shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-[#1B3C8A] uppercase tracking-wide">
                    CBSE School Code: 55124
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-[#FAF8F4] text-[#C9A84C] rounded-full border border-[#C9A84C]/30 shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-[#1B3C8A] uppercase tracking-wide">
                    Classroom Capacity: {data.school.themeConfig?.classroomCount || '48'} Rooms
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-[#FAF8F4] text-[#C9A84C] rounded-full border border-[#C9A84C]/30 shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-[#1B3C8A] uppercase tracking-wide">
                    Campus Size: {data.school.themeConfig?.campusArea || '4.5 Acres'}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex gap-4 flex-wrap">
                <Link
                  href="/about"
                  className="bg-[#1B3C8A] text-white hover:text-[#C9A84C] font-bold text-xs px-6 py-3 rounded-lg flex items-center gap-2 border border-[#1B3C8A] hover:bg-[#102760] transition-all duration-200"
                >
                  Our Founding History <ArrowRight className="w-4 h-4" />
                </Link>
                <div className="inline-flex items-center gap-2 border border-[#C9A84C] px-4 py-2.5 rounded-lg text-xs font-bold text-[#7B1F2B] bg-[#FAF8F4]">
                  Motto: <span className="font-serif italic text-sm text-[#1B3C8A]">{data.identity.motto || "Virtus et Excellentia"}</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Campus image with overlapping graphics */}
          <ScrollReveal variant="fadeInRight" className="w-full">
            <div className="relative w-full h-[350px] md:h-[450px] group">
              <div className="absolute inset-4 rounded-xl overflow-hidden border-2 border-[#C9A84C] shadow-lg">
                <Image
                  src={data.heroMedia?.[1]?.mediaUrl || "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800"}
                  alt="Sts. Thomas Prestige Academy Campus and Crest"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              {/* Visual background block */}
              <div className="absolute -z-10 top-0 left-0 w-3/4 h-3/4 bg-[#1B3C8A]/10 rounded-2xl" />
              <div className="absolute -z-10 bottom-0 right-0 w-3/4 h-3/4 bg-[#C9A84C]/10 rounded-2xl" />

              {/* Official School Crest Overlay watermark */}
              <div className="absolute -bottom-2 -left-2 z-20 bg-white p-1.5 rounded-full border-4 border-[#C9A84C] shadow-xl hover:scale-110 active:scale-95 hover:rotate-6 transition-all duration-300">
                <SchoolCrest className="w-16 h-16 shrink-0" />
              </div>

              {/* Overlapping gold emblem */}
              <div className="absolute top-8 right-8 bg-[#C9A84C] text-[#1B3C8A] font-bold font-serif px-4 py-3 rounded-lg shadow-md border border-white text-center">
                <span className="text-xl block leading-none font-bold">100%</span>
                <span className="text-[10px] uppercase font-sans tracking-tight">Pass Record</span>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE US */}
      <section className="bg-[#FAF8F4] py-20 border-b border-[#C9A84C]/10 overflow-hidden font-sans">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal variant="fadeInUp">
            <SectionHeader
              title="Why Choose Our Institution"
              subtitle="Delivering comprehensive pedagogical paradigms that enrich cognitive depth, artistic capability, and ethical foundation."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
            {whyChooseUsList.map((item, idx) => (
              <ScrollReveal key={item.id || idx} variant="fadeInUp" delay={idx * 0.1} className="h-full">
                <div className="bg-white rounded-xl shadow-md p-6 border border-slate-100 hover:shadow-xl hover:border-[#C9A84C]/40 transition-all duration-300 h-full">
                  <div className="w-12 h-12 rounded-full bg-[#1B3C8A]/10 text-[#1B3C8A] border border-[#1B3C8A]/20 flex items-center justify-center mb-5 font-bold">
                    {idx === 0 ? <Award className="w-5 h-5 text-[#C9A84C]" /> :
                     idx === 1 ? <Users className="w-5 h-5 text-[#C9A84C]" /> :
                     idx === 2 ? <Sparkles className="w-5 h-5 text-[#C9A84C]" /> :
                     <GraduationCap className="w-5 h-5 text-[#C9A84C]" />}
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#1B3C8A] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-xs font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: INFRASTRUCTURE SHOWCASE */}
      <section className="bg-white py-20 border-b border-[#C9A84C]/20 overflow-hidden font-sans">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal variant="fadeInUp">
            <SectionHeader
              title="World-Class Academic Infrastructure"
              subtitle="Explore our advanced architectural laboratories, digital resource centers, and pristine sporting zones."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {(data.infrastructure ?? []).slice(0, 4).map((infra, idx) => (
              <ScrollReveal key={infra.key || idx} variant="scaleUp" delay={idx * 0.1} className="h-full">
                <div className="group relative h-80 rounded-xl overflow-hidden shadow-md border hover:shadow-lg transition duration-300 transform hover:scale-102">
                  <div className="absolute inset-0">
                    <Image
                      src={infra.imageUrl || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=400"}
                      alt={infra.title}
                      fill
                      className="object-cover group-hover:scale-110 transition duration-500"
                    />
                    {/* Gradient bottom overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102760] via-[#1B3C8A]/40 to-transparent" />
                  </div>

                  {/* Tag */}
                  <div className="absolute top-4 left-4 bg-[#7B1F2B] text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded">
                    {infra.tag || "Facility"}
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-serif font-bold text-base leading-tight mb-1 group-hover:text-[#C9A84C] transition duration-200">
                      {infra.title}
                    </h3>
                    <p className="text-[11px] text-slate-200 line-clamp-2 leading-relaxed">
                      {infra.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
            {/* In case no infra */}
            {(data.infrastructure ?? []).length === 0 && (
              <div className="col-span-full text-center py-6 text-slate-400">
                Contact school director for infrastructure details.
              </div>
            )}
          </div>

          <ScrollReveal variant="fadeIn" delay={0.2} className="text-center mt-12">
            <Link
              href="/infrastructure"
              className="inline-flex items-center gap-2 border-2 border-[#1B3C8A] text-[#1B3C8A] hover:bg-[#1B3C8A] hover:text-white font-bold text-xs px-6 py-3 rounded-lg transition duration-200"
            >
              Tour Complete Infrastructure Facilities <ChevronRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 7: FACULTY HIGHLIGHT */}
      <section className="bg-[#FAF8F4] py-20 border-b border-[#C9A84C]/10 overflow-hidden font-sans">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal variant="fadeInUp">
            <SectionHeader
              title="Our Dedicated Executive Faculty"
              subtitle="Meet our highly qualified CBSE pedagogues who foster values, scientific rigors, and persistent leadership."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
            {(data.faculty ?? []).slice(0, 4).map((member, idx) => (
              <ScrollReveal key={member.key || idx} variant="fadeInUp" delay={idx * 0.1} className="h-full">
                <div className="bg-white rounded-xl shadow-md overflow-hidden text-center border p-6 flex flex-col items-center hover:shadow-lg hover:border-[#C9A84C]/40 transition duration-200 h-full">
                  <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-[#C9A84C] mb-4">
                    <Image
                      src={member.imageUrl || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200"}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="font-serif font-bold text-[#1B3C8A] text-base leading-tight mb-1">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-[#C9A84C] mb-1 font-sans">
                    {member.designation}
                  </p>
                  <p className="text-[11px] text-gray-500 mb-2 font-sans italic">
                    {member.qualification}
                  </p>
                  <span className="text-[10px] uppercase tracking-wider bg-[#7B1F2B]/10 text-[#7B1F2B] font-bold px-2 py-0.5 rounded mt-auto">
                    {member.experienceYears} Years Exp
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/faculty"
              className="inline-block bg-[#1B3C8A] text-[#C9A84C] font-semibold border border-[#C9A84C]/30 text-xs px-6 py-3 rounded-lg hover:bg-[#102760] hover:text-[#C9A84C] transition duration-200"
            >
              View Full Faculty Directory ({data.faculty?.length || 4} Members)
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 8: ANNOUNCEMENTS / EVENTS PREVIEW */}
      <section className="bg-[#1B3C8A] text-white py-20 border-b border-[#C9A84C]/20 relative overflow-hidden font-sans">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal variant="fadeInUp">
            <SectionHeader
              title="Latest Happenings & Events"
              subtitle="Keep step with active athletic meets, scientific festivals, and cultural achievements on our Chennai campus."
              light={true}
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
            {firstThreeEvents.map((event, idx) => (
              <ScrollReveal key={event.key || idx} variant="fadeInUp" delay={idx * 0.15} className="h-full flex flex-col">
                <div
                  className="bg-[#102760] border border-[#C9A84C]/20 rounded-xl overflow-hidden flex flex-col h-full hover:border-[#C9A84C]/60 transition duration-300"
                >
                  <div className="relative h-48 w-full shrink-0">
                    <Image
                      src={event.imageUrl || "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=85&w=600"}
                      alt={event.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-[#C9A84C] text-[#1B3C8A] text-[10px] font-black uppercase tracking-widest px-2.5 py-1.5 rounded shadow">
                      {event.category || "Event"}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-grow text-white">
                    <div>
                      <div className="flex items-center gap-2 text-[#C9A84C] text-xs font-semibold mb-3">
                        <Clock className="w-3.5 h-3.5" />
                        <span>
                          {new Date(event.eventDate).toLocaleDateString('en-US', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                      <h3 className="font-serif font-bold text-lg mb-2 leading-snug">
                        {event.title}
                      </h3>
                      <p className="text-gray-300 text-xs font-sans line-clamp-3 leading-relaxed mb-4">
                        {event.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] text-slate-300 border-t border-slate-700/60 pt-3 mt-auto">
                      <MapPin className="w-3 h-3 text-[#C9A84C]" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
            {firstThreeEvents.length === 0 && (
              <div className="col-span-full text-center text-slate-400 py-6">
                No upcoming events scheduled. Contact director.
              </div>
            )}
          </div>

          <ScrollReveal variant="fadeIn" delay={0.2} className="text-center mt-12">
            <Link
              href="/events"
              className="bg-[#C9A84C] text-[#1B3C8A] font-bold text-xs px-8 py-3.5 rounded-lg hover:bg-yellow-500 hover:scale-103 transition duration-200 inline-flex items-center gap-2"
            >
              Explore Complete Academic Calendar <ChevronRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 9: TESTIMONIALS */}
      <section className="bg-[#FAF8F4] py-20 border-b border-[#C9A84C]/10 overflow-hidden font-sans">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal variant="fadeInUp">
            <SectionHeader
              title="What Our Parent Community Expresses"
              subtitle="Read real accounts from leading executives and clinical practitioners who placed their trust in our school."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
            {(data.testimonials ?? []).slice(0, 2).map((testimonial, idx) => (
              <ScrollReveal
                key={testimonial.key || idx}
                variant={idx === 0 ? "fadeInLeft" : "fadeInRight"}
                delay={0.1}
                className="h-full flex flex-col"
              >
                <div
                  className="bg-white rounded-xl shadow-md p-8 relative border hover:shadow-lg transition duration-200 flex flex-col justify-between h-full"
                >
                  {/* Gold Quotation Icon */}
                  <div className="text-[#C9A84C]/25 text-7xl font-serif absolute top-4 right-6 select-none pointer-events-none">
                    ”
                  </div>

                  <div>
                    <div className="flex gap-1 mb-4 text-[#C9A84C]">
                      {[...Array(testimonial.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>

                    <p className="text-sm italic text-[#1B3C8A] font-serif leading-relaxed mb-6">
                      "{testimonial.message}"
                    </p>
                  </div>

                  <div className="flex items-center gap-4 border-t border-slate-100 pt-4 mt-2">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-[#C9A84C]">
                      <img
                        src={testimonial.photoUrl || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100"}
                        alt={testimonial.authorName}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-sm text-[#1B3C8A]">
                        {testimonial.authorName}
                      </h4>
                      <span className="text-[11px] text-gray-500 block leading-snug">
                        {testimonial.designation}
                      </span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: ACHIEVEMENTS */}
      <section className="bg-white py-20 border-b border-[#C9A84C]/20 overflow-hidden font-sans">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal variant="fadeInUp">
            <SectionHeader
              title="Recent Achievements & Distinctions"
              subtitle="Celebrating our high-school innovators, elite sports divisions, and national-level merit winners."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            {displayAchievements.map((ach, idx) => (
              <ScrollReveal key={ach.key || idx} variant="scaleUp" delay={idx * 0.1} className="h-full flex flex-col">
                <div
                  className="bg-gradient-to-br from-[#FAF8F4] to-white border border-[#C9A84C]/30 hover:border-[#1B3C8A] transition-all duration-300 rounded-xl p-6 shadow-sm hover:shadow-md h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="p-2.5 bg-[#1B3C8A]/10 text-[#1B3C8A] rounded-lg">
                        <Award className="w-5 h-5 text-[#C9A84C]" />
                      </div>
                      <span className="text-[10px] bg-[#7B1F2B] text-white font-bold tracking-widest uppercase px-2.5 py-1 rounded">
                        {ach.year} • {ach.awardLevel}
                      </span>
                    </div>
                    
                    <h3 className="font-serif font-bold text-base text-[#1B3C8A] mb-2 leading-snug">
                      {ach.title}
                    </h3>
                    
                    <p className="text-xs text-slate-500 font-sans leading-relaxed line-clamp-3">
                      {ach.description || "Our high-school student innovation project achieved outstanding results, ranking among the top participating educational hubs across South India."}
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold">
                    <span className="text-[#C9A84C] uppercase tracking-wide">Category</span>
                    <span className="text-[#7B1F2B] uppercase tracking-wide">{ach.category || "Academic"}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: ADMISSION CTA BANNER */}
      <section className="bg-gradient-to-r from-[#1B3C8A] via-[#102760] to-[#1B3C8A] py-16 text-white border-y-4 border-[#C9A84C] relative overflow-hidden font-sans">
        <div className="absolute inset-x-0 top-0 h-1 bg-[#C9A84C] opacity-50" />
        <ScrollReveal variant="scaleUp" className="max-w-5xl mx-auto px-6 text-center flex flex-col items-center gap-6 relative z-10 w-full">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C9A84C] bg-white/10 px-4 py-1.5 rounded-full border border-[#C9A84C]/30">
            Admissions Commencing For Academic Year 2026 - 27
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-black tracking-tight max-w-3xl">
            Secure Your Child's Future At Tamil Nadu's Premier Academy
          </h2>
          <p className="text-sm md:text-base text-slate-200 max-w-xl font-sans">
            Affiliated to CBSE, New Delhi under school registration code 55124, our campus delivers absolute board excellence, robust diagnostics, and premium character mentorship.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-3 w-full sm:w-auto justify-center">
            <Link
              href="/admission"
              className="bg-[#C9A84C] text-[#1B3C8A] font-bold text-center px-8 py-3.5 rounded-lg hover:bg-yellow-500 transition duration-200 font-sans text-sm hover:scale-103"
            >
              Apply Online Enquiry Now
            </Link>
            <Link
              href="/admission"
              className="border-2 border-white/80 text-white font-bold text-center px-8 py-3.5 rounded-lg hover:bg-white hover:text-[#1B3C8A] transition duration-200 font-sans text-sm focus:outline-none"
            >
              Download Prospectus (PDF)
            </Link>
          </div>
        </ScrollReveal>
        
        {/* Soft geometric background glows */}
        <div className="absolute bottom-[-100px] left-[-100px] w-64 h-64 rounded-full bg-[#C9A84C]/10 filter blur-3xl" />
        <div className="absolute top-[-100px] right-[-100px] w-64 h-64 rounded-full bg-[#7B1F2B]/10 filter blur-3xl" />
      </section>

      {/* SECTION 12: EDDESK APP UPSELL (CBSE REQUIREMENT & PLATFORM PARTNER) */}
      <section className="bg-slate-50 py-16 border-b border-slate-200 px-6 font-sans overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <ScrollReveal variant="fadeInUp" className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1B3C8A]/10 text-[#1B3C8A] text-[11px] font-bold rounded-md uppercase tracking-wider mb-2">
              <Smartphone className="w-3.5 h-3.5" /> Mobile Campus Integration
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1B3C8A]">
              Interactive Parent-School Dashboard
            </h2>
            <p className="text-xs text-gray-500 max-w-xl mx-auto font-sans mt-1.5">
              Activate the official eddesk mobile integration app for instantaneous alerts, online payments, and daily schedules.
            </p>
          </ScrollReveal>

          {/* Locked Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Feature 1 */}
            <ScrollReveal variant="fadeInUp" delay={0.0} className="h-full flex flex-col">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between hover:border-[#C9A84C]/30 transition duration-300 h-full">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-400 font-sans">01 / ATTENDANCE</span>
                    <Lock className="w-4 h-4 text-[#C9A84C]" />
                  </div>
                  <h3 className="font-serif font-bold text-base text-[#1B3C8A] mb-2 leading-tight">
                    Live Attendance Tracker
                  </h3>
                  <p className="text-xs text-gray-500 font-sans leading-relaxed">
                    Instant smart alerts and biometrics reports delivered directly to the parent account. Requires active eddesk campus system.
                  </p>
                </div>
                <div className="border-t border-slate-100 pt-4 mt-6 flex justify-between items-center">
                  <span className="text-[10px] bg-slate-100 text-slate-500 font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                    SaaS Locked Feature
                  </span>
                  <span className="text-[9px] text-[#C9A84C] uppercase font-bold tracking-wider">eddesk App</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Feature 2 */}
            <ScrollReveal variant="fadeInUp" delay={0.15} className="h-full flex flex-col">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between hover:border-[#C9A84C]/30 transition duration-300 h-full">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-400 font-sans">02 / BILLING</span>
                    <Lock className="w-4 h-4 text-[#C9A84C]" />
                  </div>
                  <h3 className="font-serif font-bold text-base text-[#1B3C8A] mb-2 leading-tight">
                    Razorpay Online Fee Port
                  </h3>
                  <p className="text-xs text-gray-500 font-sans leading-relaxed">
                    Exotic digital payment modules support instant invoices, credit payouts, and fee certificates. Requires school integration setup.
                  </p>
                </div>
                <div className="border-t border-slate-100 pt-4 mt-6 flex justify-between items-center">
                  <span className="text-[10px] bg-slate-100 text-slate-500 font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                    SaaS Locked Feature
                  </span>
                  <span className="text-[9px] text-[#C9A84C] uppercase font-bold tracking-wider">eddesk pay</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Feature 3 */}
            <ScrollReveal variant="fadeInUp" delay={0.3} className="h-full flex flex-col">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between hover:border-[#C9A84C]/30 transition duration-300 h-full">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-400 font-sans">03 / TELEMETRY</span>
                    <Lock className="w-4 h-4 text-[#C9A84C]" />
                  </div>
                  <h3 className="font-serif font-bold text-base text-[#1B3C8A] mb-2 leading-tight">
                    WhatsApp Parent Broadcasts
                  </h3>
                  <p className="text-xs text-gray-500 font-sans leading-relaxed">
                    Automate standard reminders, class homework announcements, and terminal marks papers directly onto verified WhatsApp accounts.
                  </p>
                </div>
                <div className="border-t border-slate-100 pt-4 mt-6 flex justify-between items-center">
                  <span className="text-[10px] bg-slate-100 text-slate-500 font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                    SaaS Locked Feature
                  </span>
                  <span className="text-[9px] text-[#C9A84C] uppercase font-bold tracking-wider">eddesk alert</span>
                </div>
              </div>
            </ScrollReveal>

          </div>

          {/* Upgrade CTA Button */}
          <ScrollReveal variant="fadeIn" delay={0.4} className="text-center mt-10">
            <a
              href="https://wa.me/9104424567890?text=Please%20upgrade%20our%20eddesk%20account%20to%20full%20Premium"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1B3C8A] text-white hover:text-[#C9A84C] font-bold text-sm px-8 py-3.5 rounded-lg transition duration-200 shadow-md cursor-pointer hover:scale-103"
            >
              <Smartphone className="w-4 h-4" /> Request Integration Upgrade with eddesk
            </a>
          </ScrollReveal>

        </div>
      </section>

    </div>
  );
}
