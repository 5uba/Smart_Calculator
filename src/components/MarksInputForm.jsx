import React from "react";
import { 
  Calculator, 
  RotateCcw, 
  Sparkles, 
  User, 
  Hash, 
  Building2, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Flame,
  Award
} from "lucide-react";

function MarksInputForm({
  studentDetails,
  onUpdateStudentDetails,
  selectedSubjects,
  marksMap,
  onUpdateMarks,
  onCalculate,
  onReset,
  onLoadPreset,
  passingPercentage = 33
}) {
  const handleMarkChange = (subjectId, value) => {
    onUpdateMarks(subjectId, value);
  };

  const handleMaxMarkChange = (subjectId, value) => {
    const num = Number(value) > 0 ? Number(value) : 100;
    // update custom max marks
  };

  return (
    <div className="space-y-6">
      
      {/* Student Profile Info Header */}
      <div className="p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <User className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            Student & Examination Details
          </h3>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Optional - Printed on official marksheet
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Student Full Name
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="e.g. Trisha"
                value={studentDetails.name}
                onChange={(e) => onUpdateStudentDetails("name", e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
              <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Roll / Registration Number
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="e.g. 2026-REG-8491"
                value={studentDetails.rollNumber}
                onChange={(e) => onUpdateStudentDetails("rollNumber", e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
              <Hash className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              School / Institution Name
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="e.g. National Model Senior Secondary"
                value={studentDetails.schoolName}
                onChange={(e) => onUpdateStudentDetails("schoolName", e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
              <Building2 className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Examination Term / Session
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="e.g. Annual Board Exams 2026"
                value={studentDetails.term}
                onChange={(e) => onUpdateStudentDetails("term", e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
              <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Marks Input Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-xs font-extrabold">
                4
              </span>
              Enter Subject Marks ({selectedSubjects.length} subjects)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Enter marks obtained out of maximum marks. Status updates in real-time.
            </p>
          </div>

          {/* Quick Preset Fillers */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Demo Presets:
            </span>
            <button
              type="button"
              onClick={() => onLoadPreset("topper")}
              className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-200 transition-colors"
            >
              🌟 95%+ Topper
            </button>
            <button
              type="button"
              onClick={() => onLoadPreset("average")}
              className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 hover:bg-blue-200 transition-colors"
            >
              📈 75% Average
            </button>
            <button
              type="button"
              onClick={() => onLoadPreset("marginal")}
              className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 hover:bg-amber-200 transition-colors"
            >
              ⚠️ Near Pass (36%)
            </button>
          </div>
        </div>

        {selectedSubjects.length === 0 ? (
          <div className="p-8 text-center rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/30">
            <AlertCircle className="w-8 h-8 text-amber-500 mx-auto mb-2" />
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
              No subjects selected
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
              Please select at least 1 subject from the checklist above to enter marks.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedSubjects.map((subj, index) => {
              const max = Number(subj.maxMarks) || 100;
              const valStr = marksMap[subj.id] !== undefined ? marksMap[subj.id] : "";
              const valNum = Number(valStr);
              const hasValue = valStr !== "" && !isNaN(valNum);
              const passMarks = subj.passMarks || Math.ceil((max * passingPercentage) / 100);
              const isPassed = hasValue && valNum >= passMarks;
              const isInvalid = hasValue && (valNum < 0 || valNum > max);
              const pct = hasValue && !isInvalid ? ((valNum / max) * 100).toFixed(0) : 0;

              return (
                <div
                  key={subj.id}
                  className={`p-4 rounded-2xl border transition-all duration-200 ${
                    isInvalid
                      ? "bg-rose-50/70 dark:bg-rose-950/30 border-rose-400 dark:border-rose-700"
                      : hasValue && isPassed
                      ? "bg-white dark:bg-slate-800/90 border-emerald-300 dark:border-emerald-700/70 shadow-sm"
                      : hasValue && !isPassed
                      ? "bg-amber-50/50 dark:bg-amber-950/20 border-amber-300 dark:border-amber-700/60"
                      : "bg-white dark:bg-slate-800/90 border-slate-200 dark:border-slate-700/80"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="flex items-center justify-center w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-700 text-[10px] font-bold text-slate-700 dark:text-slate-300">
                        {index + 1}
                      </span>
                      <span className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[170px]" title={subj.name}>
                        {subj.name}
                      </span>
                    </div>
                    {subj.code && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                        {subj.code}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex-1 relative">
                      <input
                        type="number"
                        min="0"
                        max={max}
                        step="1"
                        placeholder="0"
                        value={valStr}
                        onChange={(e) => handleMarkChange(subj.id, e.target.value)}
                        className={`w-full px-3 py-2 text-base font-extrabold rounded-xl border focus:outline-none focus:ring-2 ${
                          isInvalid
                            ? "border-rose-500 text-rose-600 focus:ring-rose-500 bg-rose-50/50 dark:bg-rose-950/40"
                            : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-emerald-500"
                        }`}
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                        / {max}
                      </span>
                    </div>

                    {/* Mini Status Tag */}
                    <div className="text-right shrink-0">
                      {hasValue && !isInvalid ? (
                        <div className="flex flex-col items-end">
                          <span className={`text-xs font-extrabold ${isPassed ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
                            {pct}%
                          </span>
                          <span className={`text-[10px] font-semibold px-1.5 py-0.2 rounded-full ${
                            isPassed 
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                              : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                          }`}>
                            {isPassed ? "Pass" : "Fail"}
                          </span>
                        </div>
                      ) : isInvalid ? (
                        <span className="text-[10px] font-bold text-rose-600">
                          0-{max} Only
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-400">
                          Pass: {passMarks}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Progress bar */}
                  {hasValue && !isInvalid && (
                    <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full mt-3 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          valNum >= 90
                            ? "bg-gradient-to-r from-emerald-500 to-teal-400"
                            : valNum >= 75
                            ? "bg-gradient-to-r from-teal-500 to-cyan-500"
                            : isPassed
                            ? "bg-gradient-to-r from-amber-500 to-yellow-400"
                            : "bg-rose-500"
                        }`}
                        style={{ width: `${Math.min(100, (valNum / max) * 100)}%` }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={onReset}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-bold shadow-sm transition-all"
          >
            <RotateCcw className="w-4 h-4 text-slate-500" />
            <span>Reset All Marks</span>
          </button>

          <button
            type="button"
            onClick={onCalculate}
            disabled={selectedSubjects.length === 0}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white text-sm font-extrabold shadow-lg shadow-emerald-600/30 hover:shadow-emerald-600/40 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none transition-all duration-200"
          >
            <Calculator className="w-5 h-5" />
            <span>Calculate Grade & Analytics</span>
          </button>
        </div>

      </div>

    </div>
  );
}

export default MarksInputForm;
