import { motion } from "framer-motion";
import { Zap, ShieldCheck, BarChart3, Rocket } from "lucide-react";

export function Hero() {
  return (
    <div className="text-center mb-16 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6"
      >
        <Rocket className="w-4 h-4" />
        <span>V1.0 Launching Your API Economy</span>
      </motion.div>
      
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
        Turn Your Code Into a <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-rose-400 active-glow">
          Revenue Stream
        </span>
      </h1>
      
      <p className="max-w-2xl mx-auto text-lg text-slate-400 mb-10 leading-relaxed">
        Upload your API specifications and watch as our AI Agent constructs a complete 
        production-ready monetization engine. Pricing, Auth, Landing Pages, and Analytics—all in seconds.
      </p>
      
      <div className="flex flex-wrap items-center justify-center gap-8 text-slate-500">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-blue-500" />
          <span>Secure Auth</span>
        </div>
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-purple-500" />
          <span>Auto-Pricing</span>
        </div>
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-emerald-500" />
          <span>Rich Analytics</span>
        </div>
      </div>
    </div>
  );
}
