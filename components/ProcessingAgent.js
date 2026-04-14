"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Database, 
  Target, 
  CreditCard, 
  Lock, 
  Layout, 
  BarChart, 
  TrendingUp, 
  CheckCircle2,
  Cpu
} from "lucide-react";

const STEPS = [
  { id: 1, label: "Analyzing API Structure", icon: Database, delay: 2000 },
  { id: 2, label: "Generating Product Positioning", icon: Target, delay: 2500 },
  { id: 3, label: "Calculating Dynamic Pricing", icon: CreditCard, delay: 3000 },
  { id: 4, label: "Architecting Access System", icon: Lock, delay: 2000 },
  { id: 5, label: "Designing Landing Page UI", icon: Layout, delay: 2500 },
  { id: 6, label: "Integrating Growth Insights", icon: TrendingUp, delay: 2000 },
  { id: 7, label: "Finalizing Monetization Stack", icon: CheckCircle2, delay: 1500 },
];

export function ProcessingAgent({ apiData, onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (currentStep < STEPS.length) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, STEPS[currentStep].delay);
      return () => clearTimeout(timer);
    } else {
      // Simulation complete
      const timeout = setTimeout(() => {
        onComplete(generateMockResult(apiData));
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [currentStep, apiData, onComplete]);

  return (
    <div className="w-full max-w-2xl">
      <div className="text-center mb-12">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="inline-block p-4 rounded-3xl bg-blue-500/10 border border-blue-500/20 mb-6"
        >
          <Cpu className="w-12 h-12 text-blue-400" />
        </motion.div>
        <h2 className="text-3xl font-bold text-white mb-2">AI Agent Working...</h2>
        <p className="text-slate-400">Transforming your API into a production-ready business.</p>
      </div>

      <div className="space-y-4">
        {STEPS.map((step, idx) => {
          const isActive = idx === currentStep;
          const isCompleted = idx < currentStep;
          const Icon = step.icon;

          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ 
                opacity: idx <= currentStep ? 1 : 0.3,
                x: 0,
                scale: isActive ? 1.02 : 1
              }}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                isActive 
                  ? "bg-blue-500/10 border-blue-500/30 shadow-lg shadow-blue-900/10" 
                  : isCompleted 
                  ? "bg-emerald-500/5 border-emerald-500/20" 
                  : "bg-slate-900/20 border-slate-800"
              }`}
            >
              <div className={`p-2 rounded-lg ${
                isActive ? "bg-blue-500 text-white" : isCompleted ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-500"
              }`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className={`font-medium ${
                isActive ? "text-blue-400" : isCompleted ? "text-emerald-400" : "text-slate-500"
              }`}>
                {step.label}
              </span>
              {isCompleted && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="ml-auto">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                </motion.div>
              )}
              {isActive && (
                <div className="ml-auto flex gap-1">
                  <motion.div animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <motion.div animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <motion.div animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// Helper to generate the structured JSON + human readable result
function generateMockResult(apiData) {
  // In a real app, this would be an AI call.
  return {
    analysis: {
      type: "AI Utility Service",
      endpoints: ["POST /generate", "GET /status", "GET /history"],
      business_value: "Scalable automated text processing API for high-volume content creators."
    },
    positioning: {
      product_name: "Lumina API",
      value_prop: "Sub-millisecond text intelligence for modern dev stacks.",
      target_users: ["SaaS Founders", "Automation Engineers", "Content Platforms"]
    },
    pricing: [
      { tier: "Free", price: "$0", limit: "100 req/mo", features: ["Basic processing", "Community support", "Locus Smart Wallet"] },
      { tier: "Pro", price: "$49/mo", limit: "10,000 req/mo", features: ["High-speed nodes", "Email support", "Advanced logic", "Premium Locus Checkout"] },
      { tier: "Enterprise", price: "Custom", limit: "Unlimited", features: ["SLA guarantee", "Dedicated account manager", "Custom training", "Custom Locus Policies"] }
    ],
    auth: {
      system: "JWT-based Bearer Token",
      security: "SHA-256 encrypted keys",
      rate_limiting: "Sliding window rate-limiting at edge"
    },
    landing_page: {
      hero: "Build Smarter with Lumina API",
      features: [
        { title: "Lightning Fast", desc: "Edge-hosted endpoints for global low latency." },
        { title: "Developer First", desc: "SDKs for React, Python, and Go included." }
      ],
      code_snippet: 'const response = await fetch("https://api.lumina.io/v1/generate", {\n  method: "POST",\n  headers: { "Authorization": `Bearer ${API_KEY}` }\n});'
    },
    analytics: {
      tools: ["Usage heatmaps", "Error rate monitoring", "Cost-per-call tracking"],
      abuse_detection: "ML-based anomaly detection for token leakage"
    },
    growth: [
      { strategy: "API Marketplace Launch", platform: "RapidAPI / Product Hunt" },
      { strategy: "Content Lead Gen", content: "Developer guides for Vercel/Next.js" }
    ]
  };
}
