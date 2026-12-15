'use client';

import { motion } from 'framer-motion';

interface StatRingProps {
  value: number;
  max: number;
  label: string;
  unit?: string;
  color?: string;
  size?: number;
  strokeWidth?: number;
}

export function StatRing({
  value,
  max,
  label,
  unit,
  color = '#F4511E',
  size = 88,
  strokeWidth = 7,
}: StatRingProps) {
  const percentage = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth={strokeWidth}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-bold leading-none text-[#050A2B] sm:text-xl">
            {value}
          </span>
          {unit && (
            <span className="mt-0.5 text-[8px] font-semibold uppercase tracking-wider text-[#475569]">
              {unit}
            </span>
          )}
        </div>
      </div>

      <p className="mt-2 text-center text-[10px] font-semibold uppercase tracking-wider text-[#475569] sm:text-[11px]">
        {label}
      </p>
    </div>
  );
}