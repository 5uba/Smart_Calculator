import React, { useState, useEffect, useMemo, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { 
  Calculator, 
  Sparkles, 
  Bookmark, 
  ArrowDown, 
  Layers, 
  CheckCircle2,
  Download,
  RotateCcw
} from "lucide-react";
import { BOARDS_DATA } from "../data/boardsData";
import { calculateStudentResult } from "../utils/gradeCalculator";
import { useStudentRecords } from "../context/StudentContext";
import { useAuth } from "../context/AuthContext";
import BoardSelector from "../components/BoardSelector";
import ClassSubjectSelector from "../components/ClassSubjectSelector";
import MarksInputForm from "../components/MarksInputForm";
import ResultCard from "../components/ResultCard";
import PerformanceChart from "../components/PerformanceChart";
import MarksheetModal from "../components/MarksheetModal";

function GradeCalculator() {
  const [searchParams] = useSearchParams();
  const { saveRecord } = useStudentRecords();
  const { user } = useAuth();
  const resultsRef = useRef(null);

  // 1. Board state
  const initialBoard = searchParams.get("board") || user?.board || "cbse";
  const [selectedBoard, setSelectedBoard] = useState(BOARDS_DATA[initialBoard] ? initialBoard : "cbse");

  // 2. Class & Stream state
  const [selectedClass, setSelectedClass] = useState(user?.className || "class-10");
  const [selectedStream, setSelectedStream] = useState(user?.stream || "general");

  // 3. Custom added subjects state
  const [customSubjects, setCustomSubjects] = useState([]);

  // 4. Selected subject IDs
  const [selectedSubjectIds, setSelectedSubjectIds] = useState([]);

  // 5. Marks map: { subjectId: "marksStr" }
  const [marksMap, setMarksMap] = useState({});

  // 6. Student Profile Details
  const [studentDetails, setStudentDetails] = useState({
    name: user?.name || "",
    rollNumber: user?.rollNumber || "",
    schoolName: user?.schoolName || "",
    term: "Annual Board Examination 2026"
  });

  // Sync if user logs in or profile updates
  useEffect(() => {
    if (user) {
      setStudentDetails((prev) => ({
        ...prev,
        name: prev.name || user.name || "",
        rollNumber: prev.rollNumber || user.rollNumber || "",
        schoolName: prev.schoolName || user.schoolName || ""
      }));
      if (user.board && BOARDS_DATA[user.board]) {
        setSelectedBoard(user.board);
      }
      if (user.className) {
        setSelectedClass(user.className);
      }
      if (user.stream) {
        setSelectedStream(user.stream);
      }
    }
  }, [user]);

  // 7. Computed Result state
  const [calculatedResult, setCalculatedResult] = useState(null);

  // 8. Marksheet modal state
  const [isMarksheetModalOpen, setIsMarksheetModalOpen] = useState(false);

  // Board config
  const boardConfig = BOARDS_DATA[selectedBoard] || BOARDS_DATA.cbse;

  // Resolve available subjects dynamically based on Board + Class + Stream
  const availableSubjects = useMemo(() => {
    let key = "secondary";
    const clsNum = selectedClass.replace("class-", "");
    const num = parseInt(clsNum, 10);

    if (num <= 5) {
      key = "primary";
    } else if (num <= 8) {
      key = "middle";
    } else if (num <= 10) {
      key = "secondary";
    } else {
      // Senior secondary: use stream
      key = `senior-${selectedStream}`;
    }

    const defaultList = boardConfig.subjectsByClass[key] || boardConfig.subjectsByClass["secondary"] || [];
    return [...defaultList, ...customSubjects];
  }, [selectedBoard, selectedClass, selectedStream, customSubjects, boardConfig]);

  // Set default selected subjects when availableSubjects changes
  useEffect(() => {
    const defaultIds = availableSubjects
      .filter((s) => s.defaultSelected !== false)
      .map((s) => s.id);
    setSelectedSubjectIds(defaultIds);
    
    // Clear calculated result on major config change
    setCalculatedResult(null);
  }, [selectedBoard, selectedClass, selectedStream]);

  // Handle board change
  const handleSelectBoard = (boardId) => {
    setSelectedBoard(boardId);
  };

  // Handle class change
  const handleSelectClass = (clsId) => {
    setSelectedClass(clsId);
    if (clsId === "class-11" || clsId === "class-12") {
      setSelectedStream("bio-maths");
    } else {
      setSelectedStream("general");
    }
  };

  // Subject toggle
  const handleToggleSubject = (subjectId) => {
    setSelectedSubjectIds((prev) =>
      prev.includes(subjectId) ? prev.filter((id) => id !== subjectId) : [...prev, subjectId]
    );
  };

  const handleSelectAll = () => {
    setSelectedSubjectIds(availableSubjects.map((s) => s.id));
  };

  const handleSelectCore = () => {
    const coreIds = availableSubjects
      .filter((s) => s.category === "Core" || s.category === "Language")
      .map((s) => s.id);
    setSelectedSubjectIds(coreIds);
  };

  const handleAddCustomSubject = (newSubject) => {
    setCustomSubjects((prev) => [...prev, newSubject]);
    setSelectedSubjectIds((prev) => [...prev, newSubject.id]);
  };

  const handleRemoveCustomSubject = (subjectId) => {
    setCustomSubjects((prev) => prev.filter((s) => s.id !== subjectId));
    setSelectedSubjectIds((prev) => prev.filter((id) => id !== subjectId));
    setMarksMap((prev) => {
      const copy = { ...prev };
      delete copy[subjectId];
      return copy;
    });
  };

  // Student Details update
  const handleUpdateStudentDetails = (field, value) => {
    setStudentDetails((prev) => ({ ...prev, [field]: value }));
  };

  // Marks update
  const handleUpdateMarks = (subjectId, value) => {
    setMarksMap((prev) => ({ ...prev, [subjectId]: value }));
  };

  // Selected subjects objects with marks
  const activeSelectedSubjects = useMemo(() => {
    return availableSubjects.filter((s) => selectedSubjectIds.includes(s.id));
  }, [availableSubjects, selectedSubjectIds]);

  // Load sample presets
  const handleLoadPreset = (presetType) => {
    const newMarks = {};
    activeSelectedSubjects.forEach((subj, idx) => {
      const max = subj.maxMarks || 100;
      if (presetType === "topper") {
        const scores = [98, 95, 96, 99, 94, 97, 92];
        newMarks[subj.id] = String(Math.min(max, Math.round((scores[idx % scores.length] / 100) * max)));
      } else if (presetType === "average") {
        const scores = [78, 82, 74, 85, 70, 76, 80];
        newMarks[subj.id] = String(Math.min(max, Math.round((scores[idx % scores.length] / 100) * max)));
      } else if (presetType === "marginal") {
        const passPct = boardConfig.passingPercentage || 33;
        const scores = [passPct + 4, passPct + 2, passPct + 6, passPct + 1, passPct + 3];
        newMarks[subj.id] = String(Math.min(max, Math.round((scores[idx % scores.length] / 100) * max)));
      }
    });
    setMarksMap(newMarks);
    
    // Auto populate student details if empty
    if (!studentDetails.name) {
      setStudentDetails({
        name: presetType === "topper" ? "Trisha" : presetType === "average" ? "Karthik Rajan" : "Priya Nair",
        rollNumber: `2026-${selectedBoard.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
        schoolName: "National Academy of Senior Studies",
        term: "Annual Board Examination 2026"
      });
    }
  };

  // Reset all marks
  const handleReset = () => {
    setMarksMap({});
    setCalculatedResult(null);
  };

  // Perform Calculation
  const handleCalculate = () => {
    if (activeSelectedSubjects.length === 0) {
      alert("Please select at least 1 subject.");
      return;
    }

    const preparedSubjects = activeSelectedSubjects.map((subj) => ({
      ...subj,
      obtained: Number(marksMap[subj.id]) || 0
    }));

    const result = calculateStudentResult({
      board: selectedBoard,
      subjects: preparedSubjects
    });

    setCalculatedResult(result);

    // Auto scroll down to results
    setTimeout(() => {
      if (resultsRef.current) {
        resultsRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  // Save to Student Context records
  const handleSaveToHistory = () => {
    if (!calculatedResult) return;

    const currentClassName = boardConfig.classes.find((c) => c.id === selectedClass)?.name || selectedClass;

    const record = {
      id: `record-${Date.now()}`,
      studentName: studentDetails.name || "Student",
      rollNumber: studentDetails.rollNumber || `ROLL-${Date.now().toString().slice(-4)}`,
      board: selectedBoard,
      className: currentClassName,
      stream: selectedStream,
      schoolName: studentDetails.schoolName || "Accredited Academic School",
      term: studentDetails.term,
      timestamp: new Date().toISOString(),
      subjects: activeSelectedSubjects.map((s) => ({
        ...s,
        obtained: Number(marksMap[s.id]) || 0
      })),
      result: calculatedResult
    };

    saveRecord(record);
  };

  const currentClassObj = boardConfig.classes.find((c) => c.id === selectedClass);
  const currentClassName = currentClassObj?.name || selectedClass;

  const currentRecordForModal = {
    id: `calc-${Date.now()}`,
    studentName: studentDetails.name || "Student Candidate",
    rollNumber: studentDetails.rollNumber || "2026-EXAM",
    board: selectedBoard,
    className: currentClassName,
    stream: selectedStream,
    schoolName: studentDetails.schoolName || "Accredited School / College",
    term: studentDetails.term,
    timestamp: new Date().toISOString(),
    result: calculatedResult
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
              <Calculator className="w-5 h-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Smart Grade Calculator
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Dynamically configured for <strong>{boardConfig.fullName}</strong>. Select your syllabus and enter scores.
          </p>
        </div>

        {/* Board Badge */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Active Board:</span>
          <span className={`px-3 py-1 rounded-xl text-xs font-extrabold shadow-sm ${boardConfig.badgeColor}`}>
            {boardConfig.name} ({boardConfig.passingPercentage}% Pass Rule)
          </span>
        </div>
      </div>

      {/* Main Calculation Workflow Form Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xl space-y-8">
        
        {/* Step 1: Board Selection */}
        <BoardSelector
          selectedBoard={selectedBoard}
          onSelectBoard={handleSelectBoard}
        />

        {/* Step 2 & 3: Class, Stream & Dynamic Subject Checkboxes */}
        <ClassSubjectSelector
          selectedBoard={selectedBoard}
          selectedClass={selectedClass}
          onSelectClass={handleSelectClass}
          selectedStream={selectedStream}
          onSelectStream={setSelectedStream}
          availableSubjects={availableSubjects}
          selectedSubjectIds={selectedSubjectIds}
          onToggleSubject={handleToggleSubject}
          onSelectAllSubjects={handleSelectAll}
          onSelectCoreSubjects={handleSelectCore}
          onAddCustomSubject={handleAddCustomSubject}
          onRemoveCustomSubject={handleRemoveCustomSubject}
        />

        {/* Step 4: Dynamic Marks Input Fields */}
        <MarksInputForm
          studentDetails={studentDetails}
          onUpdateStudentDetails={handleUpdateStudentDetails}
          selectedSubjects={activeSelectedSubjects}
          marksMap={marksMap}
          onUpdateMarks={handleUpdateMarks}
          onCalculate={handleCalculate}
          onReset={handleReset}
          onLoadPreset={handleLoadPreset}
          passingPercentage={boardConfig.passingPercentage}
        />

      </div>

      {/* Results Section (Appears when calculated) */}
      {calculatedResult && (
        <div ref={resultsRef} className="space-y-8 pt-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-emerald-600 text-white font-bold">
              ✓
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                Evaluation Results & Marksheet
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Summary cards, subject performance breakdown, and official mark ledger
              </p>
            </div>
          </div>

          {/* Result Card */}
          <ResultCard
            result={calculatedResult}
            studentDetails={studentDetails}
            boardId={selectedBoard}
            className={currentClassName}
            stream={selectedStream}
            onSaveRecord={handleSaveToHistory}
            onOpenMarksheetModal={() => setIsMarksheetModalOpen(true)}
          />

          {/* Performance Chart Visualizer */}
          <PerformanceChart
            result={calculatedResult}
            boardPassingPercentage={boardConfig.passingPercentage}
          />
        </div>
      )}

      {/* Marksheet Preview & PDF Download Modal */}
      <MarksheetModal
        isOpen={isMarksheetModalOpen}
        onClose={() => setIsMarksheetModalOpen(false)}
        record={currentRecordForModal}
      />

    </div>
  );
}

export default GradeCalculator;