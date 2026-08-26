"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { sounds } from "./SoundEffects";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "cyan";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export default function MagneticButton({
  children,
  className = "",
  strength = 25,
  variant = "primary",
  onClick,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);

    setPosition({
      x: (middleX / (width / 2)) * strength,
      y: (middleY / (height / 2)) * strength,
    });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseEnter = () => {
    sounds.playHover();
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    sounds.playClick();
    if (onClick) onClick(e);
  };

  let variantStyles = "";
  if (variant === "primary") {
    variantStyles =
      "bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white shadow-md dark:shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-lg dark:hover:shadow-[0_0_28px_rgba(99,102,241,0.6)] border border-indigo-400/30";
  } else if (variant === "cyan") {
    variantStyles =
      "bg-gradient-to-r from-cyan-600 to-teal-500 hover:from-cyan-500 hover:to-teal-400 text-white shadow-md dark:shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-lg dark:hover:shadow-[0_0_28px_rgba(6,182,212,0.6)] border border-cyan-400/30";
  } else if (variant === "secondary") {
    variantStyles =
      "bg-white dark:bg-slate-800/90 hover:bg-slate-50 dark:hover:bg-slate-700/90 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/80 shadow-sm dark:shadow-md backdrop-blur-md";
  } else if (variant === "outline") {
    variantStyles =
      "bg-transparent hover:bg-indigo-50 dark:hover:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-300 dark:border-indigo-500/40 hover:border-indigo-400 shadow-sm";
  } else if (variant === "ghost") {
    variantStyles = "bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300";
  }

  return (
    <motion.button
      ref={ref}
      className={`relative inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${variantStyles} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 350, damping: 20, mass: 0.5 }}
      {...(props as unknown as React.ComponentProps<typeof motion.button>)}
    >
      {children}
    </motion.button>
  );
}
