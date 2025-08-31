"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";

export default function AuthPage() {
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const router = useRouter();

  const handleManualAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const email = (form.get("email") as string).trim();
    const password = (form.get("password") as string).trim();

    try {
      if (isSignup) {
        const fullname = (form.get("fullname") as string).trim();
        const username = (form.get("username") as string).trim();
        const confirmPassword = (form.get("confirmPassword") as string).trim();

        if (password !== confirmPassword) {
          throw new Error("Passwords don't match");
        }

        const response = await fetch("/api/users/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fullname, username, email, password }),
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Signup failed");

        setSuccessMessage("Signup successful! You can now log in.");
        setIsSignup(false);
      } else {
        const res = await signIn("credentials", {
          redirect: false,
          email,
          password,
        });

        if (res?.error) {
          throw new Error(res.error);
        }

        router.push("/");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen w-full flex flex-col lg:flex-row overflow-hidden relative">
      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 z-50 bg-white/80 backdrop-blur-md flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-[#0e0e26] border-dashed rounded-full animate-spin" />
        </div>
      )}

      {/* Left Side (Logo) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gradient-to-br from-[#0e0e26] via-[#1f1f3a] to-[#2c2c54] p-8">
        <h1 className="text-5xl md:text-7xl font-extrabold shimmer-text text-center">
          Loventia AI
        </h1>
      </div>

      {/* Right Side (Form) */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-10 md:px-20 py-16 bg-white text-neutral-900">
        <div className="max-w-md w-full mx-auto">
          <h2 className="text-2xl font-semibold mb-6 text-center">
            {isSignup ? "Create an account" : "Sign in to your account"}
          </h2>

          {error && <div className="mb-4 text-red-600 bg-red-100 px-4 py-2 rounded">{error}</div>}
          {successMessage && (
            <div className="mb-4 text-green-700 bg-green-100 px-4 py-2 rounded">{successMessage}</div>
          )}

          <form className="space-y-4" onSubmit={handleManualAuth}>
            {isSignup && (
              <>
                <input
                  name="fullname"
                  placeholder="Full Name"
                  required
                  className="w-full px-4 py-3 border rounded-md"
                />
                <input
                  name="username"
                  placeholder="Username"
                  required
                  className="w-full px-4 py-3 border rounded-md"
                />
              </>
            )}

            <input
              name="email"
              type="email"
              placeholder="Email"
              required
              className="w-full px-4 py-3 border rounded-md"
            />
            <input
              name="password"
              type="password"
              placeholder="Password"
              required
              className="w-full px-4 py-3 border rounded-md"
            />
            {isSignup && (
              <input
                name="confirmPassword"
                type="password"
                placeholder="Confirm Password"
                required
                className="w-full px-4 py-3 border rounded-md"
              />
            )}

            <button
              type="submit"
              className="w-full py-3 bg-[#0e0e26] text-white rounded-md hover:bg-[#1f1f3a] transition"
              disabled={loading}
            >
              {isSignup ? "Sign Up" : "Log In"}
            </button>
          </form>

          {!isSignup && (
            <>
              <div className="my-6 flex items-center gap-4">
                <div className="flex-grow h-px bg-neutral-300" />
                <span className="text-sm text-neutral-400">or</span>
                <div className="flex-grow h-px bg-neutral-300" />
              </div>

              <div className="flex flex-col gap-3">
                <button
                  onClick={() => signIn("google", { callbackUrl: "/" })}
                  className="flex items-center justify-center gap-3 px-4 py-3 border rounded-md hover:bg-neutral-100"
                >
                  <FcGoogle className="text-xl" />
                  Continue with Google
                </button>
                <button
                  onClick={() => signIn("github", { callbackUrl: "/" })}
                  className="flex items-center justify-center gap-3 px-4 py-3 border rounded-md hover:bg-neutral-100"
                >
                  <FaGithub className="text-lg" />
                  Continue with GitHub
                </button>
              </div>
            </>
          )}

          <p className="mt-6 text-sm text-neutral-500 text-center">
            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              onClick={() => {
                setError("");
                setSuccessMessage("");
                setIsSignup(!isSignup);
              }}
              className="text-[#0e0e26] font-medium hover:underline"
              disabled={loading}
            >
              {isSignup ? "Log in" : "Sign up"}
            </button>
          </p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes shineLoop {
          0% {
            background-position: -400% 0%;
          }
          100% {
            background-position: 400% 0%;
          }
        }

        .shimmer-text {
          background-image: linear-gradient(90deg, #ffffff, #8ec5fc, #e0c3fc, #ffffff);
          background-size: 600% 100%;
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          animation: shineLoop 12s linear infinite;
        }
      `}</style>
    </section>
  );
}
