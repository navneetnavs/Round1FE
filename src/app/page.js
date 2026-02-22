"use client";

import { motion } from "framer-motion";
import { Gavel, FileText, CheckSquare, Receipt } from "lucide-react";
import FloatingCard from "@/components/FloatingCard";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden flex flex-col md:flex-row items-center w-full px-6 py-12 md:p-12 lg:p-24 max-w-7xl mx-auto">

      {/* Background Blobs */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="blob-bg w-[600px] h-[100px] top-10 -left-20 rotate-12 blur-[80px]" />
        <div className="blob-bg w-[800px] h-[120px] top-1/2 right-[-10%] -rotate-6 blur-[100px]" />
        <div className="blob-bg w-[400px] h-[80px] bottom-10 left-1/4 -rotate-12 blur-[60px]" />

        {/* Pills matching the design loosely */}
        <div className="hidden md:block absolute top-[15%] right-[2%] w-[340px] h-[80px] bg-[#e6efff] rounded-full z-0"></div>
        <div className="hidden md:block absolute top-[30%] right-[10%] w-[300px] h-[70px] bg-[#e6efff] rounded-full z-0"></div>
        <div className="hidden md:block absolute top-[45%] right-[-5%] w-[400px] h-[90px] bg-[#e6efff] rounded-full z-0"></div>
        <div className="hidden md:block absolute top-[60%] left-[-10%] w-[250px] h-[80px] bg-[#e6efff] rounded-full z-0"></div>
        <div className="hidden md:block absolute top-[80%] left-[5%] w-[380px] h-[80px] bg-[#e6efff] rounded-full z-0"></div>
      </div>

      {/* Left side text content */}
      <div className="w-full lg:w-[48%] relative z-10 flex flex-col pt-16 md:pt-0">
        <motion.h1
          className="text-[2.75rem] md:text-5xl lg:text-[3.9rem] font-medium tracking-tight text-[#8389a3] leading-[1.12]"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, type: "spring", damping: 20 }}
        >
          <span className="whitespace-nowrap">A single platform to</span> <br />
          <span className="whitespace-nowrap"><span className="font-bold text-[#454d7f] dark:text-[#aab1f4]">manage</span> every part of</span> <br />
          <span className="whitespace-nowrap">your <span className="font-bold text-[#454d7f] dark:text-[#aab1f4]">legal work</span></span>
        </motion.h1>

        <motion.p
          className="mt-6 md:mt-8 text-lg lg:text-[1.15rem] text-[#3b5ae6] dark:text-blue-400 max-w-[460px] leading-[1.6] font-medium"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Track matters, coordinate schedules, manage
          clients, centralize documents, and handle
          communication - all in one system.
        </motion.p>
      </div>

      {/* Right side floating elements map */}
      <div className="w-full md:w-[55%] relative h-[600px] md:h-[700px] mt-12 md:mt-0 flex flex-col md:block items-center justify-center gap-5 z-10">

        {/* Billing Card */}
        <FloatingCard
          color="blue"
          label="Billing"
          icon={Receipt}
          rotationClass="md:rotate-[12deg]"
          containerClassName="md:absolute md:top-[22%] md:right-[15%] scale-90 md:scale-100"
          delay={0.3}
        />

        {/* Matters Card */}
        <FloatingCard
          color="orange"
          label="Matters"
          icon={Gavel}
          rotationClass="md:-rotate-[12deg]"
          containerClassName="md:absolute md:top-[45%] md:left-[5%] scale-90 md:scale-100"
          delay={0.4}
        />

        {/* John Doe Portal (Variant) */}
        <FloatingCard
          color="light"
          rotationClass="md:rotate-[-2deg]"
          containerClassName="md:absolute md:top-[55%] md:left-[35%] z-20"
          className="px-5 py-3 min-w-[340px] rounded-[30px]"
          delay={0.5}
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-1 bg-[#e2671b] rounded-full self-stretch" />
            <img
              src="https://i.pravatar.cc/150?u=johndoe"
              alt="John Doe"
              className="w-11 h-11 rounded-full border-2 border-[#A7ADEB] object-cover bg-white"
            />
            <div className="flex flex-col ml-1">
              <span className="text-[#3f4165] font-semibold text-[0.95rem] leading-tight">John Doe - Portal</span>
              <span className="text-[#6d719a] text-[0.7rem] leading-tight mt-[3px] max-w-[200px]">
                Hey! Could you please review a document for me? <br />
                <span className="opacity-60 font-medium">MAT-2233 - 2 h ago</span>
              </span>
            </div>
          </div>
        </FloatingCard>

        {/* Tasks Card */}
        <FloatingCard
          color="dark"
          label="Tasks"
          icon={CheckSquare}
          rotationClass="md:rotate-0"
          containerClassName="md:absolute md:bottom-[15%] md:left-[15%] scale-90 md:scale-100"
          delay={0.6}
        />

        {/* Documents Card */}
        <FloatingCard
          color="dark"
          label="Documents"
          icon={FileText}
          rotationClass="md:-rotate-[8deg]"
          containerClassName="md:absolute md:bottom-[8%] md:right-[5%] scale-90 md:scale-100"
          delay={0.7}
        />

      </div>
    </main>
  );
}
