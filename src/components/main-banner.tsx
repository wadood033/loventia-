"use client";

import { useLayoutEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Bot } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subheadingRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const robotRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(robotRef.current, {
        y: -20,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        duration: 3,
      });

      gsap.to(headingRef.current, {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(subheadingRef.current, {
        yPercent: -5,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#0e0e26] flex items-center justify-center px-6"
    >
      {/* 🔮 Matched Background Gradient and Lights */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#0e0e26] via-[#1f1f3a] to-[#2c2c54]">
        <div className="absolute -top-20 left-1/4 w-[300px] h-[300px] bg-[#6c5ce7] opacity-30 blur-[120px]" />
        <div className="absolute top-1/2 right-1/3 w-[250px] h-[250px] bg-[#00b894] opacity-20 blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#a29bfe] opacity-20 blur-[160px]" />
      </div>

      {/* 💬 Hero Content */}
      <div className="relative z-10 max-w-4xl text-center">
        {/* Floating robot */}
        <div ref={robotRef} className="flex justify-center mb-10 mt-[-30px]">
          <div className="p-4 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
            <Bot className="w-12 h-12 text-[#8ec5fc]" />
          </div>
        </div>

        <h1
          ref={headingRef}
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight"
        >
          Get Interview-Ready with{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8ec5fc] to-[#e0c3fc]">
            AI-Powered
          </span>{" "}
          Practice & Feedback
        </h1>

        <p
          ref={subheadingRef}
          className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
        >
          Practice on real interview questions & get instant feedback
        </p>

        <div ref={ctaRef}>
          <Button className="px-8 py-6 text-lg font-semibold bg-gradient-to-r from-[#8ec5fc] to-[#e0c3fc] text-[#0e0e26] transition-colors duration-300 hover:from-[#a1c4fd] hover:to-[#c2e9fb]">
            <span className="relative z-10 flex items-center gap-2">
              Start an interview
              <svg
                className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
}
