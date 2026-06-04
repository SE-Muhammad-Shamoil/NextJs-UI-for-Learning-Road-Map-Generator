"use client";

import React, { useState } from "react";
import { GenerateRoadmapPayload } from "@/types";
import { motion } from "framer-motion";
import { BookOpen, Calendar, Clock, Target, User, Zap } from "lucide-react";

interface RoadmapFormProps {
  onSubmit: (data: GenerateRoadmapPayload) => void;
  isLoading: boolean;
}

export function RoadmapForm({ onSubmit, isLoading }: RoadmapFormProps) {
  const [formData, setFormData] = useState<GenerateRoadmapPayload>({
    goal: "Generative AI Engineer",
    weekly_hours: 15,
    deadline_months: 6,
    experience_level: "Intermediate",
    experience_description: "I know Python and FastAPI.",
    interests: "LLMs, agents, backend systems",
    learning_objectives: ["Build multi-agent systems"],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "weekly_hours" || name === "deadline_months" ? Number(value) : value,
    }));
  };

  const handleObjectivesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      learning_objectives: e.target.value.split(",").map((o) => o.trim()),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="premium-card p-8 md:p-12 max-w-3xl mx-auto"
    >
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Craft Your Journey
        </h2>
        <p className="text-slate-500 mt-2 font-medium">Tell us your goals, and we'll build the perfect learning path.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
              <Target className="w-4 h-4 text-slate-400" /> Goal
            </label>
            <input
              type="text"
              name="goal"
              value={formData.goal}
              onChange={handleChange}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-400/10 outline-none transition-all text-sm font-medium text-slate-900 placeholder-slate-400"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
              <User className="w-4 h-4 text-slate-400" /> Experience Level
            </label>
            <select
              name="experience_level"
              value={formData.experience_level}
              onChange={handleChange}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-400/10 outline-none transition-all text-sm font-medium text-slate-900 appearance-none"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
              <Clock className="w-4 h-4 text-slate-400" /> Weekly Hours
            </label>
            <input
              type="number"
              name="weekly_hours"
              value={formData.weekly_hours}
              onChange={handleChange}
              min="1"
              max="168"
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-400/10 outline-none transition-all text-sm font-medium text-slate-900 placeholder-slate-400"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
              <Calendar className="w-4 h-4 text-slate-400" /> Deadline (Months)
            </label>
            <input
              type="number"
              name="deadline_months"
              value={formData.deadline_months}
              onChange={handleChange}
              min="1"
              max="60"
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-400/10 outline-none transition-all text-sm font-medium text-slate-900 placeholder-slate-400"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
            <BookOpen className="w-4 h-4 text-slate-400" /> Current Experience
          </label>
          <textarea
            name="experience_description"
            value={formData.experience_description}
            onChange={handleChange}
            rows={2}
            placeholder="Briefly describe what you already know..."
            className="w-full px-4 py-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-400/10 outline-none transition-all text-sm font-medium text-slate-900 placeholder-slate-400 resize-none"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
            <Zap className="w-4 h-4 text-slate-400" /> Interests & Objectives
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="interests"
              value={formData.interests}
              onChange={handleChange}
              placeholder="e.g. LLMs, agents, backend"
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-400/10 outline-none transition-all text-sm font-medium text-slate-900 placeholder-slate-400"
              required
            />
            <input
              type="text"
              value={formData.learning_objectives.join(", ")}
              onChange={handleObjectivesChange}
              placeholder="e.g. Build multi-agent systems"
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-400/10 outline-none transition-all text-sm font-medium text-slate-900 placeholder-slate-400"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 px-6 rounded-xl bg-slate-900 text-white font-bold text-sm tracking-wide hover:bg-slate-800 hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-8"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Building Roadmap...
            </span>
          ) : (
            "Generate Learning Path"
          )}
        </button>
      </form>
    </motion.div>
  );
}
