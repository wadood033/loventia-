"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQPage() {
  const faqs = [
    {
      question: "What is Loventia AI?",
      answer:
        "Loventia AI is an AI-powered mock interview simulator that helps you prepare for real job interviews across domains like software engineering, cybersecurity, and more.",
    },
    {
      question: "Can I choose the difficulty level?",
      answer:
        "Yes, you can select your desired difficulty level along with duration, type (technical, behavioral, or custom), and even company-specific interview styles.",
    },
    {
      question: "Do I need to create an account?",
      answer:
        "You can try basic mock interviews without an account, but for saving progress, getting personalized reports, and tracking improvements, registration is required.",
    },
    {
      question: "How does the AI generate questions?",
      answer:
        "Our AI dynamically generates questions based on your selected role, domain, and preferences using up-to-date industry patterns and behavioral models.",
    },
    {
      question: "Can I practice using voice instead of typing?",
      answer:
        "Yes! Loventia AI supports both text and voice input to simulate real-time interview scenarios more effectively.",
    },
    {
      question: "Can I get feedback after my mock interviews?",
      answer:
        "Yes. After each session, you receive AI-generated feedback highlighting your strengths, areas to improve, and a detailed performance summary.",
    },
  ];

  return (
    <section className="min-h-screen py-24 px-4 sm:px-6 bg-[#0e0e26] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#0e0e26] via-[#1f1f3a] to-[#2c2c54]">
        <div className="absolute -top-20 left-1/4 w-[300px] h-[300px] bg-[#6c5ce7] opacity-30 blur-[120px]" />
        <div className="absolute top-1/2 right-1/3 w-[250px] h-[250px] bg-[#00b894] opacity-20 blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#a29bfe] opacity-20 blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Frequently Asked Questions
        </h1>
        <p className="text-gray-400 mt-4 text-base sm:text-lg">
          Get quick answers to common questions about Loventia AI.
        </p>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="space-y-6">
          {faqs.map((faq, idx) => (
            <AccordionItem
              key={idx}
              value={`item-${idx}`}
              className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-md transition-all duration-700 ease-in-out"
            >
              <AccordionTrigger className="text-left text-white px-6 py-4 text-lg sm:text-xl font-medium hover:text-green-300 transition-all duration-300 ease-in-out">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent
                className="px-6 pb-5 text-gray-300 text-base leading-relaxed overflow-hidden motion-safe:transition-all motion-safe:duration-[1500ms] motion-safe:ease-in-out"
              >
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
