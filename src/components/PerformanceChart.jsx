import React, { useState } from "react";
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Award, 
  Flame, 
  Sparkles, 
  Target,
  CheckCircle2,
  AlertTriangle,
  Lightbulb
} from "lucide-react";

function PerformanceChart({ result, boardPassingPercentage = 33 }) {
  const [hoveredSubject, setHoveredSubject] = useState(null);

  if (!result || !result.subjectResults || result.subjectResults.length === 0) {
    return null;
  }

  const subjects = result.subjectResults;
  const maxScore = Math.max(...subjects.map((s) => s.percentage), 100);

  // Strength & Weakness analysis
  const topSubject = result.highestSubject;
  const lowSubject = result.lowestSubject;

  // Grade breakdown distribution
  const count90Plus = subjects.filter((s) => s.percentage >= 90).length;
  const count75To89 = subjects.filter((s) => s.percentage >= 75 && s.percentage < 90).length;
  const count50To74 = subjects.filter((s) => s.percentage >= 50 && s.percentage < 75).length;
  const countBelow50 = subjects.filter((s) => s.percentage < 50).length;

  return (
    <div className="space-y-6">
      
      {/* Visual Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Subject Performance Bar Chart */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-md space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                Subject Performance Breakdown
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Normalized percentage comparison across all examined subjects
              </p>
            </div>

            <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> Passed
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-rose-500 inline-block" /> Failed (&lt;{boardPassingPercentage}%)
              </span>
            </div>
          </div>

          {/* Interactive SVG / CSS Chart */}
          <div className="pt-6 pb-2">
            <div className="relative h-64 flex items-end justify-between gap-2 sm:gap-4 px-2 border-b border-l border-slate-200 dark:border-slate-700">
              
              {/* Pass Threshold Horizontal Line */}
              <div
                className="absolute inset-x-0 border-t-2 border-dashed border-rose-400/80 dark:border-rose-500/60 z-10 pointer-events-none"
                style={{ bottom: `${boardPassingPercentage}%` }}
              >
                <span className="absolute -top-3 right-2 text-[10px] font-bold text-rose-600 dark:text-rose-400 bg-white/90 dark:bg-slate-800/90 px-1 rounded">
                  Pass: {boardPassingPercentage}%
                </span>
              </div>

              {/* Distinction Line (75%) */}
              <div
                className="absolute inset-x-0 border-t border-dotted border-emerald-400/80 dark:border-emerald-500/50 z-10 pointer-events-none"
                style={{ bottom: "75%" }}
              >
                <span className="absolute -top-3 left-2 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-white/90 dark:bg-slate-800/90 px-1 rounded">
                  Distinction (75%)
                </span>
              </div>

              {/* Subject Bars */}
              {subjects.map((subj) => {
                const heightPct = Math.max(8, subj.percentage);
                const isHovered = hoveredSubject === subj.id;
                const isPassed = subj.isPassed;

                return (
                  <div
                    key={subj.id}
                    onMouseEnter={() => setHoveredSubject(subj.id)}
                    onMouseLeave={() => setHoveredSubject(null)}
                    className="flex-1 flex flex-col items-center h-full justify-end group relative cursor-pointer"
                  >
                    {/* Hover Floating Tooltip */}
                    {isHovered && (
                      <div className="absolute -top-16 z-30 bg-slate-900 text-white text-xs rounded-xl py-1.5 px-3 shadow-xl whitespace-nowrap animate-in fade-in zoom-in-90 duration-150 pointer-events-none text-center">
                        <p className="font-bold">{subj.name}</p>
                        <p className="text-[11px] text-emerald-400 font-mono">
                          {subj.obtained} / {subj.maxMarks} ({subj.percentage}%) • Grade: {subj.grade}
                        </p>
                      </div>
                    )}

                    {/* Bar Pill */}
                    <div className="w-full max-w-[48px] h-full flex items-end justify-center">
                      <div
                        className={`w-full rounded-t-xl transition-all duration-300 relative group-hover:brightness-110 ${
                          !isPassed
                            ? "bg-gradient-to-t from-rose-600 to-rose-400"
                            : subj.percentage >= 90
                            ? "bg-gradient-to-t from-emerald-600 via-teal-500 to-emerald-400 shadow-md shadow-emerald-500/20"
                            : subj.percentage >= 75
                            ? "bg-gradient-to-t from-teal-600 to-cyan-400"
                            : "bg-gradient-to-t from-blue-600 to-indigo-400"
                        } ${isHovered ? "scale-x-105" : ""}`}
                        style={{ height: `${heightPct}%` }}
                      >
                        <span className="absolute -top-5 inset-x-0 text-center text-[10px] sm:text-xs font-bold text-slate-800 dark:text-slate-200">
                          {subj.obtained}
                        </span>
                      </div>
                    </div>

                    {/* X-axis label */}
                    <div className="mt-2 text-center w-full">
                      <p className="text-[10px] sm:text-xs font-bold text-slate-700 dark:text-slate-300 truncate" title={subj.name}>
                        {subj.code || subj.name.slice(0, 4)}
                      </p>
                      <span className="text-[9px] font-mono text-slate-500 dark:text-slate-400 block sm:hidden">
                        {subj.percentage}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Score Distribution & Performance Quadrant */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-md flex flex-col justify-between space-y-4">
          <div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              Score Distribution
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Categorization by performance brackets
            </p>
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                  Outstanding (90% - 100%)
                </span>
              </div>
              <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-emerald-200 dark:bg-emerald-800 text-emerald-900 dark:text-emerald-100">
                {count90Plus} {count90Plus === 1 ? "Subject" : "Subjects"}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/50 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
                <span className="text-xs font-bold text-teal-900 dark:text-teal-200">
                  Very Good (75% - 89%)
                </span>
              </div>
              <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-teal-200 dark:bg-teal-800 text-teal-900 dark:text-teal-100">
                {count75To89} {count75To89 === 1 ? "Subject" : "Subjects"}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/50 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                <span className="text-xs font-bold text-blue-900 dark:text-blue-200">
                  Average / Pass (50% - 74%)
                </span>
              </div>
              <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-blue-200 dark:bg-blue-800 text-blue-900 dark:text-blue-100">
                {count50To74} {count50To74 === 1 ? "Subject" : "Subjects"}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="text-xs font-bold text-rose-900 dark:text-rose-200">
                  Needs Focus (&lt;50%)
                </span>
              </div>
              <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-rose-200 dark:bg-rose-800 text-rose-900 dark:text-rose-100">
                {countBelow50} {countBelow50 === 1 ? "Subject" : "Subjects"}
              </span>
            </div>
          </div>

          {/* AI / Smart Academic Insight */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 border border-emerald-500/20 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2.5">
            <Lightbulb className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed font-medium">
              {result.performanceRemark}
            </p>
          </div>
        </div>

      </div>

      {/* Highest & Lowest Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Highest Subject Card */}
        {topSubject && (
          <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50/50 dark:from-emerald-950/30 dark:to-slate-800 border border-emerald-200 dark:border-emerald-800/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-emerald-600 text-white shadow-md shadow-emerald-600/25">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] uppercase font-extrabold tracking-wider text-emerald-700 dark:text-emerald-400 block">
                  Top Performance Subject 🏆
                </span>
                <h5 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {topSubject.name}
                </h5>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Grade {topSubject.grade} • {topSubject.remark}
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                {topSubject.obtained}
              </span>
              <span className="text-xs text-slate-500 block">/ {topSubject.maxMarks}</span>
            </div>
          </div>
        )}

        {/* Lowest Subject Card */}
        {lowSubject && (
          <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-50 to-rose-50/50 dark:from-amber-950/20 dark:to-slate-800 border border-amber-200 dark:border-amber-800/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-amber-600 text-white shadow-md shadow-amber-600/25">
                <TrendingDown className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] uppercase font-extrabold tracking-wider text-amber-700 dark:text-amber-400 block">
                  Subject for Focus & Improvement 🎯
                </span>
                <h5 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {lowSubject.name}
                </h5>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Grade {lowSubject.grade} • {lowSubject.percentage}%
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-amber-600 dark:text-amber-400">
                {lowSubject.obtained}
              </span>
              <span className="text-xs text-slate-500 block">/ {lowSubject.maxMarks}</span>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}

export default PerformanceChart;
