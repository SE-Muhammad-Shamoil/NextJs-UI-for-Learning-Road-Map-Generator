"use client";

import React, { useState } from 'react';
import { RoadmapForm } from './RoadmapForm';
import { RoadmapGraph } from './RoadmapGraph';
import { LoadingScreen } from './LoadingScreen';
import { GenerateRoadmapPayload, RoadmapResponse } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowLeft } from 'lucide-react';
import { API_ROUTES, BackendType } from '@/api-routes';

export function MainApp() {
  const [roadmapData, setRoadmapData] = useState<RoadmapResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeAgent, setActiveAgent] = useState<string | null>(null);
  const [backendType, setBackendType] = useState<BackendType>('fastapi');

  const handleGenerate = async (payload: GenerateRoadmapPayload) => {
    setIsLoading(true);
    setError(null);
    setActiveAgent(null);
    try {
      const response = await fetch(API_ROUTES[backendType], {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to generate roadmap. Please check the backend connection.');
      }
      
      const contentType = response.headers.get('content-type');
      
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        // Handle n8n array wrapper if present
        const actualData = Array.isArray(data) ? data[0] : data;
        
        if (actualData.status === 'validation_failed' || actualData.status === 'error') {
          setError(actualData.message || 'Validation failed. The requested goal might be too broad or invalid. Please provide more context.');
        } else {
          setRoadmapData(actualData);
        }
        return;
      }

      if (!response.body) throw new Error('No response body');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      
      let buffer = '';
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';
        
        for (const line of lines) {
          if (!line.trim()) continue;
          try {
            const data = JSON.parse(line);
            
            if (data.status === 'running') {
              setActiveAgent(data.node);
            } else {
              // Final response
              if (data.status === 'validation_failed' || data.status === 'error') {
                setError(data.message || 'Validation failed. The requested goal might be too broad or invalid. Please provide more context.');
                return;
              }
              setRoadmapData(data);
            }
          } catch (e) {
            console.error("Failed to parse stream chunk:", line);
          }
        }
      }
      
      if (buffer.trim()) {
        try {
          const data = JSON.parse(buffer);
          if (data.status !== 'running') {
            if (data.status === 'validation_failed' || data.status === 'error') {
              setError(data.message || 'Validation failed.');
            } else {
              setRoadmapData(data);
            }
          }
        } catch(e) {}
      }
      
      
    } catch (err: any) {
      setError(err.message || 'An error occurred.');
    } finally {
      setIsLoading(false);
      setActiveAgent(null);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 pt-8"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-5">
            Roadmap Generator
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
            Discover the optimal path to master any topic. Powered by advanced multi-agent workflows to tailor your learning journey.
          </p>

          {(!isLoading && !roadmapData) && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="flex items-center justify-center gap-4"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Routing</span>
              <div className="flex bg-slate-100 p-1 rounded-xl shadow-inner border border-slate-200/60">
                <button
                  onClick={() => setBackendType('fastapi')}
                  className={`px-5 py-2 text-xs font-bold rounded-lg transition-all duration-300 ${backendType === 'fastapi' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}
                >
                  FastAPI
                </button>
                <button
                  onClick={() => setBackendType('n8n')}
                  className={`px-5 py-2 text-xs font-bold rounded-lg transition-all duration-300 ${backendType === 'n8n' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}
                >
                  n8n
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>

        {error && (
          <div className="max-w-2xl mx-auto mb-8 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-center">
            {error}
          </div>
        )}

        {/* Content Area */}
        <div className="w-full relative">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
              >
                <LoadingScreen activeAgent={activeAgent} />
              </motion.div>
            ) : !roadmapData ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
              >
                <RoadmapForm onSubmit={handleGenerate} isLoading={isLoading} />
              </motion.div>
            ) : (
              <motion.div
                key="roadmap"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center bg-white/60 p-4 rounded-2xl glass-panel">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-800">{roadmapData.roadmap?.title} Roadmap</h2>
                    <p className="text-slate-500 text-sm mt-1">Generated in {roadmapData.metadata?.duration_seconds.toFixed(2)} seconds</p>
                  </div>
                  <button
                    onClick={() => setRoadmapData(null)}
                    className="flex items-center gap-2 px-4 py-2 bg-white text-indigo-600 border border-indigo-200 hover:bg-indigo-50 hover:border-indigo-300 rounded-xl transition-all font-medium shadow-sm"
                  >
                    <ArrowLeft className="w-4 h-4" /> Start Over
                  </button>
                </div>
                
                <RoadmapGraph data={roadmapData} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
