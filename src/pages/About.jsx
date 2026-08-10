import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  BookOpen, 
  Award, 
  HelpCircle, 
  Calculator, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  GraduationCap, 
  FileText,
  ChevronDown,
  ChevronUp,
  Percent
} from "lucide-react";
import { BOARDS_DATA } from "../data/boardsData";

function About() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const faqs = [
    {
      q: "How is CGPA calculated from individual subject marks?",
      a: "In the 9-point grading system, each subject's percentage is mapped to a Grade Point between 0 and 10 (e.g. 91-100% = 10 Grade Points, 81-90% = 9 Grade Points). The Cumulative Grade Point Average (CGPA) is the arithmetic mean of the grade points across all evaluated subjects: CGPA = (Sum of Grade Points) / (Number of Subjects)."
    },
    {
      q: "What is the CBSE formula to convert CGPA to percentage?",
      a: "As per official CBSE guidelines, the approximate percentage of marks can be calculated by multiplying the CGPA by 9.5: Indicative Percentage = CGPA × 9.5. For example, a CGPA of 9.4 equals 9.4 × 9.5 = 89.3%."
    },
    {
      q: "What are the passing criteria for CBSE vs State Board vs ICSE?",
      a: "CBSE requires a minimum of 33% marks in each subject (both theory and practical separately where applicable). State Board requires 35% minimum passing marks. ICSE requires 33% for Class 10 and 35% for ISC Class 12."
    },
    {
      q: "How does the PDF Marksheet download work?",
      a: "Smart Grade renders an authentic academic certificate template directly on your device canvas and exports a high-resolution 300-DPI A4 portrait PDF using jsPDF and html2canvas. You can also print directly to any connected printer."
    },
    {
      q: "Is my student data sent to any remote server?",
      a: "No! Smart Grade is built with an offline-first architecture. All student marks, names, and calculations are stored safely and privately in your browser's LocalStorage. You can export or import your records at any time using the JSON backup feature."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      
      {/* Page Hero Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
          <BookOpen className="w-4 h-4" />
          <span>Academic Evaluation Standards Guide</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Grading Scales, Formulas & Board Criteria
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Comprehensive reference documentation on how grades, GPA, CGPA, and pass statuses are calculated across India's premier academic boards.
        </p>
      </div>

      {/* Boards Comparison Grid */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Official Grading Systems by Board
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Detailed percentage ranges, letter grades, and grade point mappings
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.values(BOARDS_DATA).map((board) => (
            <div
              key={board.id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-md space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700/60 pb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${board.logoColor} text-white flex items-center justify-center font-black text-sm`}>
                    {board.name.slice(0, 2)}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                      {board.name}
                    </h3>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {board.fullName}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  Pass: {board.passingPercentage}%
                </span>
              </div>

              {/* Grading Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-400 uppercase">
                      <th className="py-2 px-2">Grade</th>
                      <th className="py-2 px-2 text-center">Marks Range</th>
                      <th className="py-2 px-2 text-center">Point</th>
                      <th className="py-2 px-2">Performance Remark</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                    {board.gradingScale.map((scaleItem, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                        <td className="py-2 px-2 font-bold text-slate-900 dark:text-white font-mono">
                          {scaleItem.grade}
                        </td>
                        <td className="py-2 px-2 text-center font-mono text-slate-600 dark:text-slate-300">
                          {scaleItem.min}% - {scaleItem.max}%
                        </td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-emerald-600 dark:text-emerald-400">
                          {scaleItem.point}
                        </td>
                        <td className="py-2 px-2 text-[11px] text-slate-500 dark:text-slate-400">
                          {scaleItem.remark}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Formula & Calculation Explanations */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white shadow-xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-emerald-500 text-slate-950 font-bold">
            <Percent className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black">
              Mathematical Evaluation Formulas
            </h2>
            <p className="text-xs text-slate-400">
              Standardized formulas utilized across the calculation engine
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              1. Overall Percentage
            </span>
            <div className="p-3 bg-slate-950 rounded-xl font-mono text-xs text-emerald-300">
              Percentage = (Total Marks Obtained / Total Maximum Marks) × 100
            </div>
            <p className="text-[11px] text-slate-400">
              Calculated across all registered subjects to two decimal places.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
              2. Cumulative CGPA (10-Point)
            </span>
            <div className="p-3 bg-slate-950 rounded-xl font-mono text-xs text-cyan-300">
              CGPA = (Sum of Subject Grade Points) / Total Subjects
            </div>
            <p className="text-[11px] text-slate-400">
              Weighted average of subject grade points on a standard 10-point scale.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              3. US 4.0 Scale GPA Equivalent
            </span>
            <div className="p-3 bg-slate-950 rounded-xl font-mono text-xs text-amber-300">
              GPA (4.0 Scale) = (Overall Percentage / 100) × 4.0
            </div>
            <p className="text-[11px] text-slate-400">
              Standard 4.0 GPA benchmark for international applications.
            </p>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Answers to common academic evaluation queries
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/90 overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 focus:outline-none"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-xs font-black shrink-0">
                      {index + 1}
                    </span>
                    <span>{faq.q}</span>
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-700/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA Bottom Banner */}
      <div className="text-center p-8 rounded-3xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-4">
        <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Ready to evaluate student scores?
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto">
          Start calculating marks, inspect subject breakdowns, and download official marksheet certificates instantly.
        </p>
        <Link
          to="/calculator"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-extrabold text-xs shadow-lg shadow-emerald-500/20 hover:scale-105 transition-all"
        >
          <Calculator className="w-4 h-4" />
          <span>Launch Grade Calculator</span>
        </Link>
      </div>

    </div>
  );
}

export default About;