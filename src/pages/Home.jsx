import React from "react";
import { Link } from "react-router-dom";
import { 
  Calculator, 
  Sparkles, 
  Award, 
  GraduationCap, 
  TrendingUp, 
  FileText, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Layers, 
  Download, 
  BarChart3,
  BookOpen,
  Zap,
  Users,
  Star
} from "lucide-react";
import { BOARDS_DATA } from "../data/boardsData";
import { useStudentRecords } from "../context/StudentContext";

function Home() {
  const { records } = useStudentRecords();
  const boards = Object.values(BOARDS_DATA);

  return (
    <div className="space-y-24 py-6 sm:py-12">
      
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Background Decorative Gradients */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-emerald-500/15 via-teal-500/10 to-cyan-500/15 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="text-center space-y-6 max-w-4xl mx-auto">
          
          {/* Top Floating Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold shadow-sm animate-float">
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span>Next-Gen Academic Grade & CGPA Evaluation Engine</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            Calculate Grades, Analyze Scores & Generate{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-600 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent">
              Official Marksheets
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Dynamic support for <strong>CBSE</strong>, <strong>State Board</strong>, <strong>ICSE</strong>, and <strong>Matriculation</strong>. Instant percentage, GPA/CGPA, subject analytics charts, and verified PDF downloads.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/calculator"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-extrabold text-base shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              <Calculator className="w-5 h-5" />
              <span>Launch Grade Calculator</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-100 font-bold text-base border border-slate-200 dark:border-slate-700 shadow-sm transition-all duration-200"
            >
              <BarChart3 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>View Saved Records ({records.length})</span>
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>100% Offline Local Storage</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Accurate 9-Point & Honors Scales</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Printable & Exportable PDF</span>
            </div>
          </div>

        </div>

      </section>

      {/* Supported Educational Boards Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Designed for Major Academic Boards
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Each board comes configured with its official syllabus, passing threshold, and grading criteria.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {boards.map((board) => (
            <div
              key={board.id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${board.logoColor} text-white flex items-center justify-center shadow-md mb-4 group-hover:scale-105 transition-transform`}>
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">
                    {board.name}
                  </h3>
                  <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    Min {board.passingPercentage}% Pass
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-3">
                  {board.fullName}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {board.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-700/60">
                <Link
                  to={`/calculator?board=${board.id}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 group-hover:translate-x-1 transition-transform"
                >
                  <span>Select {board.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white shadow-2xl border border-slate-700/60">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/40">
                <Zap className="w-4 h-4" />
                <span>Modern Classroom Experience</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Everything you need for comprehensive grade calculation.
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Whether you are a student computing your semester GPA, a teacher processing class marks, or a parent archiving report cards, Smart Grade delivers precision and elegance.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <div className="p-1 rounded-lg bg-emerald-500 text-slate-950 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Dynamic Subject & Stream Loading</h4>
                    <p className="text-xs text-slate-400">Class 1 to 12 with Science, Commerce, and Arts subjects instantly loaded.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-1 rounded-lg bg-emerald-500 text-slate-950 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Official Marksheet PDF Generation</h4>
                    <p className="text-xs text-slate-400">Generate printable authentic marksheets complete with seals and signature headers.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-1 rounded-lg bg-emerald-500 text-slate-950 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Visual Analytics & Performance Charts</h4>
                    <p className="text-xs text-slate-400">Interactive SVG bar charts, score distributions, and strength/weakness indicators.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Feature Card Mockup */}
            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/15 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-400 text-slate-950 flex items-center justify-center font-black">
                    A1
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Trisha</h4>
                    <p className="text-[11px] text-emerald-300">CBSE Class 12 • Science Stream</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-500 text-slate-950">
                  96.0% (DISTINCTION)
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-slate-400 block">Total</span>
                  <span className="text-base font-black text-white">480 / 500</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-slate-400 block">CGPA</span>
                  <span className="text-base font-black text-cyan-300">9.8 / 10</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-slate-400 block">US GPA</span>
                  <span className="text-base font-black text-amber-300">3.84 / 4.0</span>
                </div>
              </div>

              {/* Mini visual bars */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between text-[11px] text-slate-300">
                  <span>Mathematics (041)</span>
                  <span className="font-mono font-bold text-emerald-400">98% • A1</span>
                </div>
                <div className="h-2 rounded-full bg-slate-700 overflow-hidden">
                  <div className="h-full bg-emerald-400 rounded-full w-[98%]" />
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-300">
                  <span>Physics (042)</span>
                  <span className="font-mono font-bold text-teal-400">92% • A1</span>
                </div>
                <div className="h-2 rounded-full bg-slate-700 overflow-hidden">
                  <div className="h-full bg-teal-400 rounded-full w-[92%]" />
                </div>
              </div>

              <div className="pt-2 text-center">
                <Link
                  to="/calculator"
                  className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300 hover:text-emerald-200"
                >
                  <span>Try It With Your Marks</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works 3-step section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            How It Works in 3 Simple Steps
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            From board selection to official PDF marksheet in less than 30 seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-sm relative">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-black text-base mb-4">
              1
            </div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2">
              Select Board & Subjects
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Pick CBSE, State Board, ICSE, or Matriculation. Select your class standard and check off your subjects.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-sm relative">
            <div className="w-10 h-10 rounded-2xl bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center font-black text-base mb-4">
              2
            </div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2">
              Enter Marks with Live Feedback
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Type your scores into dynamic fields. Real-time validation checks 0 to max marks and shows pass/fail tags.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-sm relative">
            <div className="w-10 h-10 rounded-2xl bg-cyan-100 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-400 flex items-center justify-center font-black text-base mb-4">
              3
            </div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2">
              Analyze & Download Marksheet
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              View your result card, subject bar charts, and download a verified PDF marksheet to print or archive.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;