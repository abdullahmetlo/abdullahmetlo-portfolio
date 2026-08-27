"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Cpu } from "lucide-react";
import { SkillDetail } from "../data/portfolioData";

interface SkillDetailModalProps {
  skill: SkillDetail | null;
  onClose: () => void;
}

export default function SkillDetailModal({ skill, onClose }: SkillDetailModalProps) {
  if (!skill) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
          className="relative w-full max-w-lg bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-2xl p-6 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-start justify-between pb-4 border-b border-slate-100 dark:border-zinc-900">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0072b1]/10 dark:bg-sky-950/60 border border-[#0072b1]/20 dark:border-sky-800/40 flex items-center justify-center text-[#0072b1] dark:text-sky-400">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {skill.name}
                </h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs font-medium text-[#0072b1] dark:text-sky-400">
                    {skill.category}
                  </span>
                  <span className="text-slate-300 dark:text-zinc-700">•</span>
                  <span className="text-xs text-slate-500 dark:text-zinc-400 font-mono">
                    {skill.yearsOfExperience}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Proficiency Breakdown Meter */}
          <div className="py-4 border-b border-slate-100 dark:border-zinc-900">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                Mastery Level
              </span>
              <span className="text-xs font-bold text-[#0072b1] dark:text-sky-400">
                {skill.level}
              </span>
            </div>

            {/* Custom 3-segment progress bar */}
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((score) => {
                const isFilled = score <= skill.levelScore;
                return (
                  <div
                    key={score}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      isFilled
                        ? "bg-gradient-to-r from-[#0072b1] to-sky-400 shadow-sm shadow-[#0072b1]/30"
                        : "bg-slate-200 dark:bg-zinc-800"
                    }`}
                  />
                );
              })}
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 dark:text-zinc-500 mt-1 font-mono">
              <span>Foundational</span>
              <span>Advanced</span>
              <span>Expert / Lead</span>
            </div>
          </div>

          {/* Skill Description */}
          <div className="py-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-1.5">
              Overview
            </h4>
            <p className="text-sm text-slate-700 dark:text-zinc-200 leading-relaxed">
              {skill.description}
            </p>
          </div>

          {/* Practical Usage Context */}
          <div className="mb-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-2">
              Real-World Application & Impact
            </h4>
            <ul className="space-y-2">
              {skill.practicalUsage.map((usage, uIdx) => (
                <li
                  key={uIdx}
                  className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-zinc-300 bg-slate-50 dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800/80 p-2.5 rounded-lg"
                >
                  <span className="text-[#0072b1] dark:text-sky-400 font-bold mt-0.5">▸</span>
                  <span>{usage}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Related Projects Tags */}
          {skill.relatedProjects && skill.relatedProjects.length > 0 && (
            <div className="pt-3 border-t border-slate-200 dark:border-zinc-800 flex items-center justify-between">
              <span className="text-xs text-slate-500 dark:text-zinc-400 font-mono">Applied in:</span>
              <div className="flex flex-wrap gap-1.5">
                {skill.relatedProjects.map((proj, pIdx) => (
                  <span
                    key={pIdx}
                    className="px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-[11px] font-mono text-slate-700 dark:text-zinc-300"
                  >
                    {proj}
                  </span>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
