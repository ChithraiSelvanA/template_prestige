"use client";
import React from 'react';
import { motion } from 'motion/react';

type AnimationVariant = 'fadeInUp' | 'fadeInLeft' | 'fadeInRight' | 'scaleUp' | 'fadeIn' | 'zoomOut';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: AnimationVariant;
  delay?: number;
  duration?: number;
  threshold?: number;
  className?: string;
  classNameMotion?: string;
  once?: boolean;
  key?: React.Key;
}

const variantsMap = {
  fadeInUp: {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0 }
  },
  fadeInLeft: {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 }
  },
  fadeInRight: {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 }
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.94 },
    visible: { opacity: 1, scale: 1 }
  },
  zoomOut: {
    hidden: { opacity: 0, scale: 1.05 },
    visible: { opacity: 1, scale: 1 }
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  }
};

export default function ScrollReveal({
  children,
  variant = 'fadeInUp',
  delay = 0,
  duration = 0.6,
  threshold = 0.12,
  className = '',
  classNameMotion = '',
  once = true,
}: ScrollRevealProps) {
  const chosenVariant = variantsMap[variant] || variantsMap.fadeInUp;

  return (
    <div className={className}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount: threshold }}
        transition={{
          duration,
          delay,
          ease: [0.21, 1.02, 0.43, 1.01] // elegant custom cubic-bezier ease out
        }}
        variants={chosenVariant}
        className={classNameMotion}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface StaggerContainerProps {
  children: React.ReactNode;
  delayChildren?: number;
  staggerBy?: number;
  threshold?: number;
  className?: string;
  once?: boolean;
}

export function StaggerContainer({
  children,
  delayChildren = 0,
  staggerBy = 0.1,
  threshold = 0.1,
  className = '',
  once = true,
}: StaggerContainerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold }}
      transition={{ staggerChildren: staggerBy, delayChildren }}
      className={className}
    >
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child;

        // Custom animate-item variants for children inside stagger
        const itemVariants = {
          hidden: { opacity: 0, y: 25 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              type: "spring",
              stiffness: 100,
              damping: 15
            }
          }
        };

        return (
          <motion.div variants={itemVariants}>
            {child}
          </motion.div>
        );
      })}
    </motion.div>
  );
}
