import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap, ShieldCheck, Heart, Sparkles, BookOpen, Layers, Award, FileText } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-slate-100 dark:bg-slate-900/90 border-t border-slate-200 dark:border-slate-800/80 transition-colors duration-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-md shadow-emerald-500/20">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="text-lg font-bold text-slate-900 dark:text-white">
                Smart Grade
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Modern academic evaluation platform for calculating grades, analyzing performance distributions, and generating official PDF marksheets.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 p-2.5 rounded-lg border border-emerald-200 dark:border-emerald-800/40">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Offline-first & LocalStorage secured</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-500" />
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Home Portal
                </Link>
              </li>
              <li>
                <Link to="/calculator" className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Grade Calculator
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Student Dashboard & History
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Grading Scale Guide & FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Supported Boards */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-teal-500" />
              Supported Boards
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                <span>CBSE (9-Point A1-E2 Scale)</span>
              </li>
              <li className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>State Board (SSLC & HSC)</span>
              </li>
              <li className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <span>ICSE & ISC (CISCE Board)</span>
              </li>
              <li className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span>Matriculation Higher Secondary</span>
              </li>
            </ul>
          </div>

          {/* Features Highlight */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Award className="w-4 h-4 text-indigo-500" />
              Smart Features
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-500" />
                <span>One-Click PDF Marksheet Export</span>
              </li>
              <li className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-500" />
                <span>Interactive SVG Analytics Charts</span>
              </li>
              <li className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>CGPA & 4.0 GPA Conversion</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-purple-500" />
                <span>JSON Records Backup & Restore</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="border-t border-slate-200 dark:border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Smart Grade Calculator. Built with React & Tailwind CSS.</p>
          <div className="flex items-center gap-1">
            <span>Crafted for students, teachers & academic institutions</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
