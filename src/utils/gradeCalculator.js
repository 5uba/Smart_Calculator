import { BOARDS_DATA } from "../data/boardsData";

/**
 * Calculates complete student performance, grades, pass status, and analytics.
 * 
 * @param {Object} params
 * @param {string} params.board - Board ID ('cbse', 'state_board', 'icse', 'matriculation')
 * @param {Array} params.subjects - Array of subject objects with marks
 *   Each subject: { id, name, code, obtained, maxMarks, passMarks, isPractical, theoryMarks, practicalMarks }
 * @returns {Object} Comprehensive calculation result
 */
export function calculateStudentResult({ board = "cbse", subjects = [] }) {
  const boardConfig = BOARDS_DATA[board] || BOARDS_DATA.cbse;
  const boardPassingPct = boardConfig.passingPercentage || 33;

  if (!subjects || subjects.length === 0) {
    return null;
  }

  let totalObtained = 0;
  let totalMax = 0;
  let subjectResults = [];
  let failedSubjects = [];

  subjects.forEach((subj) => {
    const max = Number(subj.maxMarks) > 0 ? Number(subj.maxMarks) : 100;
    const obtained = Math.max(0, Math.min(max, Number(subj.obtained) || 0));
    const passThreshold = Number(subj.passMarks) || Math.ceil((max * boardPassingPct) / 100);
    const percentage = Number(((obtained / max) * 100).toFixed(2));
    const isPassed = obtained >= passThreshold;

    // Calculate individual subject grade
    const subjectGradeObj = getGradeForPercentage(percentage, boardConfig.gradingScale);

    if (!isPassed) {
      failedSubjects.push({
        id: subj.id,
        name: subj.name,
        obtained,
        max,
        passThreshold,
        deficit: passThreshold - obtained
      });
    }

    totalObtained += obtained;
    totalMax += max;

    subjectResults.push({
      ...subj,
      obtained,
      maxMarks: max,
      passMarks: passThreshold,
      percentage,
      isPassed,
      grade: subjectGradeObj.grade,
      gradePoint: subjectGradeObj.point,
      remark: subjectGradeObj.remark
    });
  });

  const overallPercentage = totalMax > 0 ? Number(((totalObtained / totalMax) * 100).toFixed(2)) : 0;
  const overallGradeObj = getGradeForPercentage(overallPercentage, boardConfig.gradingScale);

  // Calculate CGPA (Average of Grade Points on a 10-point scale)
  const totalGradePoints = subjectResults.reduce((sum, s) => sum + (s.gradePoint || 0), 0);
  const cgpa = subjectResults.length > 0 ? Number((totalGradePoints / subjectResults.length).toFixed(2)) : 0;
  
  // US 4.0 GPA equivalent
  const gpa4 = Number(((overallPercentage / 100) * 4.0).toFixed(2));

  // Determine Pass / Fail / Compartment / Distinction
  let status = "PASS";
  let statusText = "Passed Successfully";
  let statusColor = "emerald";

  if (failedSubjects.length === 0) {
    if (overallPercentage >= 75) {
      status = "DISTINCTION";
      statusText = "Passed with Distinction";
      statusColor = "emerald";
    } else if (overallPercentage >= 60) {
      status = "FIRST CLASS";
      statusText = "Passed in First Class";
      statusColor = "blue";
    } else {
      status = "PASS";
      statusText = "Passed";
      statusColor = "teal";
    }
  } else if (failedSubjects.length === 1 && subjectResults.length >= 5) {
    status = "COMPARTMENT";
    statusText = "Eligible for Compartment / Supplementary";
    statusColor = "amber";
  } else {
    status = "FAIL";
    statusText = `Failed in ${failedSubjects.length} Subject${failedSubjects.length > 1 ? "s" : ""}`;
    statusColor = "rose";
  }

  // Find Highest and Lowest scoring subjects
  const sortedByScore = [...subjectResults].sort((a, b) => b.percentage - a.percentage);
  const highestSubject = sortedByScore[0] || null;
  const lowestSubject = sortedByScore[sortedByScore.length - 1] || null;

  // Strength & Improvement categorisation
  const strengths = subjectResults.filter((s) => s.percentage >= 80);
  const improvements = subjectResults.filter((s) => s.percentage < 60);

  // Performance Remarks
  let performanceRemark = "";
  if (overallPercentage >= 90) {
    performanceRemark = "Outstanding Academic Excellence! Consistently high performance across all subjects. Keep up the brilliant work! 🌟";
  } else if (overallPercentage >= 80) {
    performanceRemark = "Very Good Performance! Shows strong subject conceptual understanding with slight room for top-tier perfection. 🎯";
  } else if (overallPercentage >= 70) {
    performanceRemark = "Good Job! Solid foundation with potential to achieve distinction by strengthening weaker topics. 📈";
  } else if (overallPercentage >= 55) {
    performanceRemark = "Satisfactory Progress. Consistent practice and targeted focus on difficult subjects will boost future scores. 💡";
  } else if (overallPercentage >= boardPassingPct) {
    performanceRemark = "Passed. Need to dedicate structured study schedules for core improvement in upcoming semesters. ⚠️";
  } else {
    performanceRemark = "Needs Significant Improvement. Review fundamental concepts and take remedial practice tests. 🔄";
  }

  return {
    boardId: board,
    boardName: boardConfig.name,
    boardFullName: boardConfig.fullName,
    totalObtained,
    totalMax,
    overallPercentage,
    overallGrade: overallGradeObj.grade,
    gradePoint: overallGradeObj.point,
    gradeRemark: overallGradeObj.remark,
    cgpa,
    gpa4,
    status,
    statusText,
    statusColor,
    isPassed: failedSubjects.length === 0,
    failedCount: failedSubjects.length,
    failedSubjects,
    subjectResults,
    highestSubject,
    lowestSubject,
    strengths,
    improvements,
    performanceRemark
  };
}

/**
 * Maps percentage to grading scale
 */
function getGradeForPercentage(percentage, scale = []) {
  if (!scale || scale.length === 0) {
    if (percentage >= 90) return { grade: "A+", point: 10, remark: "Outstanding" };
    if (percentage >= 80) return { grade: "A", point: 9, remark: "Excellent" };
    if (percentage >= 70) return { grade: "B", point: 8, remark: "Very Good" };
    if (percentage >= 60) return { grade: "C", point: 7, remark: "Good" };
    if (percentage >= 50) return { grade: "D", point: 6, remark: "Average" };
    if (percentage >= 35) return { grade: "E", point: 5, remark: "Pass" };
    return { grade: "F", point: 0, remark: "Fail" };
  }

  for (const item of scale) {
    if (percentage >= item.min && percentage <= item.max) {
      return item;
    }
  }

  // Fallback to lowest in scale
  return scale[scale.length - 1] || { grade: "F", point: 0, remark: "Needs Improvement" };
}

/**
 * Returns color tokens according to grade
 */
export function getGradeBadgeColor(grade) {
  const g = String(grade).toUpperCase();
  if (g.includes("A1") || g === "O" || g === "A+" || g.includes("GRADE 1") || g.includes("GRADE 2")) {
    return "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30";
  }
  if (g.includes("A2") || g === "A" || g.includes("GRADE 3")) {
    return "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30";
  }
  if (g.includes("B") || g.includes("GRADE 4") || g.includes("GRADE 5")) {
    return "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30";
  }
  if (g.includes("C") || g.includes("GRADE 6") || g.includes("GRADE 7")) {
    return "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30";
  }
  if (g.includes("D")) {
    return "bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/30";
  }
  return "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30";
}
