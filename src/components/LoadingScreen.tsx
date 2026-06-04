"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, CircleDashed, Cpu, Network, BookOpen, Layers, ShieldCheck, Map } from "lucide-react";

const AGENT_PIPELINE = [
  { id: 1, node: "validation", name: "Goal Analysis Agent", desc: "Profiling user & understanding goals", icon: <Cpu className="w-4 h-4" /> },
  { id: 2, node: "planner", name: "Master Planner", desc: "Strategizing the optimal milestones", icon: <Layers className="w-4 h-4" /> },
  { id: 3, node: "curriculum", name: "Curriculum Architect", desc: "Generating deep learning structure", icon: <Map className="w-4 h-4" /> },
  { id: 4, node: "resource", name: "Resource Fetcher", desc: "Deep searching educational materials", icon: <BookOpen className="w-4 h-4" /> },
  { id: 5, node: "reflection", name: "Quality Evaluator", desc: "Critiquing and validating content", icon: <ShieldCheck className="w-4 h-4" /> },
  { id: 6, node: "revision", name: "Revision Agent", desc: "Enhancing and refining the roadmap", icon: <Network className="w-4 h-4" /> }
];

export function LoadingScreen({ activeAgent }: { activeAgent: string | null }) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (!activeAgent) return;
    const stepIndex = AGENT_PIPELINE.findIndex(a => a.node === activeAgent);
    if (stepIndex !== -1 && stepIndex >= currentStep) {
      setCurrentStep(stepIndex);
    }
  }, [activeAgent]);

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 max-w-2xl mx-auto w-full">
      <div className="premium-card p-12 w-full flex flex-col items-center text-center space-y-10 relative overflow-hidden">
        
        <div className="relative z-10 w-full">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            Architecting Roadmap
          </h2>
          <p className="text-slate-500 font-medium">Our multi-agent system is crafting your personalized path.</p>
        </div>

        {/* Elegant SVG Teaser */}
        <div className="w-full flex flex-col items-center justify-center relative mt-4 z-10">
          <div className="relative w-full aspect-square max-w-[220px] flex items-center justify-center">
            {/* Tree SVG */}
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              
              {/* Edges */}
              <motion.path d="M 50 15 L 25 45" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" fill="none" strokeLinecap="round"
                animate={{ strokeDashoffset: [16, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />
              <motion.path d="M 50 15 L 75 45" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" fill="none" strokeLinecap="round"
                animate={{ strokeDashoffset: [16, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />
              <motion.path d="M 25 45 L 15 75" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" fill="none" strokeLinecap="round"
                animate={{ strokeDashoffset: [16, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />
              <motion.path d="M 25 45 L 35 75" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" fill="none" strokeLinecap="round"
                animate={{ strokeDashoffset: [16, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />
              <motion.path d="M 75 45 L 65 75" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" fill="none" strokeLinecap="round"
                animate={{ strokeDashoffset: [16, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />
              <motion.path d="M 75 45 L 85 75" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" fill="none" strokeLinecap="round"
                animate={{ strokeDashoffset: [16, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />
              
              {/* Nodes */}
              <motion.g
                initial={{ scale: 0.8 }} animate={{ scale: [0.8, 1.05, 1] }} transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse", delay: 0 }}
              >
                <circle cx="50" cy="15" r="8" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
                <Network x="46" y="11" width="8" height="8" className="text-slate-900" />
              </motion.g>

              <motion.g
                initial={{ scale: 0.8 }} animate={{ scale: [0.8, 1.05, 1] }} transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse", delay: 0.2 }}
              >
                <rect x="18" y="38" width="14" height="14" rx="4" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
              </motion.g>

              <motion.g
                initial={{ scale: 0.8 }} animate={{ scale: [0.8, 1.05, 1] }} transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse", delay: 0.4 }}
              >
                <rect x="68" y="38" width="14" height="14" rx="4" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
              </motion.g>

              <motion.g
                initial={{ scale: 0.8 }} animate={{ scale: [0.8, 1.05, 1] }} transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse", delay: 0.6 }}
              >
                <circle cx="15" cy="75" r="5" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
              </motion.g>
              <motion.g
                initial={{ scale: 0.8 }} animate={{ scale: [0.8, 1.05, 1] }} transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse", delay: 0.7 }}
              >
                <circle cx="35" cy="75" r="5" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
              </motion.g>
              <motion.g
                initial={{ scale: 0.8 }} animate={{ scale: [0.8, 1.05, 1] }} transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse", delay: 0.8 }}
              >
                <circle cx="65" cy="75" r="5" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
              </motion.g>
              <motion.g
                initial={{ scale: 0.8 }} animate={{ scale: [0.8, 1.05, 1] }} transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse", delay: 0.9 }}
              >
                <circle cx="85" cy="75" r="5" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
              </motion.g>
            </svg>
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none mt-4">
            <span className="bg-slate-900/90 backdrop-blur-sm text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-2.5">
              <CircleDashed className="w-4 h-4 animate-spin text-slate-300" />
              {activeAgent ? `Agent Active: ${activeAgent}` : "Structuring graph..."}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
