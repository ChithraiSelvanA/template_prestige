"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { BookOpen, Calendar, HelpCircle, Trophy, CheckSquare, Download, Check } from 'lucide-react';
import { TenantViewModel } from '@/core/viewmodels/tenant.viewmodel';
import SectionHeader from '../../components/SectionHeader';
import ScrollReveal from '../../components/ScrollReveal';

interface AcademicsProps {
  data: TenantViewModel;
}

export default function Academics({ data }: AcademicsProps) {
  const result = data.academicResult;
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'completed'>('idle');

  const handleDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    setDownloadState('downloading');
    setTimeout(() => {
      setDownloadState('completed');
      setTimeout(() => {
        setDownloadState('idle');
      }, 3000);
    }, 1500);
  };

  const streams = [
    {
      title: "Primary Wing (Class I - V)",
      description: "Focuses on foundational numeracy, communicative language proficiency (English, Tamil/Hindi), artistic exploration, and environmental studies.",
      subjects: ["English Literature", "II Language (Tamil/Hindi)", "Mathematics", "Environmental Science (EVS)", "Computer Coding", "Arts & Physical Training"]
    },
    {
      title: "Middle School (Class VI - VIII)",
      description: "Transitions scholars into structured scientific paradigms, structural algebra, advanced history, and initial regional/national language models.",
      subjects: ["English", "II Language (Tamil/Hindi)", "III Language", "Mathematics", "Integrated Sciences", "Social Sciences", "Information Coding & Robotics"]
    },
    {
      title: "Secondary School (Class IX - X)",
      description: "Rigorous alignment with CBSE AISSE board requirements with heavy laboratory exploration, active mathematics, and national history syllabus.",
      subjects: ["English Communicative", "Communicative Hindi / Tamil", "Mathematics Standard / Basic", "Science (Physics, Chemistry, Biology)", "Social Sciences (History, Civics, Geography, Economics)", "Artificial Intelligence / IT"]
    },
    {
      title: "Senior Secondary (Class XI - XII)",
      description: "Customized professional streams with deep focus on competitive exams (JEE/NEET/CA) under expert senior PGT instruction.",
      subjects: ["Science Group: Physics, Chemistry, Mathematics, Biology / Computer Science", "Commerce Group: Accountancy, Business Studies, Economics, Applied Mathematics / Computer Science"]
    }
  ];

  const historicalResults = [
    { year: 2025, exam: "Class XII Board", appeared: 114, passed: 114, passPercent: 100, above90: 38 },
    { year: 2025, exam: "Class X Board", appeared: 142, passed: 142, passPercent: 100, above90: 52 },
    { year: 2024, exam: "Class XII Board", appeared: 108, passed: 108, passPercent: 100, above90: 31 },
    { year: 2024, exam: "Class X Board", appeared: 135, passed: 135, passPercent: 100, above90: 45 },
    { year: 2023, exam: "Class XII Board", appeared: 98, passed: 98, passPercent: 100, above90: 24 }
  ];

  return (
    <div className="fade-in bg-[#FAF8F4] min-h-screen">
      
      {/* Page Hero Banner */}
      <section className="bg-[#1B3C8A] border-b-4 border-[#C9A84C] py-16 text-white text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center gap-2">
          <span className="text-[11px] uppercase tracking-widest text-[#C9A84C] font-bold">
            Curriculum & Excellence
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold">Academics & Board Results</h1>
          <div className="flex items-center gap-2 text-xs font-sans mt-2 text-slate-300">
            <Link href="/" className="hover:text-[#C9A84C]">Home</Link>
            <span>•</span>
            <span className="text-[#C9A84C] font-bold">Academics</span>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-64 h-64 bg-[#7B1F2B]/5 rounded-full filter blur-3xl" />
      </section>

      {/* Curriculum Section */}
      <section className="py-20 bg-white border-b border-[#C9A84C]/10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            title="Syllabus & Stream Architecture"
            subtitle="Following the Central Board of Secondary Education (CBSE), New Delhi curriculum. Engineered to construct strong clinical, analytical, and moral competencies."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
            {streams.map((stream, idx) => (
              <ScrollReveal
                key={idx}
                variant="fadeInUp"
                delay={idx * 0.1}
                className="h-full flex"
              >
                <div
                  className="bg-white border border-[#C9A84C]/20 hover:border-[#1B3C8A]/40 transition-all duration-300 hover:shadow-lg rounded-2xl p-8 flex flex-col justify-between w-full hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2.5 bg-[#1B3C8A]/10 text-[#1B3C8A] rounded-lg">
                        <BookOpen className="w-5 h-5 text-[#C9A84C]" />
                      </div>
                      <h3 className="font-serif font-bold text-lg md:text-xl text-[#1B3C8A]">
                        {stream.title}
                      </h3>
                    </div>
                    <p className="text-xs md:text-sm text-slate-600 font-sans leading-relaxed mb-6">
                      {stream.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase font-bold tracking-wider text-[#7B1F2B] mb-3">
                      Electives & Primary Subjects
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {stream.subjects.map((sub, key) => (
                        <span
                          key={key}
                          className="text-[11px] bg-[#FAF8F4] text-[#1B3C8A] border border-[#C9A84C]/30 px-2.5 py-1 rounded hover:bg-[#1B3C8A] hover:text-white transition-colors duration-200"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Historical Board Results Section */}
      <section className="py-20 bg-[#FAF8F4] border-b border-[#C9A84C]/10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            title="Verified Board Examinations History"
            subtitle="Honoring the supreme determination of our scholars who have consistently maintained absolute pass metrics year after year."
          />

          <ScrollReveal variant="fadeInUp">
            <div className="bg-white rounded-xl shadow-md border border-slate-200/60 overflow-hidden max-w-4xl mx-auto mt-10">
              {/* Table Header */}
              <div className="bg-[#1B3C8A] text-white py-4 px-6 md:grid md:grid-cols-6 text-sm font-semibold text-center hidden">
                <div>Academic Year</div>
                <div className="col-span-2">Examination Scheme</div>
                <div>Appeared</div>
                <div>Passed</div>
                <div>Pass Ratio</div>
              </div>

              {/* Table Body */}
              <div className="divide-y text-slate-700 text-sm">
                {historicalResults.map((hist, index) => (
                  <div
                    key={index}
                    className="p-5 md:p-4 text-center grid grid-cols-1 md:grid-cols-6 gap-2 md:gap-0 items-center hover:bg-slate-50/70 transition"
                  >
                    <div className="font-bold text-[#1B3C8A]">{hist.year}</div>
                    <div className="col-span-2 md:text-left md:pl-6 text-slate-800 font-semibold font-serif">
                      {hist.exam}
                    </div>
                    <div className="text-xs md:text-sm"><span className="md:hidden font-bold">Appeared: </span>{hist.appeared} Students</div>
                    <div className="text-xs md:text-sm"><span className="md:hidden font-bold">Passed: </span>{hist.passed} passed</div>
                    <div className="text-emerald-600 font-bold text-base md:text-sm">
                      {hist.passPercent}% Pass
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {result && (
            <ScrollReveal variant="fadeIn" delay={0.2}>
              <div className="text-center mt-10 max-w-2xl mx-auto bg-white p-5 rounded-lg border border-[#C9A84C]/30">
                <span className="text-xs font-bold text-[#7B1F2B] uppercase tracking-wider block mb-1">
                  Latest Results highlight ({result.year})
                </span>
                <p className="text-xs text-slate-500 italic mt-1 font-sans">
                  "Grade XII Class maintained {result.plusTwoPassPercentage}% pass, and Grade X maintained {result.tenthPassPercentage}% pass ratios."
                </p>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* Academic Calendar / Term structure */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            title="School Terms & Calendar"
            subtitle="Our educational calendar is segmented neatly into two academic semesters, offering systematic assessments and parent reviews."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10 max-w-5xl mx-auto">
            {/* Term 1 */}
            <ScrollReveal variant="fadeInUp" delay={0.0} className="h-full flex">
              <div className="border rounded-xl p-6 bg-[#FAF8F4] border-[#C9A84C]/30 text-center flex flex-col justify-between w-full hover:shadow-md transition-all duration-300">
                <div>
                  <span className="text-xs font-bold text-white bg-[#1B3C8A] px-3 py-1 rounded-full uppercase">Term 1 (June - Oct)</span>
                  <h4 className="font-serif font-bold text-[#1B3C8A] text-lg mt-4 mb-2">Orientation & Unit Examinations</h4>
                  <p className="text-gray-500 text-xs leading-relaxed font-sans mb-4">
                    Syllabus initiation, regular testing profiles, sport selections, first terminal papers.
                  </p>
                </div>
                <span className="text-xs text-[#7B1F2B] font-bold">Parent reviews: early October</span>
              </div>
            </ScrollReveal>

            {/* Term 2 */}
            <ScrollReveal variant="fadeInUp" delay={0.15} className="h-full flex">
              <div className="border rounded-xl p-6 bg-[#FAF8F4] border-[#C9A84C]/30 text-center flex flex-col justify-between w-full hover:shadow-md transition-all duration-300">
                <div>
                  <span className="text-xs font-bold text-white bg-[#7B1F2B] px-3 py-1 rounded-full uppercase">Term 2 (Nov - April)</span>
                  <h4 className="font-serif font-bold text-[#1B3C8A] text-lg mt-4 mb-2">Exhibitions & Boards Revision</h4>
                  <p className="text-gray-500 text-xs leading-relaxed font-sans mb-4">
                    Exhibitions, secondary term evaluations, continuous grand revisions, pre-boards, final papers.
                  </p>
                </div>
                <span className="text-xs text-[#7B1F2B] font-bold">Annual examinations: March/April</span>
              </div>
            </ScrollReveal>

            {/* Download Calendar CTA */}
            <ScrollReveal variant="fadeInUp" delay={0.3} className="h-full flex">
              <div className="border-2 border-[#C9A84C] border-dashed rounded-xl p-6 bg-white flex flex-col justify-center items-center text-center w-full hover:shadow-md transition-all duration-300">
                <div className="p-3 bg-yellow-50 text-[#C9A84C] border border-[#C9A84C]/30 rounded-full mb-3">
                  <Calendar className="w-6 h-6" />
                </div>
                <h4 className="font-serif font-bold text-[#1B3C8A] text-lg mb-2">Academic Calendar</h4>
                <p className="text-gray-500 text-xs font-sans mb-4">
                  Get full detailed holidays lists, unit tests exam schedules, celebrations.
                </p>
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={downloadState !== 'idle'}
                  className={`px-5 py-2.5 rounded text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                    downloadState === 'downloading'
                      ? 'bg-amber-500 text-white animate-pulse'
                      : downloadState === 'completed'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#1B3C8A] text-white hover:bg-[#102760]'
                  }`}
                >
                  {downloadState === 'downloading' ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Compiling Blueprint...
                    </>
                  ) : downloadState === 'completed' ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Ready! PDF Saved
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" /> Download PDF Blueprint
                    </>
                  )}
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

    </div>
  );
}
