"use client";

import React from "react";
import { motion } from "framer-motion";
import { weddingData } from "@/lib/wedding-data";

interface HeroInvitationProps {
  isRevealed?: boolean;
}

export default function HeroInvitation({ isRevealed = true }: HeroInvitationProps) {
  const { couple, theDate } = weddingData;

  return (
    <section className="relative w-full flex flex-col items-center justify-start p-0 m-0 overflow-hidden bg-[#FAF1E2] select-none">
      {/* Full-bleed 9:16 Royal Archway & Animated Walking Couple */}
      <div className="relative w-full aspect-[9/16] overflow-hidden bg-[#FAF1E2]">
        {/* Layer 1: Palace Archway, Pillars & Garlands */}
        <img
          src="/images/hero-archway-bg.jpg"
          alt={`${couple.groom.firstName} & ${couple.bride.firstName} Royal Wedding Archway`}
          className="w-full h-full object-cover block border-0 rounded-none shadow-none"
          draggable={false}
        />

        {/* Layer 2: Crisp Vector Typography Centered Inside the Upper Palace Archway */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isRevealed ? 1 : 0, y: isRevealed ? 0 : 10 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute top-[11%] inset-x-0 px-14 flex flex-col items-center text-center pointer-events-none z-10"
        >
          <span className="text-[#8B6514] font-serif text-[11px] sm:text-xs font-bold tracking-[0.18em] mb-2">
            {couple.auspiciousSymbol}
          </span>

          <p className="text-[#5C4438] font-serif text-[11px] sm:text-xs leading-snug max-w-[210px] mb-2.5 font-medium">
            {couple.tagline}
          </p>

          <h1 className="font-cinzel text-[#7A1424] font-black leading-[1.08] tracking-wide drop-shadow-sm">
            <span className="block text-3xl sm:text-4xl">
              {couple.groom.firstName}
            </span>
            <span className="block font-script text-2xl sm:text-3xl text-[#A9801C] font-normal my-0.5">
              &amp;
            </span>
            <span className="block text-3xl sm:text-4xl">
              {couple.bride.firstName}
            </span>
          </h1>

          <div className="mt-3 flex items-center gap-2">
            <span className="h-[1px] w-5 bg-[#C59B27]/70" />
            <span className="text-[#4A3408] font-serif text-xs sm:text-sm font-bold tracking-wide">
              {theDate.formattedDisplayDate}
            </span>
            <span className="h-[1px] w-5 bg-[#C59B27]/70" />
          </div>
        </motion.div>

        {/* Layer 3: Couple Walking Gently Forward Into the Palace Archway */}
        <motion.div
          initial={{ scale: 1.04, y: "1.4%" }}
          animate={
            isRevealed
              ? { scale: 0.94, y: "-2.2%" }
              : { scale: 1.04, y: "1.4%" }
          }
          transition={{ duration: 9, ease: "easeInOut" }}
          style={{
            left: "21.48%",
            top: "49.06%",
            width: "63.80%",
            height: "48.33%",
            transformOrigin: "50% 85%",
          }}
          className="absolute pointer-events-none z-20"
        >
          <motion.img
            src="/images/hero-couple.png"
            alt={`${couple.groom.firstName} & ${couple.bride.firstName}`}
            animate={
              isRevealed
                ? {
                    y: [0, -3, 0, -2.5, 0],
                    rotate: [-0.55, 0.45, -0.45, 0.55, -0.55],
                  }
                : { y: 0, rotate: 0 }
            }
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "50% 90%" }}
            className="w-full h-full object-contain block select-none"
            draggable={false}
          />
        </motion.div>

        {/* Layer 4: Foreground Bottom Rose Bushes framing their walk */}
        <img
          src="/images/hero-roses-fg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 w-full h-auto pointer-events-none z-30 select-none"
          draggable={false}
        />

        {/* Soft bottom edge blend to seamlessly transition into cream background */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FAF1E2] via-[#FAF1E2]/60 to-transparent pointer-events-none z-40" />
      </div>
    </section>
  );
}
