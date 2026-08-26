"use client";

import React, { useEffect, useState, useRef } from "react";

interface AnimatedCounterProps {
  value: string; // e.g. "5,000+", "2.5+", "3,000+", "40%", "2 GB", "<100ms"
  className?: string;
  duration?: number; // ms
}

export default function AnimatedCounter({
  value,
  className = "",
  duration = 1400,
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState<string>("0");
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    // Only animate once
    if (hasAnimatedRef.current) {
      setDisplayValue(value);
      return;
    }
    hasAnimatedRef.current = true;

    // Parse the value string: Prefix, Number, Suffix
    // Examples: "<100ms", "5,000+", "2.5+ Yrs", "-40%", "2 GB"
    const match = value.match(/^([^0-9.]*)([0-9.,]+)(.*)$/);

    if (!match) {
      setDisplayValue(value);
      return;
    }

    const prefix = match[1];
    const numStr = match[2];
    const suffix = match[3];

    const hasComma = numStr.includes(",");
    const hasDecimal = numStr.includes(".");
    const targetNum = parseFloat(numStr.replace(/,/g, ""));

    if (isNaN(targetNum)) {
      setDisplayValue(value);
      return;
    }

    let animationFrameId: number;
    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Smooth ease-out cubic curve
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentVal = targetNum * easeOut;

      let formattedNumber: string;
      if (hasDecimal) {
        formattedNumber = currentVal.toFixed(1);
      } else if (hasComma) {
        formattedNumber = Math.floor(currentVal).toLocaleString("en-US");
      } else {
        formattedNumber = Math.floor(currentVal).toString();
      }

      if (progress < 1) {
        setDisplayValue(`${prefix}${formattedNumber}${suffix}`);
        animationFrameId = requestAnimationFrame(updateCounter);
      } else {
        // Guarantee exact final value at the end
        setDisplayValue(value);
      }
    };

    animationFrameId = requestAnimationFrame(updateCounter);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [value, duration]);

  return <span className={className}>{displayValue}</span>;
}
