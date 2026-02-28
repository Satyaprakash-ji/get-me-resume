"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, FileText, CheckCircle, Sparkles, AlertCircle, ChevronRight, X } from "lucide-react";

export default function ResumeScore() {
  // ...existing code from Home component...
  // (All logic and JSX from previous Home component)

  // Copied from original Home component
  const [file, setFile] = useState(null);
  const [isHovering, setIsHovering] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsHovering(true);
  };

  const handleDragLeave = () => {
    setIsHovering(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsHovering(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const startAnalysis = () => {
    if (!file) return;
    setAnalyzing(true);
    setProgress(0);

    // Simulate AI analysis progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setAnalyzing(false);
            setResult({
              score: 78,
              strengths: [
                "Strong action verbs used in experience section.",
                "Clear educational background presentation.",
                "Good technical skill keyword matching."
              ],
              improvements: [
                "Add more quantifiable metrics to achievements (e.g., 'increased sales by 20%').",
                "Contact information is slightly hard to locate.",
                "Consider shortening the summary to 3-4 impactful sentences."
              ]
            });
          }, 800);
          return 100;
        }
        return prev + Math.floor(Math.random() * 10) + 5;
      });
    }, 400);
  };

  const resetForm = () => {
    setFile(null);
    setResult(null);
    setProgress(0);
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-indigo-500/30 font-sans overflow-x-hidden pt-12 transition-colors duration-500">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 dark:bg-indigo-900/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 dark:bg-blue-900/20 blur-[120px]" />
      </div>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12 flex flex-col items-center">
        {/* Header section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-800/50 text-indigo-600 dark:text-indigo-300 text-sm font-medium mb-6">
            <Sparkles size={16} />
            <span>AI-Powered Resume Reviews</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-300 via-gray-100 to-white dark:from-gray-100 dark:via-white dark:to-gray-400">
            Elevate Your Career Trajectory
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Upload your resume and let our advanced AI analyze its impact. Receive actionable feedback, identify missing keywords, and land your dream job faster.
          </p>
        </motion.div>

        {/* Main Content Area */}
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="upload-section"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-2xl"
            >
              {/* Upload Box */}
              <motion.div
                whileHover={{ scale: 1.01, y: -4 }}
                whileTap={{ scale: 0.99 }}
                className={`relative group rounded-3xl border-2 border-dashed p-10 md:p-16 text-center transition-all duration-100 backdrop-blur-sm cursor-pointer
                  ${isHovering
                    ? "border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/20 shadow-[0_0_40px_rgba(99,102,241,0.2)]"
                    : file
                      ? "border-indigo-500/50 bg-indigo-50/20 dark:bg-indigo-950/10 shadow-lg"
                      : "border-border bg-card/30 hover:border-indigo-400 dark:hover:border-indigo-500/50 hover:bg-card/60 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] dark:hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
                  }
                `}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => !file && !analyzing && fileInputRef.current.click()}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                  accept=".pdf,.doc,.docx"
                />

                <AnimatePresence mode="wait">
                  {!file ? (
                    <motion.div
                      key="empty-state"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center cursor-pointer"
                    >
                      <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center mb-6 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/40 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors shadow-inner">
                        <UploadCloud size={36} className="text-muted-foreground group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2 text-foreground">Drop your resume here</h3>
                      <p className="text-muted-foreground mb-6 font-medium">Support for PDF, DOCX (Max 5MB)</p>
                      <button className="px-6 py-2.5 rounded-full bg-background hover:bg-muted text-foreground font-medium transition-colors border border-border">
                        Browse Files
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="file-state"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center"
                    >
                      <div className="w-20 h-20 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mb-6 border border-indigo-200 dark:border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.15)] relative overflow-hidden">
                        <FileText size={36} className="text-indigo-600 dark:text-indigo-400 relative z-10" />
                        {analyzing && (
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/20 to-transparent h-[200%]"
                            animate={{ y: ["-100%", "100%"] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                          />
                        )}
                      </div>
                      <h3 className="text-xl font-semibold mb-2 text-foreground flex items-center gap-2">
                        {file.name}
                        {!analyzing && (
                          <button onClick={(e) => { e.stopPropagation(); setFile(null); }} className="p-1 hover:bg-red-500/20 text-red-500 dark:text-red-400 rounded-full transition-colors ml-1">
                            <X size={16} />
                          </button>
                        )}
                      </h3>
                      <p className="text-muted-foreground mb-8 font-medium">
                        {(file.size / 1024 / 1024).toFixed(2)} MB • Ready for analysis
                      </p>

                      {analyzing ? (
                        <div className="w-full max-w-sm">
                          <div className="flex justify-between text-sm mb-2 font-medium text-indigo-600 dark:text-indigo-300">
                            <span>Analyzing document...</span>
                            <span>{progress}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden w-full relative">
                            <motion.div
                              className="absolute top-0 left-0 h-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]"
                              initial={{ width: 0 }}
                              animate={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={(e) => { e.stopPropagation(); startAnalysis(); }}
                          className="px-8 py-4 rounded-xl relative group overflow-hidden bg-black dark:bg-white text-white dark:text-black font-semibold shadow-lg transition-all"
                        >
                          <span className="relative z-10 flex items-center gap-2">
                            <Sparkles size={18} />
                            Analyze Resume Now
                          </span>
                        </button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="results-section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-4xl"
            >
              <div className="grid md:grid-cols-3 gap-6">
                {/* Score Card */}
                <div className="md:col-span-1 bg-card border border-border rounded-3xl p-8 backdrop-blur-sm flex flex-col items-center justify-center text-center relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 opacity-80"></div>
                  <h3 className="text-muted-foreground font-medium mb-6">Resume Score</h3>
                  <div className="relative w-40 h-40 flex items-center justify-center mb-6">
                    <svg className="w-full h-full transform -rotate-90 absolute">
                      <circle cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeWidth="12" className="text-muted" />
                      <motion.circle
                        cx="80" cy="80" r="70"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="12"
                        strokeLinecap="round"
                        strokeDasharray="439.8"
                        className="text-indigo-500"
                        initial={{ strokeDashoffset: 439.8 }}
                        animate={{ strokeDashoffset: 439.8 - (439.8 * result.score) / 100 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      />
                    </svg>
                    <div className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-indigo-600 to-blue-600 dark:from-white dark:to-gray-400">
                      {result.score}
                    </div>
                  </div>
                  <p className="text-lg font-medium text-foreground mb-2">Needs Polish</p>
                  <p className="text-sm text-muted-foreground">You're on the right track, but some improvements expected.</p>
                </div>

                {/* Feedback Cards */}
                <div className="md:col-span-2 flex flex-col gap-6">
                  {/* Strengths */}
                  <div className="bg-card border border-border rounded-3xl p-8 backdrop-blur-sm">
                    <h3 className="text-foreground font-semibold text-lg flex items-center gap-2 mb-6">
                      <div className="p-1.5 bg-green-500/20 text-green-600 dark:text-green-400 rounded-md">
                        <CheckCircle size={18} />
                      </div>
                      What you did well
                    </h3>
                    <ul className="space-y-4">
                      {result.strengths.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle size={20} className="text-green-600 dark:text-green-500 shrink-0 mt-0.5" />
                          <span className="text-muted-foreground leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Improvements */}
                  <div className="bg-card border border-border rounded-3xl p-8 backdrop-blur-sm">
                    <h3 className="text-foreground font-semibold text-lg flex items-center gap-2 mb-6">
                      <div className="p-1.5 bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 rounded-md">
                        <AlertCircle size={18} />
                      </div>
                      Areas for Improvement
                    </h3>
                    <ul className="space-y-4">
                      {result.improvements.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <ChevronRight size={20} className="text-yellow-600 dark:text-yellow-500 shrink-0 mt-0.5" />
                          <span className="text-muted-foreground leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-10 text-center">
                <button
                  onClick={resetForm}
                  className="px-6 py-3 rounded-xl bg-card hover:bg-muted text-foreground font-medium transition-colors border border-border inline-flex items-center gap-2"
                >
                  Upload Another Resume
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
