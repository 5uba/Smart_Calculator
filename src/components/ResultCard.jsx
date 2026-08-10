import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  Download, 
  Printer, 
  Bookmark, 
  Share2, 
  Sparkles, 
  GraduationCap, 
  Building2, 
  User, 
  Hash, 
  Calendar,
  Layers,
  ArrowRight,
  TrendingUp
} from "lucide-react";
import { getGradeBadgeColor } from "../utils/gradeCalculator";

function ResultCard({
  result,
  studentDetails,
  boardId,
  className,
  stream,
  onSaveRecord,
  onOpenMarksheetModal
}) {
  const [isSaved, setIsSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Trigger celebratory confetti if passed with distinction or A1/O grade
    if (result && (result.status === "DISTINCTION" || result.overallPercentage >= 80)) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        console.log("Confetti trigger", e);
      }
    }
  }, [result]);

  if (!result) return null;

  const handleSave = () => {
    if (onSaveRecord) {
      onSaveRecord();
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    }
  };

  const handleCopySummary = () => {
    const summaryText = `🎓 Smart Grade Calculator Result:\nStudent: ${studentDetails.name || "Student"}\nBoard: ${result.boardName}\nClass: ${className}\nTotal Marks: ${result.totalObtained} / ${result.totalMax}\nPercentage: ${result.overallPercentage}%\nGrade: ${result.overallGrade} (CGPA: ${result.cgpa})\nResult Status: ${result.statusText}`;
    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      
      {/* Hero Result Banner Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white p-6 sm:p-8 shadow-2xl border border-slate-700/60">
        
        {/* Ambient Glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 font-black shadow-lg shadow-emerald-500/30 text-xl">
                <GraduationCap className="w-8 h-8 text-slate-950" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                    {studentDetails.name || "Student Performance Card"}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    {result.boardName}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-300 mt-1 flex-wrap">
                  {studentDetails.rollNumber && (
                    <span className="flex items-center gap-1 font-mono">
                      <Hash className="w-3.5 h-3.5 text-slate-400" /> {studentDetails.rollNumber}
                    </span>
                  )}
                  <span>•</span>
                  <span>{className}</span>
                  {stream && stream !== "general" && (
                    <>
                      <span>•</span>
                      <span className="capitalize">{stream} Stream</span>
                    </>
                  )}
                  {studentDetails.schoolName && (
                    <>
                      <span>•</span>
                      <span className="truncate max-w-[200px]">{studentDetails.schoolName}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Status Pill */}
            <div className="flex items-center gap-2">
              <div className={`px-4 py-2 rounded-2xl font-black text-sm tracking-wide flex items-center gap-2 shadow-lg ${
                result.isPassed 
                  ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-emerald-500/25"
                  : "bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-rose-500/25"
              }`}>
                {result.isPassed ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                <span>{result.statusText.toUpperCase()}</span>
              </div>
            </div>
          </div>

          {/* Key Metric Numbers Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            
            {/* Percentage */}
            <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 flex flex-col justify-between">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Overall Percentage
              </span>
              <div className="my-2">
                <span className="text-3xl sm:text-4xl font-black text-emerald-400 font-mono">
                  {result.overallPercentage}%
                </span>
              </div>
              <div className="w-full bg-slate-700/60 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-emerald-500 to-teal-300 h-full rounded-full"
                  style={{ width: `${Math.min(100, result.overallPercentage)}%` }}
                />
              </div>
            </div>

            {/* Total Marks */}
            <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 flex flex-col justify-between">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Total Score
              </span>
              <div className="my-2">
                <span className="text-3xl sm:text-4xl font-black text-cyan-300 font-mono">
                  {result.totalObtained}
                </span>
                <span className="text-xs font-medium text-slate-400 ml-1">
                  / {result.totalMax}
                </span>
              </div>
              <span className="text-[11px] text-slate-300">
                Across {result.subjectResults.length} subjects
              </span>
            </div>

            {/* Grade */}
            <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 flex flex-col justify-between">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Overall Grade
              </span>
              <div className="my-2 flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-black text-amber-300">
                  {result.overallGrade}
                </span>
                <span className="text-xs text-slate-300 font-semibold">
                  (Pts: {result.gradePoint})
                </span>
              </div>
              <span className="text-[11px] text-slate-300 truncate">
                {result.gradeRemark}
              </span>
            </div>

            {/* CGPA & GPA */}
            <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 flex flex-col justify-between">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Academic CGPA
              </span>
              <div className="my-2">
                <span className="text-3xl sm:text-4xl font-black text-indigo-300 font-mono">
                  {result.cgpa}
                </span>
                <span className="text-xs text-slate-400 ml-1">/ 10.0</span>
              </div>
              <span className="text-[11px] text-slate-300">
                US 4.0 GPA: {result.gpa4}
              </span>
            </div>

          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all border border-white/10"
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? "fill-amber-400 text-amber-400" : ""}`} />
                <span>{isSaved ? "Saved to Dashboard!" : "Save to History"}</span>
              </button>

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all border border-white/10"
              >
                <Share2 className="w-4 h-4" />
                <span>{copied ? "Copied to Clipboard!" : "Share Summary"}</span>
              </button>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={onOpenMarksheetModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 text-xs font-extrabold shadow-lg shadow-emerald-500/30 transition-all hover:scale-105 active:scale-100"
              >
                <Download className="w-4 h-4" />
                <span>Generate Official PDF Marksheet</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Detailed Subject Marks Table */}
      <div className="rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 p-6 shadow-md space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              Subject Performance Ledger
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Detailed subject marks, grades, and passing validation
            </p>
          </div>
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
            {result.subjectResults.length} Subjects Evaluated
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50/60 dark:bg-slate-800/40">
                <th className="py-3 px-4 rounded-l-xl">Subject Name</th>
                <th className="py-3 px-3">Code</th>
                <th className="py-3 px-3 text-center">Max</th>
                <th className="py-3 px-3 text-center">Min Pass</th>
                <th className="py-3 px-3 text-center">Marks Obtained</th>
                <th className="py-3 px-3 text-center">Percentage</th>
                <th className="py-3 px-3 text-center">Grade</th>
                <th className="py-3 px-4 text-right rounded-r-xl">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 text-xs">
              {result.subjectResults.map((subj, index) => (
                <tr 
                  key={subj.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-700/40 transition-colors"
                >
                  <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-[10px] text-slate-600 dark:text-slate-300 font-mono">
                        {index + 1}
                      </span>
                      <span>{subj.name}</span>
                      {subj.category && (
                        <span className="text-[10px] font-medium px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-700/60 text-slate-500 dark:text-slate-400">
                          {subj.category}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-3 font-mono text-slate-500 dark:text-slate-400">
                    {subj.code || "-"}
                  </td>
                  <td className="py-3.5 px-3 text-center font-mono text-slate-600 dark:text-slate-300">
                    {subj.maxMarks}
                  </td>
                  <td className="py-3.5 px-3 text-center font-mono text-slate-500 dark:text-slate-400">
                    {subj.passMarks}
                  </td>
                  <td className="py-3.5 px-3 text-center font-extrabold font-mono text-sm text-slate-900 dark:text-white">
                    {subj.obtained}
                  </td>
                  <td className="py-3.5 px-3 text-center font-bold text-slate-700 dark:text-slate-200">
                    {subj.percentage}%
                  </td>
                  <td className="py-3.5 px-3 text-center">
                    <span className={`inline-block px-2.5 py-0.5 rounded-lg font-black text-xs border ${getGradeBadgeColor(subj.grade)}`}>
                      {subj.grade}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span className={`inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                      subj.isPassed
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                        : "bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                    }`}>
                      {subj.isPassed ? "Pass" : "Failed"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-slate-300 dark:border-slate-600 font-extrabold text-xs bg-slate-100/60 dark:bg-slate-800/80">
                <td className="py-3.5 px-4 text-slate-900 dark:text-white uppercase tracking-wider" colSpan={2}>
                  Aggregate Grand Total
                </td>
                <td className="py-3.5 px-3 text-center font-mono text-slate-900 dark:text-white">
                  {result.totalMax}
                </td>
                <td className="py-3.5 px-3 text-center font-mono text-slate-500">
                  -
                </td>
                <td className="py-3.5 px-3 text-center font-mono text-emerald-600 dark:text-emerald-400 text-base">
                  {result.totalObtained}
                </td>
                <td className="py-3.5 px-3 text-center text-emerald-600 dark:text-emerald-400 text-sm">
                  {result.overallPercentage}%
                </td>
                <td className="py-3.5 px-3 text-center">
                  <span className={`inline-block px-2.5 py-0.5 rounded-lg font-black text-xs border ${getGradeBadgeColor(result.overallGrade)}`}>
                    {result.overallGrade}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <span className={`inline-block text-xs font-black ${result.isPassed ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
                    {result.status}
                  </span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

    </div>
  );
}

export default ResultCard;