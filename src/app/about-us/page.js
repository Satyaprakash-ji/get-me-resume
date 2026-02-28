"use client";
import { motion } from "framer-motion";

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-indigo-500/30 font-sans overflow-x-hidden pt-12 transition-colors duration-500">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 dark:bg-indigo-900/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 dark:bg-blue-900/20 blur-[120px]" />
      </div>
      <main className="relative z-10 max-w-3xl mx-auto px-6 py-16 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-blue-400 to-purple-400 dark:from-indigo-200 dark:via-blue-200 dark:to-purple-200">
            About Us
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Get Me Resume is dedicated to empowering job seekers with AI-driven resume reviews and creation tools. Our mission is to help you stand out in the job market with personalized, actionable feedback and modern resume-building experiences.
          </p>
        </motion.div>
        <section className="bg-card border border-border rounded-2xl p-8 shadow-xl w-full">
          <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
          <p className="mb-6 text-muted-foreground">
            We believe every candidate deserves a fair chance. By leveraging advanced AI, we provide instant, unbiased resume analysis and easy-to-use creation tools for everyone.
          </p>
          <h2 className="text-2xl font-bold mb-4">What We Offer</h2>
          <ul className="list-disc pl-6 text-lg text-muted-foreground mb-4">
            <li>AI-powered resume scoring and feedback</li>
            <li>Modern, customizable resume creation</li>
            <li>Secure, private document handling</li>
            <li>Continuous updates and new features</li>
          </ul>
          <p className="text-muted-foreground">Join us on your journey to career success!</p>
        </section>
      </main>
    </div>
  );
}
