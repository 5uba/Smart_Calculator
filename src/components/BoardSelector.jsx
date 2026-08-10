import React from "react";
import { CheckCircle2, Award, Shield, BookOpen, GraduationCap } from "lucide-react";
import { BOARDS_DATA } from "../data/boardsData";

const BOARD_ICONS = {
  cbse: Award,
  state_board: GraduationCap,
  icse: BookOpen,
  matriculation: Shield
};

function BoardSelector({ selectedBoard, onSelectBoard }) {
  const boards = Object.values(BOARDS_DATA);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-xs font-extrabold">
              1
            </span>
            Select Educational Board
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Choose the examination curriculum to load matching subjects and grading rules.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {boards.map((board) => {
          const isSelected = selectedBoard === board.id;
          const Icon = BOARD_ICONS[board.id] || Award;

          return (
            <button
              key={board.id}
              type="button"
              onClick={() => onSelectBoard(board.id)}
              className={`relative text-left p-4 rounded-2xl transition-all duration-300 group focus:outline-none ${
                isSelected
                  ? "bg-gradient-to-b from-white to-emerald-50/40 dark:from-slate-800 dark:to-emerald-950/20 ring-2 ring-emerald-500 dark:ring-emerald-400 shadow-lg shadow-emerald-500/10 scale-[1.02]"
                  : "bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700/70 hover:border-slate-300 dark:hover:border-slate-600 shadow-sm"
              }`}
            >
              {isSelected && (
                <div className="absolute top-3 right-3 text-emerald-600 dark:text-emerald-400 animate-in zoom-in-50 duration-200">
                  <CheckCircle2 className="w-5 h-5 fill-emerald-100 dark:fill-emerald-950" />
                </div>
              )}

              <div className="flex items-center gap-3 mb-3">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${board.logoColor} text-white shadow-md shadow-emerald-900/10 group-hover:scale-105 transition-transform duration-200`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-extrabold text-base text-slate-900 dark:text-white block">
                    {board.name}
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    Min Pass: {board.passingPercentage}%
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed mb-3">
                {board.fullName}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700/60 text-[11px]">
                <span className="text-slate-500 dark:text-slate-400 font-medium">
                  Grading Standard
                </span>
                <span className="font-bold text-slate-700 dark:text-slate-200">
                  {board.id === "cbse" ? "9-Point A1-E2" : board.id === "icse" ? "Point 1 to 9" : "Letter & Honors"}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default BoardSelector;
