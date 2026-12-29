import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  GridIcon,
  ShieldCheckIcon,
  TagIcon,
  AwardIcon,
  TruckIcon,
} from "./Icons";

export default function HeroSection() {
  return (
    <>
      {/* ========================================================= */}
      {/* 1. MOBILE VIEW (< sm): Compact Athletic Poster (Idea 2)   */}
      {/* ========================================================= */}
      <section className="sm:hidden relative w-full h-[475px] xs:h-[505px] bg-[#070B14] overflow-hidden text-white flex flex-col justify-between border-b border-stone-800/80">
        {/* Background Image: 9:16 Portrait Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/kinetix-hero-mobile.jpg"
            alt="Kinetix Premium Fitness Equipment"
            fill
            priority
            className="object-cover object-bottom"
          />
          {/* Top gradient for crystal clear text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/55 to-transparent h-[65%]" />
          {/* Subtle bottom gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        {/* Content Container - Clean Header at Top */}
        <div className="relative z-10 px-4 pt-6 xs:pt-7 flex flex-col items-center text-center">
          {/* Subtitle tag */}
          <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[10px] xs:text-[11px] font-bold tracking-widest text-cyan-400 uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span>Fitness • Sports • Wellness</span>
          </div>

          {/* Main Title */}
          <h1 className="text-[28px] xs:text-[32px] font-black tracking-tight text-white leading-[1.12] mb-2.5 drop-shadow-md">
            Gear Up for a <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 font-black">
              Healthier You
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-[12px] text-stone-200 font-medium leading-relaxed max-w-xs mx-auto drop-shadow-sm">
            Premium Sports &amp; Fitness Equipment for Every Age and Every Goal
          </p>
        </div>

        {/* Bottom Thumb Zone: Style 1 - Clean Gradient CTA */}
        <div className="relative z-10 px-4 pb-4 flex flex-col items-center">
          <Link
            href="/products"
            className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold text-xs xs:text-sm shadow-lg shadow-blue-500/30 active:scale-95 transition-all text-center tracking-wide"
          >
            <span>Shop Now</span>
          </Link>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. TABLET & DESKTOP VIEW (>= sm): Widescreen Hero Banner  */}
      {/* ========================================================= */}
      <section className="hidden sm:block relative w-full bg-[#070B14] overflow-hidden text-white border-b border-stone-200/50">
        {/* Background Image: 16:9 Widescreen */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/kinetix-hero-desktop.jpg"
            alt="KINETIX Sports & Fitness Equipment"
            fill
            priority
            className="object-cover object-[75%_center] lg:object-center brightness-95"
          />
          {/* Overlays for enhanced text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070B14]/90 via-[#070B14]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/50 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1520px] mx-auto px-6 sm:px-10 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-12 md:py-14 lg:py-16 xl:py-20 flex flex-col justify-between min-h-[530px] md:min-h-[560px] lg:min-h-[580px] xl:min-h-[660px] 2xl:min-h-[720px]">
          <div className="max-w-3xl my-auto">
            {/* Subtitle tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold tracking-widest text-cyan-400 uppercase mb-4 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span>Fitness • Sports • Wellness</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl md:text-5xl lg:text-[58px] xl:text-[66px] font-black tracking-tight leading-[1.08] mb-5 text-white drop-shadow-sm">
              Gear Up for a <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 font-black">
                Healthier You
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-base lg:text-lg text-stone-200 max-w-xl font-normal mb-8 leading-relaxed">
              Premium Sports &amp; Fitness Equipment for Every Age and Every Goal
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <Link
                href="/products"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-500/30 hover:shadow-blue-500/45 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95"
              >
                <span>Shop Now</span>
              </Link>

              <Link
                href="#categories"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-stone-400/50 hover:border-blue-500 bg-black/40 hover:bg-blue-500/15 backdrop-blur-xs text-white font-bold text-sm sm:text-base transition-all active:scale-95"
              >
                <GridIcon className="w-4 h-4 text-cyan-400" />
                <span>Explore Categories</span>
              </Link>
            </div>

            {/* Desktop Trust Badges Row */}
            <div className="grid grid-cols-4 gap-4 pt-6 border-t border-white/15">
              <div className="flex items-center gap-2.5 group">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center shrink-0 text-cyan-400 shadow-[0_0_12px_rgba(37,99,235,0.25)] group-hover:scale-110 transition-transform">
                  <ShieldCheckIcon className="w-4 h-4" />
                </div>
                <span className="text-[13px] font-semibold text-white/95 tracking-wide whitespace-nowrap">
                  High Quality
                </span>
              </div>

              <div className="flex items-center gap-2.5 group">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center shrink-0 text-cyan-400 shadow-[0_0_12px_rgba(37,99,235,0.25)] group-hover:scale-110 transition-transform">
                  <TagIcon className="w-4 h-4" />
                </div>
                <span className="text-[13px] font-semibold text-white/95 tracking-wide whitespace-nowrap">
                  Affordable Prices
                </span>
              </div>

              <div className="flex items-center gap-2.5 group">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center shrink-0 text-cyan-400 shadow-[0_0_12px_rgba(37,99,235,0.25)] group-hover:scale-110 transition-transform">
                  <AwardIcon className="w-4 h-4" />
                </div>
                <span className="text-[13px] font-semibold text-white/95 tracking-wide whitespace-nowrap">
                  Trusted by Athletes
                </span>
              </div>

              <div className="flex items-center gap-2.5 group">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center shrink-0 text-cyan-400 shadow-[0_0_12px_rgba(37,99,235,0.25)] group-hover:scale-110 transition-transform">
                  <TruckIcon className="w-4 h-4" />
                </div>
                <span className="text-[13px] font-semibold text-white/95 tracking-wide whitespace-nowrap">
                  Fast Delivery
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
