import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { withAlpha } from '../../utils/color';

interface MetricCardProps {
  metric: {
    id: string;
    value: string;
    label: string;
    suffix?: string;
  };
  index: number;
  accentColor?: string;
}

const CARD_FADE_UP = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1] as any,
    },
  },
};

export const MetricCard: React.FC<MetricCardProps> = ({
  metric,
  index,
  accentColor = 'rgb(247, 192, 89)',
}) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  // Detect ranges (e.g. "4–8"), decimals (e.g. "99.9"), or integers (e.g. "10+", "100")
  const isRange = /[–-]/.test(metric.value);
  const decimalMatch = metric.value.match(/^(\d+)\.(\d+)$/);
  const decimalPlaces = decimalMatch ? decimalMatch[2].length : 0;
  const numericTarget = !isRange ? parseFloat(metric.value.replace(/[^0-9.]/g, '')) : NaN;
  const hasAnimatableNumber = !isRange && !Number.isNaN(numericTarget);

  const [count, setCount] = useState(0);

  // Animated counter with easing
  useEffect(() => {
    if (!isInView || !hasAnimatableNumber) return;

    const duration = 1800;
    const startTime = Date.now();
    let rafId = 0;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const factor = Math.pow(10, decimalPlaces);
      const currentValue = Math.floor(easeOutCubic * numericTarget * factor) / factor;
      setCount(currentValue);

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        setCount(numericTarget);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, hasAnimatableNumber, numericTarget, decimalPlaces]);

  let displayValue = metric.value;
  if (hasAnimatableNumber) {
    const formatted = decimalPlaces > 0 ? count.toFixed(decimalPlaces) : Math.round(count).toString();
    displayValue = metric.value.includes('+') ? `${formatted}+` : formatted;
  }

  return (
    <motion.div
      ref={cardRef}
      variants={CARD_FADE_UP}
      className="relative group overflow-hidden rounded-2xl p-4 sm:p-6 desktop:p-8 flex flex-col items-center text-center"
      style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.06)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}
    >
      {/* Subtle hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${withAlpha(accentColor, 0.08)} 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 w-full">
        {/* Animated Number */}
        <motion.div
          className="text-[28px] sm:text-[38px] tablet:text-[46px] desktop:text-[56px] font-bold mb-1.5 sm:mb-2 tracking-tight transition-colors duration-500"
          style={{
            color: accentColor,
            fontFeatureSettings: '"lnum" on, "cv11" on, "cv05" on, "cv13" on',
          }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{
            type: 'spring',
            duration: 0.8,
            delay: index * 0.1,
            bounce: 0.3,
          }}
        >
          {displayValue}
          {metric.suffix && (
            <span className="text-[18px] sm:text-[24px] desktop:text-[32px] ml-0.5 sm:ml-1">
              {metric.suffix}
            </span>
          )}
        </motion.div>

        {/* Label */}
        <p className="text-[13px] sm:text-[14px] font-medium text-white/70 leading-tight">
          {metric.label}
        </p>
      </div>

      {/* Bottom accent line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[1px] transition-colors duration-500"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${withAlpha(accentColor, 0.4)} 50%, transparent 100%)`,
        }}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
      />
    </motion.div>
  );
};
