"use client";

import { Button } from "@/components/ui/button";

const plans = [
  {
    title: "Basic",
    price: "Free",
    description: "Ideal for students and beginners.",
    features: ["Limited Interviews", "Basic AI Feedback", "Community Access"],
    highlight: false,
  },
  {
    title: "Pro",
    price: "$19/mo",
    description: "Perfect for serious job-seekers.",
    features: [
      "Unlimited Interviews",
      "Advanced AI Insights",
      "Interview Recording",
      "Detailed Analytics",
    ],
    highlight: true,
  },
  {
    title: "Premium",
    price: "$39/mo",
    description: "For professionals & mock interview addicts.",
    features: [
      "Everything in Pro",
      "Live AI Coach",
      "Downloadable Reports",
      "Priority Support",
      "Custom Interview Plans",
    ],
    highlight: false,
  },
];

export default function PlansPage() {
  return (
    <section className="relative min-h-screen bg-[#0e0e26] text-white px-4 sm:px-6 py-20 flex flex-col items-center justify-center overflow-hidden">
      {/* ✨ Background Lights */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#0e0e26] via-[#1a1a35] to-[#24244b]">
        <div className="absolute -top-20 left-1/4 w-[300px] h-[300px] bg-[#6c5ce7] opacity-30 blur-[120px] animate-float-slow" />
        <div className="absolute top-1/3 right-1/3 w-[250px] h-[250px] bg-[#00b894] opacity-20 blur-[100px] animate-float-medium" />
        <div className="absolute bottom-10 left-1/3 w-[400px] h-[400px] bg-[#a29bfe] opacity-20 blur-[160px] animate-float-slow" />
        <div className="absolute top-1/4 left-1/2 w-[200px] h-[200px] bg-[#fd79a8] opacity-15 blur-[80px] animate-float-fast" />
      </div>

      <div className="relative z-10 w-full max-w-6xl text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Choose Your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8ec5fc] to-[#e0c3fc]">
            Plan
          </span>
        </h1>
        <p className="mt-4 text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
          Start for free and upgrade anytime as your journey evolves.
        </p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative group overflow-hidden ${
                plan.highlight ? "lg:-translate-y-5" : ""
              }`}
            >
              {/* Card Glow */}
              {plan.highlight && (
                <div className="absolute inset-0 bg-gradient-to-br from-[#8ec5fc] to-[#e0c3fc] rounded-2xl blur-xl opacity-20 -z-10 pointer-events-none" />
              )}

              <div
                className={`h-full bg-gradient-to-b from-white/5 to-white/[0.02] border ${
                  plan.highlight
                    ? "border-[#8ec5fc]/50 shadow-lg shadow-[#8ec5fc]/20"
                    : "border-white/10"
                } rounded-2xl p-8 backdrop-blur-md flex flex-col transition-all duration-500 hover:shadow-xl ${
                  plan.highlight
                    ? "hover:shadow-[#8ec5fc]/30"
                    : "hover:shadow-white/10"
                }`}
              >
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-2xl font-semibold">{plan.title}</h3>
                    {plan.highlight && (
                      <span className="text-xs font-bold bg-gradient-to-r from-[#8ec5fc] to-[#e0c3fc] text-transparent bg-clip-text px-3 py-1 rounded-full border border-[#8ec5fc]/30">
                        POPULAR
                      </span>
                    )}
                  </div>

                  <p className="text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#8ec5fc] to-[#e0c3fc]">
                    {plan.price}
                  </p>

                  <p className="text-gray-300 mb-8">{plan.description}</p>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <svg
                          className="w-5 h-5 text-[#8ec5fc] mr-2 mt-0.5 flex-shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="text-gray-200">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  className={`w-full rounded-full py-6 text-md font-semibold transition-all duration-300 ${
                    plan.highlight
                      ? "bg-gradient-to-r from-[#8ec5fc] to-[#e0c3fc] text-[#0e0e26] hover:shadow-[0_0_20px_-5px_#8ec5fc] hover:brightness-110"
                      : "bg-white/10 text-white hover:bg-white/20 hover:shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)]"
                  }`}
                >
                  Get Started
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
