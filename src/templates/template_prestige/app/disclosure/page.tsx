"use client";
import React from 'react';
import Link from 'next/link';
import { FileText, Printer, ShieldCheck } from 'lucide-react';
import { TenantViewModel } from '@/core/viewmodels/tenant.viewmodel';
import SectionHeader from '../../components/SectionHeader';

interface DisclosureProps {
  data: TenantViewModel;
}

export default function Disclosure({ data }: DisclosureProps) {
  const currentYear = new Date().getFullYear();
  const config = data.school.themeConfig || {};

  const handlePrint = (e: React.MouseEvent) => {
    e.preventDefault();
    window.print();
  };

  const generalInfo = [
    { label: "Name of School", val: data.school.name },
    { label: "Affiliation Board Scheme", val: "Central Board of Secondary Education (CBSE), New Delhi" },
    { label: "CBSE School Registration Code", val: config.schoolCode || "55124" },
    { label: "Affiliation Code Number", val: config.affiliationNumber || "1931829" },
    { label: "School Status / Senior Level", val: config.schoolStatus || "Senior Secondary" },
    { label: "Affiliation Status", val: config.affiliationStatus || "Provisional (Extended to 2029)" },
    { label: "Principal", val: `${data.leadership?.[1]?.name || "Mrs. S. Mythili"} (M.Sc., B.Ed.)` },
    { label: "Official Office Email", val: data.school.email },
    { label: "Contact Hotline Number", val: data.school.phone },
    { label: "Postal Address", val: data.school.fullAddress }
  ];

  const documents = [
    { id: "1", docName: "Society / Trust Registration Act certificate copy", status: "Verified & Available on Request" },
    { id: "2", docName: "No Objection Certificate (NOC) copy from State Government", status: "Verified & Available on Request" },
    { id: "3", docName: "Recognition Certificate copy from State DEO", status: "Verified & Available on Request" },
    { id: "4", docName: "Building Safety Certificate copy complying National Code", status: "Verified & Available on Request" },
    { id: "5", docName: "Fire Safety Certificate copy registered under State Fire Force", status: "Verified & Available on Request" },
    { id: "6", docName: "Water Safety Health & Hygiene Sanitation certificate copy", status: "Verified & Available on Request" },
    { id: "7", docName: "Official CBSE Affiliation Extension Letter copy", status: "Verified & Available on Request" }
  ];

  const staff = [
    { label: "Headmistress / Principal", count: "1" },
    { label: "Senior Post-Graduate Teachers (PGT)", count: "18" },
    { label: "Trained Graduate Teachers (TGT)", count: "42" },
    { label: "Primary Teachers (PRT)", count: "30" },
    { label: "Special Education Teacher", count: "2" },
    { label: "Physical Education Instructors (PET)", count: "4" },
    { label: "Teacher-to-section ratio", count: "1.5 : 1" }
  ];

  const physicalInfra = [
    { parameter: "Total Campus Size", value: config.campusArea || "4.5 Acres (18,210 Sq. Mtrs)" },
    { parameter: "Active Classrooms count", value: config.classroomCount || "48 Rooms (Regular Size)" },
    { parameter: "Science Laboratories (Combined Physic/Chemistry/Biology)", value: "3 Labs (Spacious, well-ventilated)" },
    { parameter: "Computer & Robotics labor", value: "2 Labs with 60 high-end computer workstations" },
    { parameter: "Digital Library physical volumes", value: "Over 15,000 reference volumes & digital catalog" },
    { parameter: "Boys toilets installation count", value: "24 Individual sanitary units" },
    { parameter: "Girls toilets installation count", value: "24 Individual sanitary units" }
  ];

  return (
    <div className="fade-in bg-white min-h-screen py-12 print:py-0 font-sans text-slate-800">
      <div className="max-w-4xl mx-auto px-6 print:px-0">
        
        {/* Top Breadcrumb & Action button */}
        <div className="flex justify-between items-center border-b pb-4 mb-8 print:hidden">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#1B3C8A]">Home</Link>
            <span>/</span>
            <span className="text-[#7B1F2B] font-bold">CBSE Mandatory Public Disclosure</span>
          </div>
          <button
            onClick={handlePrint}
            className="border-2 border-[#1B3C8A] text-[#1B3C8A] hover:bg-[#1B3C8A] hover:text-white px-4 py-2 rounded text-xs font-bold transition flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" /> Print Document (PDF)
          </button>
        </div>

        {/* Head Block */}
        <div className="text-center mb-10 border-b-2 border-double border-[#C9A84C] pb-6">
          <span className="text-[10px] bg-[#C9A84C] text-[#1B3C8A] font-black uppercase tracking-widest px-3.5 py-1.5 rounded inline-block mb-3">
            CBSE Appendix IX Requirement
          </span>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-[#1B3C8A]">
            Mandatory Public Disclosure
          </h1>
          <p className="text-xs text-gray-500 font-sans tracking-wide mt-1 uppercase">
            {data.school.name} • GST Road, Guindy, Chennai
          </p>
          <span className="text-[10px] text-slate-400 block mt-2 print:text-slate-600">
            Current Session State: {currentYear-1} - {currentYear} • Last Updated: 30th May 2026
          </span>
        </div>

        {/* Section A: General Info */}
        <div className="mb-12">
          <h2 className="text-sm uppercase font-bold text-[#7B1F2B] tracking-wider mb-4 border-b pb-1.5 flex items-center gap-2">
            <span className="w-1.5 h-4 bg-[#7B1F2B] rounded-sm" /> A. General Information
          </h2>
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <tbody>
                {generalInfo.map((item, idx) => (
                  <tr
                    key={idx}
                    className={`border-b last:border-0 ${idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}
                  >
                    <td className="w-1/3 p-4 font-semibold text-[#1B3C8A] border-r border-slate-200">
                      {item.label}
                    </td>
                    <td className="p-4 text-slate-700 font-medium leading-relaxed">
                      {item.val}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section B: Documents & Certificates */}
        <div className="mb-12">
          <h2 className="text-sm uppercase font-bold text-[#7B1F2B] tracking-wider mb-4 border-b pb-1.5 flex items-center gap-2">
            <span className="w-1.5 h-4 bg-[#7B1F2B] rounded-sm" /> B. Documents & Certificates
          </h2>
          <p className="text-[11px] text-gray-500 mb-3 font-sans print:hidden leading-normal">
            Note: Complying with Central Board requirements, verified PDF copies of these safety parameters are cataloged in our administrative cabinet and available on direct request.
          </p>
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="bg-[#1B3C8A] text-white">
                  <th className="p-3 w-12 text-center border-r border-[#C9A84C]/20">S.No</th>
                  <th className="p-3 border-r border-[#C9A84C]/20">Document Name</th>
                  <th className="p-3 text-center">Verification Status</th>
                </tr>
              </thead>
              <tbody className="divide-y text-slate-700">
                {documents.map((doc, idx) => (
                  <tr
                    key={doc.id}
                    className={`${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}
                  >
                    <td className="p-3 text-center border-r border-slate-200">{doc.id}</td>
                    <td className="p-3 font-semibold text-slate-800 border-r border-slate-200 leading-normal">
                      {doc.docName}
                    </td>
                    <td className="p-3 text-center font-bold text-emerald-600">
                      {doc.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section C: Staffing metrics */}
        <div className="mb-12">
          <h2 className="text-sm uppercase font-bold text-[#7B1F2B] tracking-wider mb-4 border-b pb-1.5 flex items-center gap-2">
            <span className="w-1.5 h-4 bg-[#7B1F2B] rounded-sm" /> C. Staffing Details
          </h2>
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <tbody>
                {staff.map((item, idx) => (
                  <tr
                    key={idx}
                    className={`border-b last:border-0 ${idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}
                  >
                    <td className="w-1/2 p-4 font-semibold text-[#1B3C8A] border-r border-slate-200">
                      {item.label}
                    </td>
                    <td className="p-4 text-center text-slate-700 font-bold">
                      {item.count}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section D: Physical Infrastructure */}
        <div className="mb-12">
          <h2 className="text-sm uppercase font-bold text-[#7B1F2B] tracking-wider mb-4 border-b pb-1.5 flex items-center gap-2">
            <span className="w-1.5 h-4 bg-[#7B1F2B] rounded-sm" /> D. Physical Campus Infrastructure
          </h2>
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="bg-[#1B3C8A] text-white">
                  <th className="p-3 border-r border-[#C9A84C]/20">Physical Parametrical Scheme</th>
                  <th className="p-3 text-center">Sanctioned Dimension / Capacity Details</th>
                </tr>
              </thead>
              <tbody className="divide-y text-slate-700">
                {physicalInfra.map((infra, idx) => (
                  <tr
                    key={idx}
                    className={`${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}
                  >
                    <td className="p-3 font-semibold text-[#1B3C8A] border-r border-slate-200 leading-normal">
                      {infra.parameter}
                    </td>
                    <td className="p-3 text-center font-medium text-slate-700 leading-relaxed">
                      {infra.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Foot of disclosure document */}
        <div className="border-t border-[#C9A84C] pt-6 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[11px] gap-2">
          <span>St. Thomas Educational and Charitable Trust © {currentYear}</span>
          <span className="font-serif italic text-slate-500 font-semibold text-center md:text-right">
            Affiliation Certificate: CBSE/AFF/IX/Appendix-IX/2026/Code-55124
          </span>
        </div>

      </div>
    </div>
  );
}
