"use client";
import React from 'react';
import { motion } from 'motion/react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  light?: boolean; // true = white text (for dark backgrounds)
}

export default function SectionHeader({ title, subtitle, align = 'center', light = false }: SectionHeaderProps) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.21, 1.02, 0.43, 1.01] }}
      className={`mb-12 ${isCentered ? 'text-center' : 'text-left'}`}
    >
      <h2
        className={`text-3xl md:text-4xl font-bold tracking-tight font-display mb-3 ${
          light ? 'text-white' : 'text-[#1B3C8A]'
        }`}
      >
        {title}
      </h2>
      
      {/* Gold underline bar */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "80px" }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 80, damping: 12, delay: 0.2 }}
        className={`h-1 bg-[#C9A84C] rounded-full ${
          isCentered ? 'mx-auto' : 'mr-auto'
        }`}
      />

      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-base md:text-lg ${
            light ? 'text-gray-200' : 'text-gray-600'
          } ${isCentered ? 'mx-auto' : ''}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
