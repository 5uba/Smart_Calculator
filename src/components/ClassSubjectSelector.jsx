import React, { useState } from "react";
import { 
  BookOpen, 
  Check, 
  Plus, 
  Search, 
  SlidersHorizontal, 
  Sparkles, 
  Layers,
  HelpCircle,
  X,
  Trash2,
  Tag,
  PlusCircle,
  GraduationCap
} from "lucide-react";
import { BOARDS_DATA } from "../data/boardsData";

const COMMON_SUBJECT_SUGGESTIONS = [
  { name: "Physical Education", code: "048", max: 100, cat: "Elective" },
  { name: "Informatics Practices (IP)", code: "065", max: 100, cat: "Elective" },
  { name: "Biotechnology", code: "045", max: 100, cat: "Core" },
  { name: "Psychology", code: "037", max: 100, cat: "Elective" },
  { name: "Business Mathematics", code: "BM-10", max: 100, cat: "Core" },
  { name: "Statistics", code: "STAT-01", max: 100, cat: "Elective" },
  { name: "French / German", code: "LAN-FR", max: 100, cat: "Language" },
  { name: "Tamil / Regional Language", code: "LAN-01", max: 100, cat: "Language" },
  { name: "Music / Fine Arts", code: "ART-01", max: 100, cat: "Elective" },
  { name: "Home Science", code: "HS-01", max: 100, cat: "Elective" },
  { name: "Artificial Intelligence", code: "AI-417", max: 100, cat: "Elective" },
  { name: "Entrepreneurship", code: "066", max: 100, cat: "Elective" }
];

function ClassSubjectSelector({
  selectedBoard,
  selectedClass,
  onSelectClass,
  selectedStream,
  onSelectStream,
  availableSubjects,
  selectedSubjectIds,
  onToggleSubject,
  onSelectAllSubjects,
  onSelectCoreSubjects,
  onAddCustomSubject,
  onRemoveCustomSubject
}) {
  const boardConfig = BOARDS_DATA[selectedBoard] || BOARDS_DATA.cbse;
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [customSubjectName, setCustomSubjectName] = useState("");
  const [customSubjectCode, setCustomSubjectCode] = useState("");
  const [customMaxMarks, setCustomMaxMarks] = useState("100");
  const [customCategory, setCustomCategory] = useState("Elective");

  const isSeniorClass = selectedClass === "class-11" || selectedClass === "class-12";
  const availableStreams = boardConfig.streams.filter((st) => st.forClasses.includes(selectedClass));

  const filteredSubjects = availableSubjects.filter((subj) =>
    subj.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (subj.code && subj.code.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleApplySuggestion = (sug) => {
    setCustomSubjectName(sug.name);
    setCustomSubjectCode(sug.code);
    setCustomMaxMarks(String(sug.max));
    setCustomCategory(sug.cat);
  };

  const handleCreateCustomSubject = (e) => {
    e.preventDefault();
    if (!customSubjectName.trim()) return;

    const max = Number(customMaxMarks) || 100;
    const newSubj = {
      id: `custom-${Date.now()}`,
      name: customSubjectName.trim(),
      code: customSubjectCode.trim() || `CUS-${Math.floor(100 + Math.random() * 900)}`,
      maxMarks: max,
      passMarks: Math.ceil((max * (boardConfig.passingPercentage || 33)) / 100),
      category: customCategory,
      isCustom: true
    };

    if (onAddCustomSubject) {
      onAddCustomSubject(newSubj);
    }
    setCustomSubjectName("");
    setCustomSubjectCode("");
    setCustomMaxMarks("100");
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Step 2 Header: Class & Stream */}
      <div className="space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-xs font-extrabold">
              2
            </span>
            Choose Class & Academic Stream Group
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Subject catalogues automatically adapt based on your chosen class level and specialization group (Bio-Maths, CS, Pure Science, Commerce, Accountancy, Arts).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Class Selector Dropdown */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Academic Class / Standard
            </label>
            <div className="relative">
              <select
                value={selectedClass}
                onChange={(e) => onSelectClass(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none shadow-sm cursor-pointer"
              >
                {boardConfig.classes.map((cls) => (
                  <option key={cls.id} value={cls.id}>
                    {cls.name} ({cls.group})
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500 dark:text-slate-400">
                <Layers className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Stream Selector (Active for Senior Secondary 11th & 12th) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                {isSeniorClass ? "Academic Stream / Group" : "Curriculum Track"}
              </label>
              {isSeniorClass && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                  {availableStreams.length} Groups Available
                </span>
              )}
            </div>
            <div className="relative">
              <select
                value={selectedStream}
                onChange={(e) => onSelectStream(e.target.value)}
                disabled={!isSeniorClass && availableStreams.length <= 1}
                className={`w-full px-4 py-3 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none shadow-sm ${
                  !isSeniorClass && availableStreams.length <= 1
                    ? "bg-slate-100 dark:bg-slate-800/50 text-slate-400 dark:text-slate-500 border-slate-200 dark:border-slate-800 cursor-not-allowed"
                    : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white cursor-pointer"
                }`}
              >
                {availableStreams.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500 dark:text-slate-400">
                <SlidersHorizontal className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Senior Secondary Quick Stream Pills */}
        {isSeniorClass && (
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/60 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                Quick Switch 11th & 12th Groups:
              </span>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              {availableStreams.map((st) => {
                const isSelected = selectedStream === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => onSelectStream(st.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                      isSelected
                        ? "bg-emerald-600 text-white shadow-sm shadow-emerald-600/30 scale-102"
                        : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-emerald-400"
                    }`}
                  >
                    {st.name.split("(")[0].trim()}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Step 3 Header: Subject Selection with Checkboxes */}
      <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-xs font-extrabold">
                3
              </span>
              Select Subjects ({selectedSubjectIds.length} chosen)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Select or deselect subjects with checkboxes, or click <strong>Add Subject Manually</strong> to add any custom subject.
            </p>
          </div>

          {/* Action Quick Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={onSelectAllSubjects}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
            >
              Select All
            </button>
            <button
              type="button"
              onClick={onSelectCoreSubjects}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-700 dark:text-emerald-300 transition-colors"
            >
              Select Core Recommended
            </button>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm hover:from-emerald-500 hover:to-teal-500 transition-all hover:scale-102 active:scale-98"
            >
              <PlusCircle className="w-4 h-4" />
              <span>+ Add Subject Manually</span>
            </button>
          </div>
        </div>

        {/* Search filter for subjects */}
        {availableSubjects.length > 5 && (
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search subject by name or code..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        )}

        {/* Subject Checkbox Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-80 overflow-y-auto p-1">
          {filteredSubjects.map((subj) => {
            const isChecked = selectedSubjectIds.includes(subj.id);

            return (
              <div
                key={subj.id}
                onClick={() => onToggleSubject(subj.id)}
                className={`group relative flex items-start gap-3 p-3 rounded-xl border cursor-pointer select-none transition-all duration-200 ${
                  isChecked
                    ? "bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-400 dark:border-emerald-700 shadow-sm"
                    : "bg-white dark:bg-slate-800/70 border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600"
                }`}
              >
                <div
                  className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center transition-all ${
                    isChecked
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700"
                  }`}
                >
                  {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>

                <div className="flex-1 min-w-0 pr-4">
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {subj.name}
                    </span>
                    {subj.code && (
                      <span className="text-[10px] font-mono font-medium px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 shrink-0">
                        {subj.code}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <span>Max: {subj.maxMarks || 100}</span>
                    <span>•</span>
                    <span className={`font-medium ${
                      subj.category === "Language"
                        ? "text-blue-600 dark:text-blue-400"
                        : subj.category === "Core"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-purple-600 dark:text-purple-400"
                    }`}>
                      {subj.category || "General"}
                    </span>
                    {subj.isCustom && (
                      <span className="px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300 text-[9px] font-bold">
                        User Added
                      </span>
                    )}
                  </div>
                </div>

                {/* Remove custom subject button */}
                {subj.isCustom && onRemoveCustomSubject && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveCustomSubject(subj.id);
                    }}
                    title="Remove custom subject"
                    className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}

          {/* Quick inline "+ Add Custom Subject" card */}
          <div
            onClick={() => setShowAddModal(true)}
            className="flex items-center justify-center gap-2 p-3 rounded-xl border border-dashed border-emerald-400/80 dark:border-emerald-600/60 bg-emerald-50/40 dark:bg-emerald-950/20 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 cursor-pointer transition-all hover:scale-101 select-none min-h-[64px]"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="text-xs font-bold">+ Add Custom Subject</span>
          </div>
        </div>

        {filteredSubjects.length === 0 && (
          <p className="text-xs text-center py-6 text-slate-500 dark:text-slate-400">
            No subjects match "{searchTerm}". Try a different keyword or click "+ Add Subject Manually" to create one.
          </p>
        )}
      </div>

      {/* Add Custom Subject Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  Add Custom Subject Manually
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Enter your subject specifications or pick from popular elective suggestions below.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Popular Suggestions */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Tag className="w-3 h-3 text-emerald-600" />
                Popular Elective & Additional Subjects (Click to Autofill):
              </label>
              <div className="flex items-center gap-1.5 flex-wrap max-h-24 overflow-y-auto p-1 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                {COMMON_SUBJECT_SUGGESTIONS.map((sug) => (
                  <button
                    key={sug.name}
                    type="button"
                    onClick={() => handleApplySuggestion(sug)}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-emerald-50 hover:text-emerald-700 dark:hover:bg-emerald-950 dark:hover:text-emerald-300 border border-slate-200 dark:border-slate-600 transition-all"
                  >
                    + {sug.name}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleCreateCustomSubject} className="space-y-4 pt-1">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Subject Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Physical Education, Biotechnology, French"
                  value={customSubjectName}
                  onChange={(e) => setCustomSubjectName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none placeholder-slate-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Subject Code (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 048, PE-101"
                    value={customSubjectCode}
                    onChange={(e) => setCustomSubjectCode(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none placeholder-slate-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Max Marks
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="500"
                    value={customMaxMarks}
                    onChange={(e) => setCustomMaxMarks(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Subject Category
                </label>
                <select
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none cursor-pointer"
                >
                  <option value="Core">Core Subject</option>
                  <option value="Language">Language / Second Language</option>
                  <option value="Elective">Elective / Optional Subject</option>
                  <option value="Vocational">Vocational / Skill Subject</option>
                  <option value="Practical">Practical / Internal Assessment</option>
                </select>
              </div>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-bold rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md shadow-emerald-500/25 transition-all hover:scale-102 active:scale-98"
                >
                  Add to Subject List
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default ClassSubjectSelector;
