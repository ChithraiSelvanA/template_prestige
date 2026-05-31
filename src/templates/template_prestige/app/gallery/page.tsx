"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { TenantViewModel } from '@/core/viewmodels/tenant.viewmodel';
import SectionHeader from '../../components/SectionHeader';
import Image from 'next/image';

interface GalleryProps {
  data: TenantViewModel;
}

export default function Gallery({ data }: GalleryProps) {
  const allImages = data.gallery ?? [];
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);

  const categories = ['all', 'campus', 'academics', 'culture', 'sports'];

  const filteredImages = selectedCategory === 'all'
    ? allImages
    : allImages.filter(img => img.category.toLowerCase() === selectedCategory);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx === null) return;
    setActivePhotoIdx((prev) => (prev === 0 ? filteredImages.length - 1 : prev! - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx === null) return;
    setActivePhotoIdx((prev) => (prev === filteredImages.length - 1 ? 0 : prev! + 1));
  };

  return (
    <div className="fade-in bg-[#FAF8F4] min-h-screen relative">
      
      {/* Page Hero Banner */}
      <section className="bg-[#1B3C8A] border-b-4 border-[#C9A84C] py-16 text-white text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center gap-2">
          <span className="text-[11px] uppercase tracking-widest text-[#C9A84C] font-bold">
            Campus Snapshots
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold">Photo Gallery</h1>
          <div className="flex items-center gap-2 text-xs font-sans mt-2 text-slate-300">
            <Link href="/" className="hover:text-[#C9A84C]">Home</Link>
            <span>•</span>
            <span className="text-[#C9A84C] font-bold">Photo Gallery</span>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A84C]/5 rounded-full filter blur-3xl" />
      </section>

      {/* Categories filters */}
      <section className="py-10 bg-white border-b border-[#C9A84C]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition duration-150 focus:outline-none cursor-pointer ${
                  selectedCategory === cat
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

      {/* Grid of photos */}
      <section className="py-20 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            title="A Glimpse into Scholastic & Extracurricular Life"
            subtitle="Walk through our rich classroom initiatives, scientific explorations, state athletics wins and visual art festivals."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-10">
            {filteredImages.map((img, idx) => (
              <div
                key={img.key || idx}
                onClick={() => setActivePhotoIdx(idx)}
                className="group relative h-64 bg-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-slate-150 cursor-pointer transform hover:scale-101 transition duration-300"
              >
                <Image
                  src={img.imageUrl}
                  alt={img.caption}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-500"
                />
                
                {/* Overlay details */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-4">
                  <div className="flex items-center justify-between gap-1 w-full text-white">
                    <span className="text-[10px] bg-[#C9A84C] text-[#1B3C8A] font-bold px-2 py-0.5 rounded uppercase">
                      {img.category}
                    </span>
                    <Maximize2 className="w-4 h-4 text-white opacity-80" />
                  </div>
                  <h4 className="text-xs text-white leading-normal mt-2 font-medium truncate font-sans">
                    {img.caption}
                  </h4>
                </div>
              </div>
            ))}
            {filteredImages.length === 0 && (
              <div className="col-span-full text-center py-6 text-slate-400">
                No snapshots match this category filter page.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Safe State Lightbox Overlay */}
      {activePhotoIdx !== null && filteredImages[activePhotoIdx] && (
        <div
          onClick={() => setActivePhotoIdx(null)}
          className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-center items-center p-4 md:p-10 transition-all duration-300"
        >
          {/* Close trigger button */}
          <button
            onClick={() => setActivePhotoIdx(null)}
            className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition cursor-pointer"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-4 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition cursor-pointer z-10"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Content panel */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-col items-center max-w-4xl max-h-[80vh] bg-[#102760] rounded-xl overflow-hidden shadow-2xl border border-white/10 p-2 relative"
          >
            <div className="relative w-[85vw] max-w-3xl h-[50vh] md:h-[60vh]">
              <img
                src={filteredImages[activePhotoIdx].imageUrl}
                alt={filteredImages[activePhotoIdx].caption}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="bg-[#1B3C8A] w-full text-white text-center py-4 px-6">
              <span className="text-[10px] bg-[#C9A84C] text-[#1B3C8A] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                Category: {filteredImages[activePhotoIdx].category}
              </span>
              <p className="text-xs md:text-sm text-slate-100 font-sans leading-relaxed">
                {filteredImages[activePhotoIdx].caption}
              </p>
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute right-4 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition cursor-pointer z-10"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}

    </div>
  );
}
