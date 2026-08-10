import React from "react";
import { GraduationCap, Award, ShieldCheck, CheckCircle2 } from "lucide-react";
import { BOARDS_DATA } from "../data/boardsData";

function MarksheetTemplate({ record, innerRef }) {
  if (!record || !record.result) return null;

  const { result, studentName, rollNumber, board, className, stream, schoolName, term, timestamp } = record;
  const boardInfo = BOARDS_DATA[board] || BOARDS_DATA.cbse;
  const formattedDate = new Date(timestamp || Date.now()).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  return (
    <div
      ref={innerRef}
      className="marksheet-container bg-white text-slate-900 p-8 sm:p-10 max-w-[820px] mx-auto border-4 border-double border-slate-800 rounded-none shadow-2xl relative select-text"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Decorative Corner Ornaments */}
      <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-slate-800" />
      <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-slate-800" />
      <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-slate-800" />
      <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-slate-800" />

      {/* Watermark Logo in Background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
        <GraduationCap className="w-[450px] h-[450px] text-slate-900" />
      </div>

      <div className="relative z-10 space-y-6">
        
        {/* Header Institution / Board Header */}
        <div className="text-center space-y-1.5 border-b-2 border-slate-800 pb-5">
          <div className="flex items-center justify-center gap-3 mb-1">
            <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-xl shadow">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black uppercase tracking-wider text-slate-900">
                {boardInfo.fullName}
              </h1>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-600">
                Official Statement of Marks & Academic Performance Record
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Academic Session: {term || "Annual Examination 2026"} • Evaluation Standard: {boardInfo.name}
          </p>
        </div>

        {/* Student & School Details Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-slate-50 border border-slate-300 text-xs">
          <div>
            <span className="text-slate-500 font-semibold block text-[10px] uppercase">Candidate Name:</span>
            <span className="font-extrabold text-sm text-slate-900">{studentName || "Candidate"}</span>
          </div>
          <div>
            <span className="text-slate-500 font-semibold block text-[10px] uppercase">Roll / Reg Number:</span>
            <span className="font-mono font-bold text-sm text-slate-900">{rollNumber || "N/A"}</span>
          </div>
          <div>
            <span className="text-slate-500 font-semibold block text-[10px] uppercase">Class & Stream:</span>
            <span className="font-bold text-slate-900">
              {className} {stream && stream !== "general" ? `(${stream.toUpperCase()})` : ""}
            </span>
          </div>
          <div className="col-span-2">
            <span className="text-slate-500 font-semibold block text-[10px] uppercase">Institution / School:</span>
            <span className="font-bold text-slate-900">{schoolName || "Accredited Academic Institution"}</span>
          </div>
          <div>
            <span className="text-slate-500 font-semibold block text-[10px] uppercase">Date of Generation:</span>
            <span className="font-medium text-slate-800">{formattedDate}</span>
          </div>
        </div>

        {/* Academic Marks Ledger Table */}
        <div className="space-y-1">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Scholastic Performance Evaluation
          </h3>
          <table className="w-full text-left text-xs border border-slate-300 border-collapse">
            <thead>
              <tr className="bg-slate-200 text-slate-800 font-black text-[11px] uppercase tracking-wider border-b border-slate-300">
                <th className="p-2 border-r border-slate-300 text-center w-10">#</th>
                <th className="p-2 border-r border-slate-300">Subject Name</th>
                <th className="p-2 border-r border-slate-300 text-center w-16">Code</th>
                <th className="p-2 border-r border-slate-300 text-center w-16">Max</th>
                <th className="p-2 border-r border-slate-300 text-center w-16">Pass</th>
                <th className="p-2 border-r border-slate-300 text-center w-20">Obtained</th>
                <th className="p-2 border-r border-slate-300 text-center w-16">Grade</th>
                <th className="p-2 text-center w-20">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {result.subjectResults.map((subj, idx) => (
                <tr key={subj.id || idx} className="hover:bg-slate-50">
                  <td className="p-2 border-r border-slate-300 text-center font-mono text-slate-500">{idx + 1}</td>
                  <td className="p-2 border-r border-slate-300 font-bold text-slate-900">
                    {subj.name}
                    {subj.category && <span className="text-[9px] text-slate-500 font-normal ml-1.5">({subj.category})</span>}
                  </td>
                  <td className="p-2 border-r border-slate-300 text-center font-mono text-slate-600">{subj.code || "-"}</td>
                  <td className="p-2 border-r border-slate-300 text-center font-mono">{subj.maxMarks}</td>
                  <td className="p-2 border-r border-slate-300 text-center font-mono">{subj.passMarks}</td>
                  <td className="p-2 border-r border-slate-300 text-center font-mono font-extrabold text-sm text-slate-900">{subj.obtained}</td>
                  <td className="p-2 border-r border-slate-300 text-center font-black text-xs text-slate-800">{subj.grade}</td>
                  <td className="p-2 text-center font-bold text-[11px]">
                    <span className={subj.isPassed ? "text-emerald-700" : "text-rose-700"}>
                      {subj.isPassed ? "PASSED" : "FAILED"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-slate-100 font-extrabold border-t-2 border-slate-400">
                <td colSpan={3} className="p-2.5 border-r border-slate-300 uppercase tracking-wide text-slate-900">
                  Grand Total & Result Summary
                </td>
                <td className="p-2.5 border-r border-slate-300 text-center font-mono text-slate-900">{result.totalMax}</td>
                <td className="p-2.5 border-r border-slate-300 text-center text-slate-500">-</td>
                <td className="p-2.5 border-r border-slate-300 text-center font-mono text-base text-slate-900">{result.totalObtained}</td>
                <td className="p-2.5 border-r border-slate-300 text-center font-black text-sm text-slate-900">{result.overallGrade}</td>
                <td className="p-2.5 text-center font-black text-xs text-emerald-800">{result.status}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Performance Metrics Summary Ribbon */}
        <div className="grid grid-cols-4 gap-2 p-3 bg-slate-900 text-white rounded text-center">
          <div>
            <span className="text-[10px] text-slate-400 block uppercase">Overall Percentage</span>
            <span className="text-lg font-black font-mono text-emerald-400">{result.overallPercentage}%</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase">Cumulative CGPA</span>
            <span className="text-lg font-black font-mono text-cyan-300">{result.cgpa} / 10.0</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase">Overall Grade</span>
            <span className="text-lg font-black text-amber-300">{result.overallGrade}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase">Final Status</span>
            <span className="text-sm font-black text-emerald-300">{result.statusText}</span>
          </div>
        </div>

        {/* Remarks & Authentication Footer */}
        <div className="pt-4 grid grid-cols-3 gap-4 items-end border-t border-slate-300 text-xs">
          
          {/* Verification QR / Security Seal */}
          <div className="space-y-1">
            <div className="flex items-center gap-2 p-2 border border-slate-300 rounded bg-slate-50">
              <div className="w-12 h-12 bg-slate-900 text-white flex items-center justify-center text-[10px] font-mono font-bold leading-tight text-center p-1 rounded">
                SECURE RECORD
              </div>
              <div className="text-[9px] text-slate-600">
                <p className="font-bold text-slate-800">Doc ID: {record.id}</p>
                <p>Digital verification ready</p>
                <p className="text-emerald-700 font-semibold">Status: Authenticated</p>
              </div>
            </div>
          </div>

          {/* Academic Controller Signature */}
          <div className="text-center space-y-1">
            <div className="h-10 flex items-end justify-center">
              <span className="font-serif italic text-sm text-slate-700 font-bold tracking-wider">
                Dr. A. K. Sundaram
              </span>
            </div>
            <div className="border-t border-slate-400 pt-1">
              <p className="text-[10px] font-bold uppercase text-slate-800">Controller of Examinations</p>
            </div>
          </div>

          {/* Principal / Head Signature */}
          <div className="text-center space-y-1">
            <div className="h-10 flex items-end justify-center">
              <span className="font-serif italic text-sm text-slate-700 font-bold tracking-wider">
                Prof. M. R. Varma
              </span>
            </div>
            <div className="border-t border-slate-400 pt-1">
              <p className="text-[10px] font-bold uppercase text-slate-800">Principal / Head of Institution</p>
            </div>
          </div>

        </div>

        {/* Small Disclaimer Footer */}
        <div className="text-center text-[9px] text-slate-400 border-t border-slate-200 pt-2">
          This digital marksheet statement is generated via Smart Grade Calculator. For official board endorsements, contact the regional examination division.
        </div>

      </div>
    </div>
  );
}

export default MarksheetTemplate;
