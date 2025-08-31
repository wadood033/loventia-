"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FeatureSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const animateFromBottom = (el: HTMLElement, delay: number) => {
      gsap.fromTo(
        el,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            toggleActions: "play none none reset", // animates again on re-entry
          },
          delay,
        }
      );
    };

    if (titleRef.current) animateFromBottom(titleRef.current, 0);
    if (card1Ref.current) animateFromBottom(card1Ref.current, 0.1);
    if (card2Ref.current) animateFromBottom(card2Ref.current, 0.2);
  }, []);

  return (
    <section className="relative w-full min-h-screen bg-[#0e0e26] text-white overflow-hidden px-6 sm:px-10 lg:px-20 py-24 flex flex-col justify-center">
      {/* 🌌 Animated Background Lights (Matches Hero) */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#0e0e26] via-[#1f1f3a] to-[#2c2c54]">
        <div className="absolute -top-20 left-1/4 w-[300px] h-[300px] bg-[#6c5ce7] opacity-30 blur-[120px] animate-float-slow" />
        <div className="absolute top-1/2 right-1/3 w-[250px] h-[250px] bg-[#00b894] opacity-20 blur-[100px] animate-float-medium" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#a29bfe] opacity-20 blur-[160px] animate-float-slow" />
      </div>

      {/* 🔥 Title */}
      <div
        ref={titleRef}
        className="relative z-10 text-center max-w-4xl mx-auto mb-16"
      >
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
          Understand the Problem, Meet the Solution
        </h1>
        <p className="mt-4 text-gray-300 text-lg sm:text-xl">
          Explore the challenges in hiring and how Loventia AI solves them.
        </p>
      </div>

      {/* 🚀 Cards */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Card 1 */}
        <div
          ref={card1Ref}
          className="bg-gradient-to-b from-white/5 to-white/0 border border-white/10 rounded-2xl p-8 backdrop-blur-md shadow-md"
        >
          <h3 className="text-2xl font-semibold mb-4">
            Common Hiring Challenges
          </h3>
          <ul className="space-y-4 text-gray-300 text-base sm:text-lg">
            <li>🔍 Difficulty assessing soft skills</li>
            <li>⏳ Manual scheduling delays</li>
            <li>🧠 Interviewer bias</li>
            <li>📊 No structured feedback</li>
            <li>📉 Poor candidate experience</li>
          </ul>
        </div>

        {/* Card 2 */}
        <div
          ref={card2Ref}
          className="bg-gradient-to-b from-white/5 to-white/0 border border-white/10 rounded-2xl p-8 backdrop-blur-md shadow-md"
        >
          <h3 className="text-2xl font-semibold mb-4">How Loventia AI Helps</h3>
          <ul className="space-y-4 text-gray-300 text-base sm:text-lg">
            <li>🤖 AI interviews with feedback</li>
            <li>⏱ Automated scheduling</li>
            <li>🎯 Unbiased evaluations</li>
            <li>📈 Performance tracking</li>
            <li>💡 Great candidate experience</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
