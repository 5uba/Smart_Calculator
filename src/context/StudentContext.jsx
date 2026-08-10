import React, { createContext, useContext, useState, useEffect } from "react";
import { SAMPLE_STUDENTS } from "../data/boardsData";
import { calculateStudentResult } from "../utils/gradeCalculator";

const StudentContext = createContext();

const STORAGE_KEY = "smart_grade_records_v2";

export const StudentProvider = ({ children }) => {
  const [records, setRecords] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Error reading localStorage", e);
    }
    
    // Seed with realistic demo records so user sees dynamic data immediately
    const seeded = SAMPLE_STUDENTS.map((sample, idx) => {
      const subjectArray = Object.entries(sample.marks).map(([id, val]) => ({
        id,
        name: id.toUpperCase(),
        code: id,
        obtained: val.obtained,
        maxMarks: val.max,
        category: "Core"
      }));
      const calc = calculateStudentResult({ board: sample.board, subjects: subjectArray });
      return {
        id: `record-seed-${idx + 1}`,
        studentName: sample.name,
        rollNumber: sample.rollNumber,
        board: sample.board,
        className: sample.className,
        stream: sample.stream,
        schoolName: sample.schoolName,
        term: sample.term,
        timestamp: new Date(Date.now() - (idx + 1) * 86400000).toISOString(),
        subjects: subjectArray,
        result: calc
      };
    });
    return seeded;
  });

  const [activeRecordForModal, setActiveRecordForModal] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (e) {
      console.error("Error saving to localStorage", e);
    }
  }, [records]);

  // Add or update record
  const saveRecord = (recordData) => {
    const newRecord = {
      ...recordData,
      id: recordData.id || `record-${Date.now()}`,
      timestamp: recordData.timestamp || new Date().toISOString()
    };

    setRecords((prev) => {
      const existingIdx = prev.findIndex((r) => r.id === newRecord.id);
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = newRecord;
        return updated;
      }
      return [newRecord, ...prev];
    });

    return newRecord;
  };

  // Delete record
  const deleteRecord = (id) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  // Clear all records
  const clearAllRecords = () => {
    setRecords([]);
  };

  // Export records to JSON file
  const exportRecordsJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(records, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `smart_grade_records_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import records from JSON
  const importRecordsJSON = (jsonString) => {
    try {
      const parsed = JSON.parse(jsonString);
      if (Array.isArray(parsed)) {
        setRecords(parsed);
        return { success: true, count: parsed.length };
      }
      return { success: false, error: "Invalid format: Expected array of records" };
    } catch (e) {
      return { success: false, error: e.message };
    }
  };

  return (
    <StudentContext.Provider
      value={{
        records,
        saveRecord,
        deleteRecord,
        clearAllRecords,
        exportRecordsJSON,
        importRecordsJSON,
        activeRecordForModal,
        setActiveRecordForModal
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};

export const useStudentRecords = () => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error("useStudentRecords must be used within a StudentProvider");
  }
  return context;
};
