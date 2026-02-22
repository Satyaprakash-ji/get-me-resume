"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, FileText, CheckCircle, Sparkles, AlertCircle, ChevronRight, X } from "lucide-react";

export default function Home() {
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
    <div className="min-h-screen bg-[#0a0a0b] text-white selection:bg-indigo-500/30 font-sans overflow-x-hidden pt-12">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-900/20 blur-[120px]" />
      </div>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12 flex flex-col items-center">
        
        {/* Header section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-950/50 border border-indigo-800/50 text-indigo-300 text-sm font-medium mb-6">
            <Sparkles size={16} />
            <span>AI-Powered Resume Reviews</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-100 via-white to-gray-400">
            Elevate Your Career Trajectory
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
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
              <div 
                className={`relative group rounded-3xl border-2 border-dashed p-10 md:p-16 text-center transition-all duration-300 backdrop-blur-sm
                  ${isHovering 
                    ? "border-indigo-500 bg-indigo-950/20 shadow-[0_0_40px_rgba(99,102,241,0.1)]" 
                    : file 
                      ? "border-indigo-500/50 bg-indigo-950/10" 
                      : "border-gray-800 bg-gray-900/30 hover:border-gray-700 hover:bg-gray-900/50"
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
                      <div className="w-20 h-20 rounded-2xl bg-gray-800/50 flex items-center justify-center mb-6 group-hover:bg-indigo-900/40 group-hover:text-indigo-400 transition-colors shadow-inner">
                        <UploadCloud size={36} className="text-gray-400 group-hover:text-indigo-400 transition-colors" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2 text-gray-200">Drop your resume here</h3>
                      <p className="text-gray-500 mb-6 font-medium">Support for PDF, DOCX (Max 5MB)</p>
                      <button className="px-6 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white font-medium transition-colors border border-gray-800 hover:border-gray-700">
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
                      <div className="w-20 h-20 rounded-2xl bg-indigo-900/30 flex items-center justify-center mb-6 border border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.15)] relative overflow-hidden">
                        <FileText size={36} className="text-indigo-400 relative z-10" />
                        {analyzing && (
                          <motion.div 
                            className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/20 to-transparent h-[200%]"
                            animate={{ y: ["-100%", "100%"] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                          />
                        )}
                      </div>
                      <h3 className="text-xl font-semibold mb-2 text-white flex items-center gap-2">
                        {file.name}
                        {!analyzing && (
                          <button onClick={(e) => { e.stopPropagation(); setFile(null); }} className="p-1 hover:bg-red-500/20 text-red-400 rounded-full transition-colors ml-1">
                            <X size={16} />
                          </button>
                        )}
                      </h3>
                      <p className="text-gray-400 mb-8 font-medium">
                        {(file.size / 1024 / 1024).toFixed(2)} MB • Ready for analysis
                      </p>

                      {analyzing ? (
                        <div className="w-full max-w-sm">
                          <div className="flex justify-between text-sm mb-2 font-medium text-indigo-300">
                            <span>Analyzing document...</span>
                            <span>{progress}%</span>
                          </div>
                          <div className="h-2 bg-gray-800 rounded-full overflow-hidden w-full relative">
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
                          className="px-8 py-4 rounded-xl relative group overflow-hidden bg-white text-black font-semibold shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)] transition-all"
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
              </div>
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
                <div className="md:col-span-1 bg-gray-900/40 border border-gray-800 rounded-3xl p-8 backdrop-blur-sm flex flex-col items-center justify-center text-center relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 opacity-80"></div>
                  <h3 className="text-gray-400 font-medium mb-6">Resume Score</h3>
                  <div className="relative w-40 h-40 flex items-center justify-center mb-6">
                    <svg className="w-full h-full transform -rotate-90 absolute">
                      <circle cx="80" cy="80" r="70" fill="none" stroke="#1f2937" strokeWidth="12" />
                      <motion.circle 
                        cx="80" cy="80" r="70" 
                        fill="none" 
                        stroke="#6366f1" 
                        strokeWidth="12"
                        strokeLinecap="round"
                        strokeDasharray="439.8"
                        initial={{ strokeDashoffset: 439.8 }}
                        animate={{ strokeDashoffset: 439.8 - (439.8 * result.score) / 100 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      />
                    </svg>
                    <div className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-400">
                      {result.score}
                    </div>
                  </div>
                  <p className="text-lg font-medium text-white mb-2">Needs Polish</p>
                  <p className="text-sm text-gray-500">You're on the right track, but some improvements expected.</p>
                </div>

                {/* Feedback Cards */}
                <div className="md:col-span-2 flex flex-col gap-6">
                  
                  {/* Strengths */}
                  <div className="bg-gray-900/40 border border-gray-800 rounded-3xl p-8 backdrop-blur-sm">
                    <h3 className="text-white font-semibold text-lg flex items-center gap-2 mb-6">
                      <div className="p-1.5 bg-green-500/20 text-green-400 rounded-md">
                        <CheckCircle size={18} />
                      </div>
                      What you did well
                    </h3>
                    <ul className="space-y-4">
                      {result.strengths.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle size={20} className="text-green-500 shrink-0 mt-0.5" />
                          <span className="text-gray-300 leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Improvements */}
                  <div className="bg-gray-900/40 border border-gray-800 rounded-3xl p-8 backdrop-blur-sm">
                    <h3 className="text-white font-semibold text-lg flex items-center gap-2 mb-6">
                      <div className="p-1.5 bg-yellow-500/20 text-yellow-400 rounded-md">
                        <AlertCircle size={18} />
                      </div>
                      Areas for Improvement
                    </h3>
                    <ul className="space-y-4">
                      {result.improvements.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <ChevronRight size={20} className="text-yellow-500 shrink-0 mt-0.5" />
                          <span className="text-gray-300 leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </div>

              <div className="mt-10 text-center">
                <button 
                  onClick={resetForm}
                  className="px-6 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-white font-medium transition-colors inline-flex items-center gap-2"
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
