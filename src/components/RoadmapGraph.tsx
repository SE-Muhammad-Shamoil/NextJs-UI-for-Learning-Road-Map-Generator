"use client";

import React, { useMemo } from 'react';
import { RoadmapResponse } from '@/types';
import { BookOpen, Clock, CheckCircle2, ChevronRight, PlayCircle, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

interface RoadmapGraphProps {
  data: RoadmapResponse;
}

export function RoadmapGraph({ data }: RoadmapGraphProps) {
  if (!data.roadmap) return null;

  const nodes = data.roadmap.nodes;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "bg-emerald-50 text-emerald-700 border-emerald-200/60";
      case "medium":
        return "bg-amber-50 text-amber-700 border-amber-200/60";
      case "hard":
        return "bg-rose-50 text-rose-700 border-rose-200/60";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200/60";
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-8">
      <div className="relative border-l-2 border-slate-200 ml-4 md:ml-8 space-y-12 pb-12">
        {nodes.map((node, index) => {
          const resources = data.roadmap?.resources[node.id] || [];

          return (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              key={node.id} 
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[11px] top-6 w-5 h-5 rounded-full bg-white border-[4px] border-indigo-400 shadow-sm z-10" />

              {/* Node Card */}
              <div className="premium-card p-6 md:p-8 transition-transform duration-500 hover:-translate-y-1 hover:shadow-xl">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Step {index + 1}</span>
                      {node.milestone && (
                        <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest bg-slate-100 text-slate-600 rounded-md border border-slate-200/60">
                          {node.milestone}
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                      {node.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2 md:justify-end">
                    <span className={`text-xs px-3 py-1.5 font-bold border rounded-full uppercase tracking-wider shadow-sm ${getDifficultyColor(node.difficulty)}`}>
                      {node.difficulty}
                    </span>
                    <span className="text-xs px-3 py-1.5 font-bold border rounded-full bg-slate-50 text-slate-700 border-slate-200/60 flex items-center gap-1.5 shadow-sm uppercase tracking-wider">
                      <Clock className="w-3.5 h-3.5" /> {node.estimated_hours} Hours
                    </span>
                  </div>
                </div>

                <p className="text-slate-600 font-medium leading-relaxed mb-6">
                  {node.description}
                </p>

                {/* Concepts Grid */}
                {node.concepts && node.concepts.length > 0 && (
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {node.concepts.map((c, i) => (
                        <span key={i} className="px-3 py-1 bg-white text-slate-600 text-xs font-bold uppercase tracking-wider border border-slate-200/80 shadow-sm rounded-lg">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Deliverables */}
                {node.deliverable && (
                  <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-100 mb-6">
                    <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-4 h-4 text-slate-900" /> Deliverable
                    </h4>
                    <p className="text-sm text-slate-700 font-bold">{node.deliverable}</p>
                  </div>
                )}

                {/* Resources */}
                {resources.length > 0 && (
                  <div className="border-t border-slate-100 pt-6">
                    <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4">Recommended Resources</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {resources.map((res, i) => {
                        const isVideo = res.resource_type === 'video' || (res.url && res.url.includes('youtube.com'));
                        return (
                          <a 
                            key={i} 
                            href={res.url} 
                            target="_blank" 
                            rel="noreferrer"
                            className="group flex flex-col p-4 bg-white border border-slate-100 rounded-2xl hover:border-slate-300 hover:shadow-md transition-all duration-300"
                          >
                            <div className="flex items-start gap-3 mb-2">
                              <div className={`mt-0.5 p-2 shrink-0 rounded-xl ${isVideo ? 'bg-rose-50 text-rose-600' : 'bg-indigo-50 text-indigo-600'}`}>
                                {isVideo ? <PlayCircle className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />}
                              </div>
                              <div className="flex-1 min-w-0 pr-4">
                                <h5 className="text-sm font-bold text-slate-900 truncate group-hover:text-indigo-600 transition-colors">
                                  {res.title}
                                </h5>
                                <p className="text-xs text-slate-500 truncate mt-0.5 font-bold uppercase tracking-widest">{res.source}</p>
                              </div>
                              <ExternalLink className="w-4 h-4 text-slate-300 shrink-0 opacity-0 group-hover:opacity-100 group-hover:text-indigo-600 transition-all" />
                            </div>
                            <p className="text-xs text-slate-500 font-medium line-clamp-2 mt-auto">
                              {res.summary}
                            </p>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}

              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
