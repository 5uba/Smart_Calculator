import React, { useState, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { 
  LayoutDashboard, 
  Users, 
  TrendingUp, 
  Award, 
  CheckCircle2, 
  Search, 
  Filter, 
  Download, 
  Upload, 
  Trash2, 
  Eye, 
  Plus, 
  FileText, 
  Calendar, 
  Hash, 
  GraduationCap,
  Sparkles,
  AlertTriangle,
  ArrowUpDown,
  BookOpen
} from "lucide-react";
import { useStudentRecords } from "../context/StudentContext";
import { getGradeBadgeColor } from "../utils/gradeCalculator";
import MarksheetModal from "../components/MarksheetModal";

function Dashboard() {
  const { records, deleteRecord, clearAllRecords, exportRecordsJSON, importRecordsJSON } = useStudentRecords();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBoardFilter, setSelectedBoardFilter] = useState("all");
  const [selectedStatusFilter, setSelectedStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date-desc");
  const [activeModalRecord, setActiveModalRecord] = useState(null);
  const fileInputRef = useRef(null);

  // Calculate aggregated analytics
  const analytics = useMemo(() => {
    if (records.length === 0) {
      return { total: 0, avgPercentage: 0, passRate: 0, topStudent: null };
    }

    const total = records.length;
    const sumPercentage = records.reduce((acc, r) => acc + (r.result?.overallPercentage || 0), 0);
    const avgPercentage = Number((sumPercentage / total).toFixed(1));

    const passedCount = records.filter((r) => r.result?.isPassed).length;
    const passRate = Number(((passedCount / total) * 100).toFixed(1));

    const topStudent = [...records].sort((a, b) => (b.result?.overallPercentage || 0) - (a.result?.overallPercentage || 0))[0];

    return { total, avgPercentage, passRate, topStudent };
  }, [records]);

  // Filter and Sort records
  const filteredRecords = useMemo(() => {
    return records
      .filter((rec) => {
        const matchesSearch =
          (rec.studentName || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
          (rec.rollNumber || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
          (rec.schoolName || "").toLowerCase().includes(searchTerm.toLowerCase());

        const matchesBoard = selectedBoardFilter === "all" || rec.board === selectedBoardFilter;
        const matchesStatus =
          selectedStatusFilter === "all" ||
          (selectedStatusFilter === "passed" && rec.result?.isPassed) ||
          (selectedStatusFilter === "failed" && !rec.result?.isPassed) ||
          (selectedStatusFilter === "distinction" && rec.result?.status === "DISTINCTION");

        return matchesSearch && matchesBoard && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === "date-desc") return new Date(b.timestamp || 0) - new Date(a.timestamp || 0);
        if (sortBy === "date-asc") return new Date(a.timestamp || 0) - new Date(b.timestamp || 0);
        if (sortBy === "pct-desc") return (b.result?.overallPercentage || 0) - (a.result?.overallPercentage || 0);
        if (sortBy === "pct-asc") return (a.result?.overallPercentage || 0) - (b.result?.overallPercentage || 0);
        if (sortBy === "name-asc") return (a.studentName || "").localeCompare(b.studentName || "");
        return 0;
      });
  }, [records, searchTerm, selectedBoardFilter, selectedStatusFilter, sortBy]);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target.result;
      const res = importRecordsJSON(content);
      if (res.success) {
        alert(`Successfully imported ${res.count} student records!`);
      } else {
        alert(`Failed to import JSON: ${res.error}`);
      }
    };
    reader.readAsText(file);
    e.target.value = null; // reset input
  };

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear all student records? This action cannot be undone.")) {
      clearAllRecords();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Dashboard Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
              <LayoutDashboard className="w-5 h-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Student Results Dashboard
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Stored evaluation history, academic analytics, and marksheet archive
          </p>
        </div>

        {/* Global Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all"
            title="Import student records from JSON backup"
          >
            <Upload className="w-4 h-4 text-slate-500" />
            <span>Import JSON</span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".json"
            className="hidden"
          />

          <button
            type="button"
            onClick={exportRecordsJSON}
            disabled={records.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all disabled:opacity-50"
            title="Export all records as JSON file"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>Export JSON</span>
          </button>

          <Link
            to="/calculator"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-extrabold shadow-md shadow-emerald-500/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Calculation</span>
          </Link>
        </div>
      </div>

      {/* Overview Analytics Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Records */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
              Total Records
            </span>
            <span className="text-3xl font-black text-slate-900 dark:text-white font-mono">
              {analytics.total}
            </span>
            <p className="text-[11px] text-slate-500 mt-1">Saved in local storage</p>
          </div>
          <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Class Average */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
              Average Percentage
            </span>
            <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
              {analytics.avgPercentage}%
            </span>
            <p className="text-[11px] text-slate-500 mt-1">Across all saved students</p>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        {/* Pass Rate */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
              Passing Rate
            </span>
            <span className="text-3xl font-black text-cyan-600 dark:text-cyan-400 font-mono">
              {analytics.passRate}%
            </span>
            <p className="text-[11px] text-slate-500 mt-1">Successful completions</p>
          </div>
          <div className="p-3 rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        {/* Top Scorer */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
              Top Scorer 🌟
            </span>
            <span className="text-lg font-black text-amber-600 dark:text-amber-400 truncate block max-w-[140px]">
              {analytics.topStudent ? analytics.topStudent.studentName : "None"}
            </span>
            <p className="text-[11px] text-slate-500 mt-1 font-mono">
              {analytics.topStudent ? `${analytics.topStudent.result?.overallPercentage}% • ${analytics.topStudent.result?.overallGrade}` : "-"}
            </p>
          </div>
          <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
            <Award className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Search, Filter & Sort Controls */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by student name or roll..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          {/* Board Filter */}
          <div className="relative">
            <select
              value={selectedBoardFilter}
              onChange={(e) => setSelectedBoardFilter(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none cursor-pointer"
            >
              <option value="all">All Boards</option>
              <option value="cbse">CBSE</option>
              <option value="state_board">State Board</option>
              <option value="icse">ICSE / ISC</option>
              <option value="matriculation">Matriculation</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="relative">
            <select
              value={selectedStatusFilter}
              onChange={(e) => setSelectedStatusFilter(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="distinction">Distinction (75%+)</option>
              <option value="passed">Passed</option>
              <option value="failed">Failed / Arrear</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none cursor-pointer"
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="pct-desc">Highest Percentage</option>
              <option value="pct-asc">Lowest Percentage</option>
              <option value="name-asc">Student Name (A-Z)</option>
            </select>
          </div>

        </div>

        {/* Sub-bar with results count & clear */}
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-700/60">
          <span>
            Showing <strong>{filteredRecords.length}</strong> of {records.length} records
          </span>
          {records.length > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 font-semibold flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All Records</span>
            </button>
          )}
        </div>
      </div>

      {/* Records Table / List View */}
      {filteredRecords.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            No Student Records Found
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            {records.length === 0
              ? "You haven't calculated any grades yet. Use the Grade Calculator to evaluate and save students."
              : "No records match your active search and filter criteria. Try resetting the filters."}
          </p>
          <Link
            to="/calculator"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-500/20"
          >
            <Plus className="w-4 h-4" />
            <span>Launch Grade Calculator</span>
          </Link>
        </div>
      ) : (
        <div className="rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50/60 dark:bg-slate-800/40">
                  <th className="py-3.5 px-4">Student & Roll No</th>
                  <th className="py-3.5 px-3">Board & Class</th>
                  <th className="py-3.5 px-3 text-center">Score</th>
                  <th className="py-3.5 px-3 text-center">Percentage</th>
                  <th className="py-3.5 px-3 text-center">Grade (CGPA)</th>
                  <th className="py-3.5 px-3 text-center">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 text-xs">
                {filteredRecords.map((rec) => {
                  const res = rec.result || {};
                  const isPassed = res.isPassed;

                  return (
                    <tr 
                      key={rec.id}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-700/40 transition-colors"
                    >
                      {/* Name & Roll */}
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-slate-800 to-slate-700 text-white font-bold flex items-center justify-center text-xs shrink-0">
                            {(rec.studentName || "S").slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <span className="block font-bold text-slate-900 dark:text-white">
                              {rec.studentName || "Student"}
                            </span>
                            <span className="text-[11px] font-mono text-slate-400">
                              {rec.rollNumber || "No Roll"}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Board & Class */}
                      <td className="py-3.5 px-3">
                        <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                          {rec.className || "Class 10"}
                        </span>
                        <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400">
                          {rec.board?.toUpperCase()}
                        </span>
                      </td>

                      {/* Score */}
                      <td className="py-3.5 px-3 text-center font-mono font-bold text-slate-900 dark:text-white">
                        {res.totalObtained} <span className="text-slate-400 font-normal">/ {res.totalMax}</span>
                      </td>

                      {/* Percentage */}
                      <td className="py-3.5 px-3 text-center">
                        <span className="font-extrabold text-sm text-emerald-600 dark:text-emerald-400 font-mono">
                          {res.overallPercentage}%
                        </span>
                      </td>

                      {/* Grade & CGPA */}
                      <td className="py-3.5 px-3 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <span className={`px-2 py-0.5 rounded-md font-black text-xs border ${getGradeBadgeColor(res.overallGrade)}`}>
                            {res.overallGrade}
                          </span>
                          <span className="text-[11px] font-mono text-slate-400">
                            ({res.cgpa})
                          </span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-3 text-center">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                          isPassed
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                            : "bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                        }`}>
                          {isPassed ? "PASSED" : "FAILED"}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setActiveModalRecord(rec)}
                            className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 transition-colors"
                            title="View & Download PDF Marksheet"
                          >
                            <FileText className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => deleteRecord(rec.id)}
                            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-700/60 hover:bg-rose-100 hover:text-rose-700 text-slate-500 dark:text-slate-400 transition-colors"
                            title="Delete this record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Marksheet Modal Preview */}
      <MarksheetModal
        isOpen={Boolean(activeModalRecord)}
        onClose={() => setActiveModalRecord(null)}
        record={activeModalRecord}
      />

    </div>
  );
}

export default Dashboard;
