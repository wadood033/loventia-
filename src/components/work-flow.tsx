"use client";

import { useLayoutEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

// ✅ Define type for steps
interface Step {
  title: string;
  description: string;
}

export default function WorkflowSection() {
  const steps: Step[] = [
    {
      title: "Start an Interview",
      description:
        "Begin your mock interview session instantly with AI-powered prompts tailored to your goals. Simply choose a role and start without delay. Whether you're preparing for a coding round or HR screening, get into the mindset right away.",
    },
    {
      title: "Select Interview Type",
      description:
        "Pick between technical, behavioral, or custom formats across domains like Web Development, Cybersecurity, and more. You can fine-tune your preferences for difficulty level, duration, and even company-specific patterns.",
    },
    {
      title: "Conduct Interview",
      description:
        "Engage with dynamic questions via voice or text. Control the pace and number of questions for each session. You can pause, skip, or revisit questions, giving you complete control while still mimicking real interview pressure.",
    },
    {
      title: "Get Detailed Report",
      description:
        "Instant AI feedback on your confidence, clarity, technical depth, and personalized improvement tips. Dive into breakdowns by category and receive recommended resources tailored to your weak spots.",
    },
  ];

  return (
    <section className="relative py-32 px-4 sm:px-6 bg-[#0e0e26] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#0e0e26] via-[#1f1f3a] to-[#2c2c54]">
        <div className="absolute -top-20 left-1/4 w-[300px] h-[300px] bg-[#6c5ce7] opacity-30 blur-[120px]" />
        <div className="absolute top-1/2 right-1/3 w-[250px] h-[250px] bg-[#00b894] opacity-20 blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#a29bfe] opacity-20 blur-[160px]" />
      </div>

      <div className="text-center mb-24 relative z-10">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
          Workflow of Loventia AI
        </h2>
      </div>

      <div className="max-w-5xl mx-auto space-y-36 relative z-10">
        {steps.map((step, index) => (
          <StepCard key={index} step={step} index={index} />
        ))}
      </div>

      {/* Global shimmer animation */}
      <style jsx global>{`
        @keyframes greenShimmer {
          0% {
            background-position: -200% 0%;
          }
          100% {
            background-position: 200% 0%;
          }
        }

        .number-stroke {
          -webkit-text-stroke: 2px #888;
          -webkit-text-fill-color: transparent;
          transition: all 0.5s ease;
        }

        .group:hover .number-fill {
          background-image: linear-gradient(90deg, #4ade80, #4ade80);
          background-size: 300% 100%;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: greenShimmer 2.5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

// ✅ Fixed props typing
function StepCard({ step, index }: { step: Step; index: number }) {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  useLayoutEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.8,
            ease: [0.25, 1, 0.5, 1],
            delay: index * 0.15,
          },
        },
        hidden: { opacity: 0, y: 80 },
      }}
      className={`group relative flex flex-col md:flex-row items-center gap-10 ${
        index % 2 !== 0 ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Big Number */}
      <div className="flex-shrink-0 hidden md:flex items-center justify-center">
        <div
          className={`text-[160px] font-extrabold leading-none number-stroke number-fill`}
        >
          {index + 1}
        </div>
      </div>

      {/* Step Card */}
      <div className="relative z-10 max-w-md w-full">
        <div className="relative w-full bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md px-8 py-12 transition-all duration-300 group-hover:shadow-[0_0_40px_#4ade80aa] group-hover:border-[#4ade80]/50">
          {/* Green overlay */}
          <div className="absolute inset-0 bg-[#4ade80] opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500 -z-10" />

          <h3 className="text-2xl font-semibold text-white mb-4">
            {step.title}
          </h3>
          <p className="text-gray-300 leading-relaxed text-base whitespace-pre-line">
            {step.description}
          </p>

          <span className="absolute top-6 right-6 text-sm font-semibold text-[#4ade80] bg-[#4ade80]/10 px-3 py-1 rounded-full">
            Step {index + 1}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
