"use client";
import React, { useEffect, useRef } from 'react';
import { useMotionValue, useTransform, animate, useInView } from 'motion/react';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number; // duration in seconds
  formattingFn?: (val: number) => string;
}

export default function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  duration = 1.6,
  formattingFn
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const count = useMotionValue(0);
  
  // Format or round the motion value
  const rounded = useTransform(count, (latest) => {
    const roundedVal = Math.round(latest);
    if (formattingFn) return formattingFn(roundedVal);
    
    // Add thousands separators if large number
    if (roundedVal >= 1000) {
      return roundedVal.toLocaleString();
    }
    return String(roundedVal);
  });

  const isInView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration,
        ease: [0.16, 1, 0.3, 1], // easeOutExpo for decelerating count-ups
      });
      return () => controls.stop();
    }
  }, [isInView, value, count, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      <span ref={ref}>{value === 0 ? "0" : ""}</span>
      {/* A small trick to bind Framer Motion transform value dynamically to render */}
      <span ref={(el) => {
        if (!el) return;
        return rounded.on("change", (latest) => {
          el.textContent = latest;
        });
      }} />
      {suffix}
    </span>
  );
}
