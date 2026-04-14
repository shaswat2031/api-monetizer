"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  BarChart3, 
  Code, 
  Globe, 
  CreditCard, 
  RefreshCcw, 
  ExternalLink, 
  ChevronRight,
  Shield,
  Zap,
  CheckCircle2,
  Wallet
} from "lucide-react";

export function MonetizationDashboard({ data, onReset }) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white flex items-center gap-3">
            <span className="p-2 rounded-xl bg-blue-600 shadow-lg shadow-blue-900/40">
              <Globe className="w-6 h-6" />
            </span>
            {data.positioning.product_name} Dashboard
          </h2>
          <p className="text-slate-400 mt-1">{data.positioning.value_prop}</p>
        </div>
        <button 
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all text-sm"
        >
          <RefreshCcw className="w-4 h-4" />
          Create New Service
        </button>
      </div>

      <div className="flex gap-2 mb-8 bg-slate-900/50 p-1.5 rounded-xl border border-slate-800 w-fit">
        {["overview", "landing", "pricing", "code", "json"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
              activeTab === tab 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" 
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {activeTab === "overview" && (
          <>
            <div className="lg:col-span-2 space-y-6">
              <div className="glass rounded-2xl p-8 border border-slate-800">
                <h3 className="text-xl font-semibold mb-6">API Product Positioning</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">API Classification</span>
                    <p className="text-lg text-blue-400 font-medium mt-1">{data.analysis.type}</p>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Business Value</span>
                    <p className="text-slate-300 mt-1">{data.analysis.business_value}</p>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-slate-800">
                  <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Target Audience</span>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {data.positioning.target_users.map(u => (
                      <span key={u} className="px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-xs font-medium border border-slate-700">{u}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-8 border border-slate-800">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-emerald-500" />
                  API Access System
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-slate-900/80 rounded-xl border border-slate-800">
                    <div>
                      <p className="text-sm font-medium text-slate-300">Authentication Method</p>
                      <p className="text-xs text-slate-500 mt-0.5">{data.auth.system}</p>
                    </div>
                    <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded text-[10px] font-bold uppercase">Active</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-slate-900/80 rounded-xl border border-slate-800">
                    <div>
                      <p className="text-sm font-medium text-slate-300">Default Rate Limiting</p>
                      <p className="text-xs text-slate-500 mt-0.5">{data.auth.rate_limiting}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-8 text-white shadow-xl shadow-emerald-900/20 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                  <CreditCard className="w-24 h-24" />
                </div>
                <h4 className="text-lg font-bold mb-2">Checkout Logic</h4>
                <p className="text-sm opacity-90 mb-6">Powered by PayWithLocus for seamless USDC transactions on Base.</p>
                <div className="space-y-4 relative z-10">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                    <p className="text-xs font-bold uppercase tracking-wider opacity-60">Smart Wallet Integration</p>
                    <p className="text-sm mt-1">Automatic wallet deployment for every service key.</p>
                  </div>
                </div>
                <button className="w-full mt-6 py-2 bg-white text-emerald-700 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-emerald-50 transition-all">
                  Setup Locus Payments
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>

              <div className="glass rounded-2xl p-6 border border-slate-800">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Locus Wallet</h4>
                  <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded text-[10px] font-bold uppercase">Connected</span>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-slate-800 rounded-lg">
                    <Wallet className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Active Balance</p>
                    <p className="text-lg font-bold text-white">0.00 USDC</p>
                  </div>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-800">
                  <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Base Wallet Address</p>
                  <p className="text-[10px] font-mono text-slate-300 break-all">0x8e354bb87ba5f89be48a1e4c325d8adf28da5b92</p>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 border border-slate-800">
                <h4 className="text-sm font-bold text-slate-400 mb-4 uppercase tracking-widest">Analytics Ready</h4>
                <div className="space-y-3">
                  {data.analytics.tools.map(tool => (
                    <div key={tool} className="flex items-center gap-3 text-sm text-slate-300">
                      <BarChart3 className="w-4 h-4 text-blue-500" />
                      {tool}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === "pricing" && (
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {data.pricing.map((tier, i) => (
              <div key={i} className={`glass rounded-3xl p-8 border ${i === 1 ? 'border-blue-500 ring-4 ring-blue-500/10' : 'border-slate-800'} flex flex-col`}>
                {i === 1 && <span className="bg-blue-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full w-fit mb-4">Most Popular</span>}
                <h3 className="text-2xl font-bold mb-2">{tier.tier}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-slate-500 text-sm">/month</span>
                </div>
                <p className="text-sm text-blue-400 font-medium mb-6">{tier.limit}</p>
                <div className="space-y-4 mb-8 flex-grow">
                  {tier.features.map(f => (
                    <div key={f} className="flex items-center gap-3 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      {f}
                    </div>
                  ))}
                </div>
                <button className={`w-full py-3 rounded-xl font-bold transition-all ${i === 1 ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-900/40' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>
                  Choose {tier.tier}
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "landing" && (
          <div className="lg:col-span-3 glass rounded-2xl overflow-hidden border border-slate-800">
            <div className="bg-slate-900 border-b border-slate-800 p-4 flex justify-between items-center">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500" />
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>
              <span className="text-xs text-slate-500 font-mono">https://{data.positioning.product_name.toLowerCase()}.io</span>
              <div />
            </div>
            <div className="p-20 text-center animate-in zoom-in-95 duration-700">
              <h1 className="text-6xl font-bold mb-6">{data.landing_page.hero}</h1>
              <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">{data.positioning.value_prop}</p>
              <div className="flex justify-center gap-4 mb-20">
                <button className="px-8 py-3 bg-white text-slate-950 font-bold rounded-full">Get Started</button>
                <button className="px-8 py-3 bg-slate-800 text-white font-bold rounded-full border border-slate-700">Documentation</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left max-w-4xl mx-auto">
                {data.landing_page.features.map((f, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="p-3 rounded-xl bg-blue-500/10 h-fit">
                      <Zap className="w-6 h-6 text-blue-500" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{f.title}</h4>
                      <p className="text-slate-400 leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "code" && (
          <div className="lg:col-span-3 glass rounded-2xl p-8 border border-slate-800">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold">Example Implementation</h3>
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-blue-600 rounded text-xs font-bold">Node.js</button>
                <button className="px-3 py-1 bg-slate-800 rounded text-xs font-bold text-slate-500">Python</button>
                <button className="px-3 py-1 bg-slate-800 rounded text-xs font-bold text-slate-500">Go</button>
              </div>
            </div>
            <pre className="bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-sm text-blue-400 overflow-x-auto">
              <code>{data.landing_page.code_snippet}</code>
            </pre>
          </div>
        )}

        {activeTab === "json" && (
          <div className="lg:col-span-3 glass rounded-2xl p-8 border border-slate-800">
             <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold">Structured Output (JSON)</h3>
              <button className="px-4 py-2 bg-slate-800 rounded-lg text-xs font-bold hover:bg-slate-700 transition">Copy JSON</button>
            </div>
            <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs overflow-x-auto">
              <pre className="text-emerald-400">
                {JSON.stringify(data, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
