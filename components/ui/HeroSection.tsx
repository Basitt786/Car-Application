"use client";

import Image from "next/image";
import Link from "next/link";
import StateSection from "@/components/StateSection";
import { motion } from "framer-motion";

import SideRays from '@/components/SideRays';

export default function HeroSection() {
  return (
    <>
      <div
        className="
          relative
          w-screen
          left-1/2
          right-1/2
          -ml-[50vw]
          -mr-[50vw]
          h-[40vh]
          sm:h-[50vh]
          md:h-[60vh]
          lg:h-[70vh]
          overflow-hidden
          bg-zinc-950
        "
      >
        <Image
          src="/Hero.jpg"
          alt="HeroSection"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center w-full h-full z-0"
        />

        <div className="absolute inset-0 z-10 pointer-events-none mix-blend-screen opacity-70">
          <SideRays
            speed={2.5}
            rayColor1="#EAB308"
            rayColor2="#96c8ff"
            intensity={5}
            spread={3}
            origin={"top"}
            tilt={0}
            saturation={1.5}
            blend={0.75}
            falloff={1.6}
            opacity={1}
          />
        </div>

        <div className="absolute inset-0 bg-black/50 z-10" />

        <div
          className="
            absolute 
            inset-0
            flex 
            flex-col 
            items-center 
            justify-center
            text-center
            px-4
            z-20
          "
        >
          <motion.span
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="
              mb-2
              text-red-400
              uppercase
              tracking-[0.3em]
              text-[8px]
              sm:text-xs
              font-semibold
            "
          >
            Performance Division
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="
              text-2xl
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
              font-black
              uppercase
              leading-none
            "
          >
            <span className="text-white">Bimmer</span>{" "}
            <span className="bg-gradient-to-r from-red-500 via-red-400 to-red-600 bg-clip-text text-transparent">
              Garage
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="
              mt-2
              max-w-2xl
              text-gray-200
              text-[11px]
              sm:text-base
              md:text-lg
              leading-relaxed
            "
          >
            Create Your MasterPiece
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-3 sm:mt-6"
          >
            <button
              className="
                px-3 py-1.5
                sm:px-5 sm:py-2.5
                rounded-lg
                bg-gradient-to-r from-red-500 to-red-600
                text-white
                text-[9px]
                sm:text-xs
                font-bold
                uppercase
                tracking-widest
                shadow-md shadow-red-500/20
                hover:shadow-red-500/40
                transition-all duration-300
                cursor-pointer
              "
            >
              Explore Builds
            </button>
          </motion.div>
        </div>
      </div>

      {/* --- Counter Stats Block --- */}
      <StateSection />

      {/* --- Showcase Presentation Section --- */}
      <div className="relative w-full bg-[#070707] overflow-hidden py-10 sm:py-16 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.08),transparent_50%)] pointer-events-none" />

        <div className="container mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
          <div className="text-left space-y-4 mb-8 sm:mb-10 lg:mb-0 lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center">
            
            {/* Left Description Box */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] sm:text-xs font-semibold tracking-wider uppercase">
                M-Performance Elite
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[1.1]">
                Unleash The{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">
                  Pure Power
                </span>
              </h1>

              <p className="text-gray-400 text-xs sm:text-base tracking-wide max-w-md leading-relaxed">
                Experience premium engineering and high-performance modifications. Custom tuning, carbon aerodynamic setups, and track-ready setups tailored for the ultimate driving machine.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/gallery"
                  className="
                    px-4 py-2.5
                    sm:px-6 sm:py-3.5
                    rounded-xl
                    bg-gradient-to-r from-red-600 to-red-500
                    text-white
                    text-[10px] sm:text-xs
                    font-bold uppercase tracking-widest
                    hover:from-red-500 hover:to-red-400
                    hover:shadow-[0_4px_20px_rgba(239,68,68,0.25)]
                    transition-all duration-300
                  "
                >
                  Explore Fleet
                </Link>
                <Link
                  href="/services"
                  className="
                    px-4 py-2.5
                    sm:px-6 sm:py-3.5
                    rounded-xl
                    border border-white/10
                    bg-white/[0.02]
                    text-gray-300 hover:text-white hover:bg-white/[0.05]
                    text-[10px] sm:text-xs
                    font-bold uppercase tracking-widest
                    transition-all duration-300
                  "
                >
                  Our Services
                </Link>
              </div>
            </div>

            {/* Right Card Graphics Overlay */}
            <div className="lg:col-span-7 relative w-full h-[200px] sm:h-[340px] lg:h-[500px]">
              <div className="relative w-full h-full rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 bg-neutral-900 group shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                <Image
                  src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1200"
                  alt="BMW M-Performance Showcase"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end backdrop-blur-md bg-black/40 border border-white/10 p-2.5 sm:p-4 rounded-lg sm:rounded-xl">
                  <div>
                    <h3 className="text-white text-[10px] sm:text-sm font-bold uppercase tracking-wider">
                      BMW M4 Competition
                    </h3>
                    <p className="text-red-400 text-[8px] sm:text-[10px] uppercase tracking-widest font-semibold mt-0.5">
                      Twin-Turbo Inline-6
                    </p>
                  </div>
                  <span className="text-white font-mono font-bold text-[9px] sm:text-xs bg-red-600 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded">
                    503 HP
                  </span>
                </div>
              </div>

              {/* Float Mini Image */}
              <div className="absolute -bottom-4 -left-2 w-[160px] sm:w-[220px] h-[100px] sm:h-[150px] rounded-xl overflow-hidden border border-white/10 shadow-2xl hidden sm:block z-20 transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                <Image
                  src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=600"
                  alt="Engine Tuning Setup"
                  fill
                  sizes="220px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}