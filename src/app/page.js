
"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-indigo-500/30 font-sans overflow-x-hidden pt-12 transition-colors duration-500">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 dark:bg-indigo-900/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 dark:bg-blue-900/20 blur-[120px]" />
      </div>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-800/50 text-indigo-600 dark:text-indigo-300 text-sm font-medium mb-6">
            <span>Get Me Resume</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-300 via-gray-100 to-white dark:from-gray-100 dark:via-white dark:to-gray-400">
            Welcome to Your AI Resume Review
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Instantly analyze your resume, get actionable feedback, and boost your chances for your dream job!
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <Link href="/resume-create">
              <button className="px-8 py-4 rounded-2xl bg-indigo-600 text-white font-bold text-lg shadow-lg hover:bg-indigo-700 transition-all flex items-center gap-2">
                Create Your Resume
                <ChevronRight size={20} />
              </button>
            </Link>
            <Link href="/resume-score">
              <button className="px-8 py-4 rounded-2xl bg-card border border-border text-foreground font-bold text-lg shadow-sm hover:bg-muted transition-all">
                Get Your Resume Score
              </button>
            </Link>
          </div>
          <Link href="/about-us">
            <button className="px-6 py-3 rounded-xl bg-card hover:bg-muted text-foreground font-semibold shadow-md transition-all border border-border">
              About Us
            </button>
          </Link>
          <Link href="/contact-us">
            <button className="px-6 py-3 rounded-xl bg-card hover:bg-muted text-foreground font-semibold shadow-md transition-all border border-border">
              Contact Us
            </button>
          </Link>
        </motion.div>
        <div id="about" className="mt-24 max-w-2xl mx-auto bg-card border border-border rounded-2xl p-8 backdrop-blur-md shadow-xl">
          <h2 className="text-3xl font-bold mb-4">Why Get Me Resume?</h2>
          <ul className="list-disc pl-6 text-lg text-muted-foreground">
            <li>Instant AI resume scoring</li>
            <li>Personalized feedback and improvement tips</li>
            <li>Easy, secure file upload</li>
            <li>Modern, interactive user experience</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
