"use client";

import { useState } from "react";
import { Hero } from "@/components/Hero";
import { ApiInput } from "@/components/ApiInput";
import { ProcessingAgent } from "@/components/ProcessingAgent";
import { MonetizationDashboard } from "@/components/MonetizationDashboard";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [step, setStep] = useState("input"); // input, processing, result
  const [apiData, setApiData] = useState(null);
  const [monetizationResult, setMonetizationResult] = useState(null);

  const handleStartAnalysis = (data) => {
    setApiData(data);
    setStep("processing");
  };

  const handleAnalysisComplete = (result) => {
    setMonetizationResult(result);
    setStep("result");
  };

  const handleReset = () => {
    setStep("input");
    setApiData(null);
    setMonetizationResult(null);
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-slate-950 text-slate-50">
      {/* Background Orbs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -right-4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 py-12 relative z-10">
        <AnimatePresence mode="wait">
          {step === "input" && (
            <motion.div
              key="input-step"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <Hero />
              <div className="mt-12 max-w-4xl mx-auto">
                <ApiInput onAnalyze={handleStartAnalysis} />
              </div>
            </motion.div>
          )}

          {step === "processing" && (
            <motion.div
              key="processing-step"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center min-h-[60vh]"
            >
              <ProcessingAgent 
                apiData={apiData} 
                onComplete={handleAnalysisComplete} 
              />
            </motion.div>
          )}

          {step === "result" && (
            <motion.div
              key="result-step"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <MonetizationDashboard 
                data={monetizationResult} 
                onReset={handleReset} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <footer className="py-8 text-center text-slate-500 text-sm">
        <p>© 2026 AI API Monetization Agent • Built for Premium Developers</p>
      </footer>
    </main>
  );
}
