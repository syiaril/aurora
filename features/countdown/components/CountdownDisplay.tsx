'use client';

import React from 'react';
import { CountdownTimeRemaining } from '../types';
import { CountdownUnit } from './CountdownUnit';

interface CountdownDisplayProps {
  remaining: CountdownTimeRemaining;
}

export function CountdownDisplay({ remaining }: CountdownDisplayProps) {
  const { days, hours, minutes, seconds } = remaining;

  return (
    <div 
      className="grid grid-cols-4 gap-2 sm:gap-4 md:gap-6 max-w-2xl mx-auto w-full px-4"
      role="timer"
      aria-live="off" // Prevent continuous audio disruption on every tick
      aria-label={`Time remaining: ${days} days, ${hours} hours, ${minutes} minutes, and ${seconds} seconds`}
    >
      <CountdownUnit value={days} label="Days" />
      <CountdownUnit value={hours} label="Hours" />
      <CountdownUnit value={minutes} label="Minutes" />
      <CountdownUnit value={seconds} label="Seconds" />
    </div>
  );
}
