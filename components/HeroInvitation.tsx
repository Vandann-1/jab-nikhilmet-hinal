"use client";

import React from "react";
import { motion } from "framer-motion";
import { weddingData } from "@/lib/wedding-data";

export default function HeroInvitation() {
  const { couple, theDate } = weddingData;

  return (
    <section className="relative w-full flex flex-col items-center justify-start p-0 m-0 overflow-hidden bg-[#FAF1E2] select-none">
      {/* Full-bleed 9:16 Royal Archway & Couple Illustration */}
      <div className="relative w-full aspect-[9/16] overflow-hidden bg-[#FAF1E2]">
        <img
          src="/images/hero-invitation-bg.jpg"
          alt={`${couple.groom.firstName} & ${couple.bride.firstName} Royal Wedding Invitation`}
          className="w-full h-full object-cover block border-0 rounded-none shadow-none"
          draggable={false}
        />

        {/* Crisp Vector Typography Centered Inside the Upper Palace Archway */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute top-[11%] inset-x-0 px-14 flex flex-col items-center text-center pointer-events-none"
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

        {/* Soft bottom edge blend to seamlessly transition into cream background */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FAF1E2] via-[#FAF1E2]/60 to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
