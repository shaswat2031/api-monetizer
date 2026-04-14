"use client";

import { useState } from "react";
import { Terminal, Upload, FileJson, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function ApiInput({ onAnalyze }) {
  const [input, setInput] = useState("");
  const [type, setType] = useState("spec"); // spec, code, endpoints

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onAnalyze({ input, type });
  };

  return (
    <div className="glass rounded-2xl p-8 border border-slate-800 shadow-2xl">
      <div className="flex gap-4 mb-6 overflow-x-auto pb-2">
        <button
          onClick={() => setType("spec")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
            type === "spec" 
              ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" 
              : "text-slate-500 hover:text-slate-300 border border-transparent"
          }`}
        >
          <FileJson className="w-4 h-4" />
          OpenAPI / Swagger
        </button>
        <button
          onClick={() => setType("code")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
            type === "code" 
              ? "bg-purple-500/20 text-purple-400 border border-purple-500/30" 
              : "text-slate-500 hover:text-slate-300 border border-transparent"
          }`}
        >
          <Terminal className="w-4 h-4" />
          Raw Code Snippet
        </button>
        <button
          onClick={() => setType("endpoints")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
            type === "endpoints" 
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" 
              : "text-slate-500 hover:text-slate-300 border border-transparent"
          }`}
        >
          <Upload className="w-4 h-4" />
          Endpoint List
        </button>
      </div>

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={
          type === "spec" 
            ? "Paste your JSON/YAML OpenAPI spec here..." 
            : type === "code" 
            ? "Paste your Express/FastAPI/Next.js route code here..." 
            : "List your endpoints (e.g. GET /users, POST /v1/chat)..."
        }
        className="w-full h-64 bg-slate-900/50 border border-slate-800 rounded-xl p-6 text-slate-300 font-mono text-sm focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all outline-none resize-none mb-6"
      />

      <div className="flex justify-between items-center">
        <p className="text-sm text-slate-500">
          Our Agent will automatically detect your business model based on the complexity.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSubmit}
          className="flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-900/40"
        >
          Analyze & Monetize
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
}
