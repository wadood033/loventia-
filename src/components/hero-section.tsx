"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { FaUserCircle } from "react-icons/fa";
import { useState, useRef, useEffect } from "react";
import { TextAnimate } from "@/components/magicui/text-animate";

// ✅ Define a safe user type with optional username
type SafeUser = {
  name?: string | null;
  email?: string | null;
  username?: string | null;
};

export default function HeroSection() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // ✅ Avoid "any" by safely casting to SafeUser
  const safeUser = session?.user as SafeUser | undefined;
  const userName = safeUser?.name || safeUser?.username || safeUser?.email;

  const handleLogout = async () => {
    setShowMenu(false);
    await signOut({
      callbackUrl: "/auth",
      redirect: true,
    });
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#0e0e26] flex items-center justify-center px-6">
      {/* ✨ Blurred Background Lights */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#0e0e26] via-[#1f1f3a] to-[#2c2c54]">
        <div className="absolute -top-20 left-1/4 w-[300px] h-[300px] bg-[#6c5ce7] opacity-30 blur-[120px]" />
        <div className="absolute top-1/2 right-1/3 w-[250px] h-[250px] bg-[#00b894] opacity-20 blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#a29bfe] opacity-20 blur-[160px]" />
      </div>

      {/* ✅ Logo (Top-Left) */}
      <div className="absolute top-8 left-8 z-20 text-[22px] font-semibold tracking-wide uppercase shimmer-text transition-transform duration-300 hover:-translate-y-1 bg-gradient-to-r from-white via-[#8ec5fc] to-white bg-[length:200%_100%] bg-clip-text text-transparent">
        Loventia AI
      </div>

      {/* ✅ Nav Links (Top-Right) */}
      {status !== "loading" && (
        <div
          className="absolute top-8 right-8 z-50 flex items-center gap-4 text-white"
          ref={menuRef}
        >
          {/* FAQ Link */}
          <button
            className="text-sm transition-colors duration-200"
            onClick={() => router.push("/faqs")}
          >
            <TextAnimate
              animation="blurInUp"
              by="character"
              className="text-sm"
            >
              FAQs
            </TextAnimate>
          </button>

          {/* Profile/Login */}
          {userName ? (
            <div className="relative">
              <div
                className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full shadow backdrop-blur-md cursor-pointer"
                onClick={() => setShowMenu((prev) => !prev)}
              >
                <FaUserCircle className="text-xl" />
                <span className="text-sm font-medium">{userName}</span>
              </div>

              {showMenu && (
                <div className="absolute right-0 mt-2 bg-[#1e1e3f] text-sm text-white rounded shadow-lg w-32 p-2 z-50">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 hover:bg-white/10 rounded"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              className="text-sm bg-white/10 px-4 py-2 rounded-full"
              onClick={() => router.push("/auth")}
            >
              <TextAnimate
                animation="blurInUp"
                by="character"
                className="text-sm"
              >
                Login
              </TextAnimate>
            </button>
          )}
        </div>
      )}

      {/* 💬 Hero Content */}
      <div className="relative z-10 max-w-6xl w-full text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white">
          Elevate Your Interview Game
          <br />
          <span className="inline-block mt-2">
            <TextAnimate
              animation="blurInUp"
              by="word"
              className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold"
            >
              With AI Precision
            </TextAnimate>
          </span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
          Loventia is your personal AI interview simulator that feels human,
          responds smart, and prepares you to shine — anytime, anywhere.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            className="px-8 py-3 rounded-full text-lg font-semibold bg-white text-[#0e0e26] hover:bg-gray-100 transition-all duration-300 shadow-md"
            onClick={() => router.push("/auth")}
          >
            Get Started
          </Button>
          <Button
            variant="outline"
            className="px-8 py-3 rounded-full text-lg border-white text-white hover:bg-white/10 transition-all duration-300 shadow-md"
            onClick={() => router.push("/plans")}
          >
            View Plans
          </Button>
        </div>
      </div>

      {/* ✨ Global shimmer styles */}
      <style jsx global>{`
        @keyframes shineGlitter {
          0% {
            background-position: -200% 0%;
          }
          100% {
            background-position: 200% 0%;
          }
        }

        .shimmer-text,
        .shine-logo {
          background-image: linear-gradient(
            90deg,
            #ffffff,
            #8ec5fc,
            #e0c3fc,
            #ffffff
          );
          background-size: 400% 100%;
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          animation: shineGlitter 4s linear infinite;
        }
      `}</style>
    </section>
  );
}
