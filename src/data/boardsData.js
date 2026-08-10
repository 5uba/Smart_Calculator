export const BOARDS_DATA = {
  cbse: {
    id: "cbse",
    name: "CBSE",
    fullName: "Central Board of Secondary Education",
    logoColor: "from-blue-600 to-indigo-700",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
    description: "National board with standard 9-point positional grading (A1 to E2), 33% minimum passing marks, and CGPA scale.",
    passingPercentage: 33,
    gradingScale: [
      { grade: "A1", min: 91, max: 100, point: 10, remark: "Outstanding - Top 1/8th of passed candidates" },
      { grade: "A2", min: 81, max: 90, point: 9, remark: "Excellent - Next 1/8th of passed candidates" },
      { grade: "B1", min: 71, max: 80, point: 8, remark: "Very Good - Next 1/8th of passed candidates" },
      { grade: "B2", min: 61, max: 70, point: 7, remark: "Good - Next 1/8th of passed candidates" },
      { grade: "C1", min: 51, max: 60, point: 6, remark: "Fair - Next 1/8th of passed candidates" },
      { grade: "C2", min: 41, max: 50, point: 5, remark: "Average - Next 1/8th of passed candidates" },
      { grade: "D", min: 33, max: 40, point: 4, remark: "Marginal - Next 1/8th of passed candidates" },
      { grade: "E", min: 0, max: 32, point: 0, remark: "Needs Improvement / Essential Repeat" },
    ],
    classes: [
      { id: "class-1", name: "Class 1", group: "Primary" },
      { id: "class-2", name: "Class 2", group: "Primary" },
      { id: "class-3", name: "Class 3", group: "Primary" },
      { id: "class-4", name: "Class 4", group: "Primary" },
      { id: "class-5", name: "Class 5", group: "Primary" },
      { id: "class-6", name: "Class 6", group: "Middle" },
      { id: "class-7", name: "Class 7", group: "Middle" },
      { id: "class-8", name: "Class 8", group: "Middle" },
      { id: "class-9", name: "Class 9", group: "Secondary" },
      { id: "class-10", name: "Class 10 (AISSE)", group: "Secondary Board" },
      { id: "class-11", name: "Class 11", group: "Senior Secondary" },
      { id: "class-12", name: "Class 12 (AISSCE)", group: "Senior Secondary Board" },
    ],
    streams: [
      { id: "general", name: "General Curriculum", forClasses: ["class-1", "class-2", "class-3", "class-4", "class-5", "class-6", "class-7", "class-8", "class-9", "class-10"] },
      { id: "bio-maths", name: "🧬 Bio-Maths (Physics + Chemistry + Biology + Maths)", forClasses: ["class-11", "class-12"] },
      { id: "cs", name: "💻 Computer Science (Physics + Chemistry + Maths + CS)", forClasses: ["class-11", "class-12"] },
      { id: "pure-science", name: "🔬 Pure Science (Physics + Chemistry + Biology + Biotech/PE)", forClasses: ["class-11", "class-12"] },
      { id: "commerce-maths", name: "📊 Commerce with Maths (Accounts + BST + Eco + Applied Maths)", forClasses: ["class-11", "class-12"] },
      { id: "commerce-ca", name: "🖥️ Commerce with IP / AI (Accounts + BST + Eco + Informatics)", forClasses: ["class-11", "class-12"] },
      { id: "accountancy", name: "📑 Accountancy & Finance (Accounts + BST + Eco + Financial Markets)", forClasses: ["class-11", "class-12"] },
      { id: "arts", name: "🎨 Humanities / Arts (History + Pol Science + Geography + Psychology)", forClasses: ["class-11", "class-12"] },
      { id: "vocational", name: "🛠️ Skill / Vocational (IT + Web Dev + Mass Media)", forClasses: ["class-11", "class-12"] }
    ],
    subjectsByClass: {
      primary: [
        { id: "eng", name: "English", code: "ENG101", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "mat", name: "Mathematics", code: "MAT101", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "evs", name: "Environmental Studies (EVS)", code: "EVS101", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "hin", name: "Hindi / Regional Language", code: "LAN101", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "art", name: "General Knowledge & Art", code: "GKA101", maxMarks: 100, passMarks: 33, category: "Elective", defaultSelected: false }
      ],
      middle: [
        { id: "eng", name: "English Language & Literature", code: "ENG184", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "hin", name: "Hindi / Second Language", code: "HIN002", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "mat", name: "Mathematics", code: "MAT041", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "sci", name: "Science", code: "SCI086", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "soc", name: "Social Science", code: "SOC087", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "san", name: "Third Language (Sanskrit/French/German)", code: "LAN022", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: false },
        { id: "comp", name: "Computer Applications / AI", code: "CA165", maxMarks: 100, passMarks: 33, category: "Elective", defaultSelected: false }
      ],
      secondary: [
        { id: "eng", name: "English Language & Literature", code: "184", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "lan2", name: "Second Language (Hindi Course A/B / Regional)", code: "002", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "mat", name: "Mathematics (Standard / Basic)", code: "041", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "sci", name: "Science (Theory + Practical)", code: "086", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "soc", name: "Social Science", code: "087", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "it", name: "Information Technology (Skill Subject)", code: "402", maxMarks: 100, passMarks: 33, category: "Elective", defaultSelected: false },
        { id: "ai", name: "Artificial Intelligence", code: "417", maxMarks: 100, passMarks: 33, category: "Elective", defaultSelected: false }
      ],
      "senior-bio-maths": [
        { id: "eng_core", name: "English Core", code: "301", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "phy", name: "Physics (Theory 70 + Practical 30)", code: "042", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "chem", name: "Chemistry (Theory 70 + Practical 30)", code: "043", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "math", name: "Mathematics", code: "041", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "bio", name: "Biology (Theory 70 + Practical 30)", code: "044", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "pe", name: "Physical Education", code: "048", maxMarks: 100, passMarks: 33, category: "Elective", defaultSelected: false }
      ],
      "senior-cs": [
        { id: "eng_core", name: "English Core", code: "301", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "phy", name: "Physics (Theory 70 + Practical 30)", code: "042", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "chem", name: "Chemistry (Theory 70 + Practical 30)", code: "043", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "math", name: "Mathematics", code: "041", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "cs", name: "Computer Science (Python)", code: "083", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "pe", name: "Physical Education", code: "048", maxMarks: 100, passMarks: 33, category: "Elective", defaultSelected: false }
      ],
      "senior-pure-science": [
        { id: "eng_core", name: "English Core", code: "301", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "phy", name: "Physics (Theory 70 + Practical 30)", code: "042", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "chem", name: "Chemistry (Theory 70 + Practical 30)", code: "043", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "bio", name: "Biology (Botany + Zoology)", code: "044", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "biotech", name: "Biotechnology / Home Science", code: "045", maxMarks: 100, passMarks: 33, category: "Elective", defaultSelected: true },
        { id: "pe", name: "Physical Education", code: "048", maxMarks: 100, passMarks: 33, category: "Elective", defaultSelected: false }
      ],
      "senior-commerce-maths": [
        { id: "eng_core", name: "English Core", code: "301", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "acc", name: "Accountancy", code: "055", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "bst", name: "Business Studies", code: "054", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "eco", name: "Economics", code: "030", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "app_math", name: "Applied Mathematics / Core Math", code: "241", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "ent", name: "Entrepreneurship", code: "066", maxMarks: 100, passMarks: 33, category: "Elective", defaultSelected: false }
      ],
      "senior-commerce-ca": [
        { id: "eng_core", name: "English Core", code: "301", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "acc", name: "Accountancy", code: "055", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "bst", name: "Business Studies", code: "054", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "eco", name: "Economics", code: "030", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "ip", name: "Informatics Practices (IP)", code: "065", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "ent", name: "Entrepreneurship", code: "066", maxMarks: 100, passMarks: 33, category: "Elective", defaultSelected: false }
      ],
      "senior-accountancy": [
        { id: "eng_core", name: "English Core", code: "301", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "acc", name: "Advanced Accountancy", code: "055", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "bst", name: "Business Studies & Management", code: "054", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "eco", name: "Economics", code: "030", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "fin_mkt", name: "Financial Markets Management", code: "805", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "ent", name: "Entrepreneurship", code: "066", maxMarks: 100, passMarks: 33, category: "Elective", defaultSelected: true }
      ],
      "senior-arts": [
        { id: "eng_core", name: "English Core", code: "301", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "his", name: "History", code: "027", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "pol", name: "Political Science", code: "028", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "geo", name: "Geography", code: "029", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "psy", name: "Psychology / Sociology", code: "037", maxMarks: 100, passMarks: 33, category: "Elective", defaultSelected: true },
        { id: "eco", name: "Economics", code: "030", maxMarks: 100, passMarks: 33, category: "Elective", defaultSelected: false }
      ],
      "senior-vocational": [
        { id: "eng_core", name: "English Core", code: "301", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "it_voc", name: "Information Technology", code: "802", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "web_dev", name: "Web Application / Design", code: "803", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "fin_mkt", name: "Financial Markets Management", code: "805", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "mass_media", name: "Mass Media Studies", code: "835", maxMarks: 100, passMarks: 33, category: "Elective", defaultSelected: true }
      ]
    }
  },

  state_board: {
    id: "state_board",
    name: "State Board",
    fullName: "State Board of Secondary & Higher Secondary Education",
    logoColor: "from-emerald-600 to-teal-700",
    badgeColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    description: "State curriculum board with 35% minimum passing marks, Distinction / First Class / Second Class honors classification.",
    passingPercentage: 35,
    gradingScale: [
      { grade: "O", min: 90, max: 100, point: 10, remark: "Outstanding with Distinction" },
      { grade: "A+", min: 80, max: 89, point: 9, remark: "First Class with Distinction" },
      { grade: "A", min: 70, max: 79, point: 8, remark: "First Class" },
      { grade: "B+", min: 60, max: 69, point: 7, remark: "High Second Class" },
      { grade: "B", min: 50, max: 59, point: 6, remark: "Second Class" },
      { grade: "C", min: 35, max: 49, point: 5, remark: "Pass Class" },
      { grade: "F", min: 0, max: 34, point: 0, remark: "Failed (Arrear / Supplementary)" },
    ],
    classes: [
      { id: "class-1", name: "Class 1", group: "Primary" },
      { id: "class-2", name: "Class 2", group: "Primary" },
      { id: "class-3", name: "Class 3", group: "Primary" },
      { id: "class-4", name: "Class 4", group: "Primary" },
      { id: "class-5", name: "Class 5", group: "Primary" },
      { id: "class-6", name: "Class 6", group: "Middle" },
      { id: "class-7", name: "Class 7", group: "Middle" },
      { id: "class-8", name: "Class 8", group: "Middle" },
      { id: "class-9", name: "Class 9", group: "Secondary" },
      { id: "class-10", name: "Class 10 (SSLC)", group: "Secondary Board" },
      { id: "class-11", name: "Class 11 (HSC +1)", group: "Higher Secondary" },
      { id: "class-12", name: "Class 12 (HSC +2)", group: "Higher Secondary Board" },
    ],
    streams: [
      { id: "general", name: "General / SSLC", forClasses: ["class-1", "class-2", "class-3", "class-4", "class-5", "class-6", "class-7", "class-8", "class-9", "class-10"] },
      { id: "bio-maths", name: "🧬 Bio-Maths Group (Language + English + Physics + Chemistry + Biology + Maths)", forClasses: ["class-11", "class-12"] },
      { id: "cs", name: "💻 Computer Science Group (Language + English + Physics + Chemistry + Maths + CS)", forClasses: ["class-11", "class-12"] },
      { id: "pure-science", name: "🔬 Pure Science Group (Language + English + Physics + Chemistry + Botany + Zoology)", forClasses: ["class-11", "class-12"] },
      { id: "commerce-maths", name: "📊 Commerce with Business Maths (Commerce + Accountancy + Eco + BM)", forClasses: ["class-11", "class-12"] },
      { id: "commerce-ca", name: "🖥️ Commerce with Computer Applications (Commerce + Accountancy + Eco + CA)", forClasses: ["class-11", "class-12"] },
      { id: "accountancy", name: "📑 Accountancy & Auditing Group (Commerce + Accountancy + Auditing + Eco)", forClasses: ["class-11", "class-12"] },
      { id: "arts", name: "🎨 Arts & Humanities Group (History + Geography + Pol Science + Eco)", forClasses: ["class-11", "class-12"] },
      { id: "vocational", name: "🛠️ Vocational Stream (General Machinist / Office Practice / Nursing)", forClasses: ["class-11", "class-12"] }
    ],
    subjectsByClass: {
      primary: [
        { id: "lang1", name: "Regional Language (Tamil/Telugu/Marathi/Hindi)", code: "LAN1", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "English", code: "ENG1", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "mat", name: "Mathematics", code: "MAT1", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "evs", name: "Environmental Science", code: "EVS1", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      middle: [
        { id: "lang1", name: "Language 1 (Tamil / Regional)", code: "LAN01", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "English Language", code: "ENG01", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "mat", name: "Mathematics", code: "MAT01", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "sci", name: "Science", code: "SCI01", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "soc", name: "Social Science", code: "SOC01", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      secondary: [
        { id: "lang1", name: "Part I: Language (Tamil/Telugu/Hindi/Malayalam)", code: "SSLC01", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "Part II: English", code: "SSLC02", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "mat", name: "Part III: Mathematics", code: "SSLC03", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "sci", name: "Part III: Science (Theory 75 + Practical 25)", code: "SSLC04", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "soc", name: "Part III: Social Science", code: "SSLC05", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-bio-maths": [
        { id: "lang1", name: "Part I: Language (Tamil/Hindi/Regional)", code: "HSC01", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "Part II: English", code: "HSC02", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "phy", name: "Physics (Theory 70 + Practical 20 + IA 10)", code: "HSC03", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "chem", name: "Chemistry (Theory 70 + Practical 20 + IA 10)", code: "HSC04", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "bio", name: "Biology", code: "HSC05", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "mat", name: "Mathematics", code: "HSC06", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-cs": [
        { id: "lang1", name: "Part I: Language (Tamil/Hindi/Regional)", code: "HSC01", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "Part II: English", code: "HSC02", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "phy", name: "Physics (Theory 70 + Practical 20 + IA 10)", code: "HSC03", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "chem", name: "Chemistry (Theory 70 + Practical 20 + IA 10)", code: "HSC04", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "mat", name: "Mathematics", code: "HSC06", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "cs", name: "Computer Science (Theory 70 + Practical 30)", code: "HSC07", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-pure-science": [
        { id: "lang1", name: "Part I: Language (Tamil/Hindi/Regional)", code: "HSC01", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "Part II: English", code: "HSC02", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "phy", name: "Physics (Theory 70 + Practical 20 + IA 10)", code: "HSC03", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "chem", name: "Chemistry (Theory 70 + Practical 20 + IA 10)", code: "HSC04", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "bot", name: "Botany (Theory 70 + Practical 30)", code: "HSC08", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "zoo", name: "Zoology (Theory 70 + Practical 30)", code: "HSC09", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-commerce-maths": [
        { id: "lang1", name: "Part I: Language (Tamil/Hindi/Regional)", code: "HSC01", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "Part II: English", code: "HSC02", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "com", name: "Commerce", code: "HSC10", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "acc", name: "Accountancy", code: "HSC11", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "eco", name: "Economics", code: "HSC12", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "b_math", name: "Business Mathematics & Statistics", code: "HSC13", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-commerce-ca": [
        { id: "lang1", name: "Part I: Language (Tamil/Hindi/Regional)", code: "HSC01", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "Part II: English", code: "HSC02", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "com", name: "Commerce", code: "HSC10", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "acc", name: "Accountancy", code: "HSC11", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "eco", name: "Economics", code: "HSC12", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "ca", name: "Computer Applications", code: "HSC14", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-accountancy": [
        { id: "lang1", name: "Part I: Language (Tamil/Hindi/Regional)", code: "HSC01", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "Part II: English", code: "HSC02", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "acc", name: "Accountancy & Financial Statements", code: "HSC11", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "com", name: "Commerce & Principles of Management", code: "HSC10", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "audit", name: "Auditing & Office Practice", code: "HSC15", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "eco", name: "Economics", code: "HSC12", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-arts": [
        { id: "lang1", name: "Part I: Language (Tamil/Hindi/Regional)", code: "HSC01", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "Part II: English", code: "HSC02", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "his", name: "History", code: "HSC16", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "pol", name: "Political Science", code: "HSC17", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "geo", name: "Geography", code: "HSC18", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "eco", name: "Economics", code: "HSC12", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-vocational": [
        { id: "lang1", name: "Part I: Language (Tamil/Hindi/Regional)", code: "HSC01", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "Part II: English", code: "HSC02", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "voc_theory1", name: "Vocational Theory 1", code: "HSC20", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "voc_theory2", name: "Vocational Theory 2", code: "HSC21", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "voc_prac1", name: "Vocational Practical 1", code: "HSC22", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "voc_prac2", name: "Vocational Practical 2", code: "HSC23", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ]
    }
  },

  icse: {
    id: "icse",
    name: "ICSE / ISC",
    fullName: "Council for the Indian School Certificate Examinations",
    logoColor: "from-purple-600 to-indigo-700",
    badgeColor: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300",
    description: "Rigorous curriculum board with Point 1 to 9 grading scale, 33% (ICSE) / 35% (ISC) pass criteria, and English weighted evaluation.",
    passingPercentage: 33,
    gradingScale: [
      { grade: "1", min: 90, max: 100, point: 10, remark: "Very Good (Distinction)" },
      { grade: "2", min: 80, max: 89, point: 9, remark: "Very Good" },
      { grade: "3", min: 70, max: 79, point: 8, remark: "Good" },
      { grade: "4", min: 60, max: 69, point: 7, remark: "Satisfactory" },
      { grade: "5", min: 50, max: 59, point: 6, remark: "Fair" },
      { grade: "6", min: 40, max: 49, point: 5, remark: "Pass" },
      { grade: "7", min: 33, max: 39, point: 4, remark: "Minimum Pass" },
      { grade: "8", min: 0, max: 32, point: 0, remark: "Unsuccessful (Needs Improvement)" },
      { grade: "9", min: 0, max: 32, point: 0, remark: "Unsuccessful" }
    ],
    classes: [
      { id: "class-1", name: "Class 1", group: "Primary" },
      { id: "class-2", name: "Class 2", group: "Primary" },
      { id: "class-3", name: "Class 3", group: "Primary" },
      { id: "class-4", name: "Class 4", group: "Primary" },
      { id: "class-5", name: "Class 5", group: "Primary" },
      { id: "class-6", name: "Class 6", group: "Middle" },
      { id: "class-7", name: "Class 7", group: "Middle" },
      { id: "class-8", name: "Class 8", group: "Middle" },
      { id: "class-9", name: "Class 9", group: "High School" },
      { id: "class-10", name: "Class 10 (ICSE)", group: "ICSE Board" },
      { id: "class-11", name: "Class 11 (ISC)", group: "ISC Senior Secondary" },
      { id: "class-12", name: "Class 12 (ISC Board)", group: "ISC Senior Secondary Board" },
    ],
    streams: [
      { id: "general", name: "General / ICSE Standard", forClasses: ["class-1", "class-2", "class-3", "class-4", "class-5", "class-6", "class-7", "class-8", "class-9", "class-10"] },
      { id: "bio-maths", name: "🧬 ISC Science Bio-Maths (English + Physics + Chemistry + Bio + Maths)", forClasses: ["class-11", "class-12"] },
      { id: "cs", name: "💻 ISC Computer Science (English + Physics + Chemistry + Maths + Computer Science)", forClasses: ["class-11", "class-12"] },
      { id: "pure-science", name: "🔬 ISC Pure Science (English + Physics + Chemistry + Biology + Environmental)", forClasses: ["class-11", "class-12"] },
      { id: "commerce-maths", name: "📊 ISC Commerce with Maths (English + Accounts + Commerce + Eco + Maths)", forClasses: ["class-11", "class-12"] },
      { id: "commerce-ca", name: "🖥️ ISC Commerce with Computer Science (English + Accounts + Commerce + Eco + CS)", forClasses: ["class-11", "class-12"] },
      { id: "accountancy", name: "📑 ISC Accountancy & Business Studies (English + Accounts + Commerce + BST + Eco)", forClasses: ["class-11", "class-12"] },
      { id: "arts", name: "🎨 ISC Humanities / Arts (English + History + Pol Science + Geo + Psychology)", forClasses: ["class-11", "class-12"] }
    ],
    subjectsByClass: {
      primary: [
        { id: "eng1", name: "English Language", code: "ENG-I", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "eng2", name: "English Literature", code: "ENG-II", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "lan2", name: "Second Language (Hindi/Regional)", code: "LAN-II", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "mat", name: "Mathematics", code: "MAT-I", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "evs", name: "Environmental Studies", code: "EVS-I", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true }
      ],
      middle: [
        { id: "eng1", name: "English Language", code: "ENG-01", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "eng2", name: "Literature in English", code: "ENG-02", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "lan2", name: "Second Language", code: "LAN-02", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "mat", name: "Mathematics", code: "MAT-01", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "phy", name: "Physics", code: "PHY-01", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "chem", name: "Chemistry", code: "CHM-01", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "bio", name: "Biology", code: "BIO-01", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "hgc", name: "History & Civics / Geography", code: "HGC-01", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true }
      ],
      secondary: [
        { id: "eng1", name: "English Language (Paper 1)", code: "01", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "eng2", name: "Literature in English (Paper 2)", code: "02", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "lan2", name: "Second Language (Hindi/Tamil/French/German)", code: "03", maxMarks: 100, passMarks: 33, category: "Language", defaultSelected: true },
        { id: "hgc", name: "History, Civics and Geography", code: "50", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "mat", name: "Mathematics", code: "51", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "sci", name: "Science (Physics, Chemistry, Biology)", code: "52", maxMarks: 100, passMarks: 33, category: "Core", defaultSelected: true },
        { id: "comp_app", name: "Computer Applications / Commercial Studies", code: "86", maxMarks: 100, passMarks: 33, category: "Elective", defaultSelected: true }
      ],
      "senior-bio-maths": [
        { id: "eng", name: "English (Compulsory Paper 1 & 2)", code: "801", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "phy", name: "Physics (Theory 70 + Practical 30)", code: "861", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "chem", name: "Chemistry (Theory 70 + Practical 30)", code: "862", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "bio", name: "Biology (Theory 70 + Practical 30)", code: "863", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "mat", name: "Mathematics", code: "860", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-cs": [
        { id: "eng", name: "English (Compulsory Paper 1 & 2)", code: "801", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "phy", name: "Physics (Theory 70 + Practical 30)", code: "861", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "chem", name: "Chemistry (Theory 70 + Practical 30)", code: "862", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "mat", name: "Mathematics", code: "860", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "cs", name: "Computer Science (Java / Theory 70 + Practical 30)", code: "868", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-pure-science": [
        { id: "eng", name: "English (Compulsory Paper 1 & 2)", code: "801", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "phy", name: "Physics (Theory 70 + Practical 30)", code: "861", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "chem", name: "Chemistry (Theory 70 + Practical 30)", code: "862", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "bio", name: "Biology (Theory 70 + Practical 30)", code: "863", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "evs", name: "Environmental Science", code: "877", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-commerce-maths": [
        { id: "eng", name: "English (Compulsory)", code: "801", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "com", name: "Commerce", code: "857", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "acc", name: "Accounts", code: "858", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "eco", name: "Economics", code: "856", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "bus_math", name: "Business Mathematics / Mathematics", code: "860", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-commerce-ca": [
        { id: "eng", name: "English (Compulsory)", code: "801", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "com", name: "Commerce", code: "857", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "acc", name: "Accounts", code: "858", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "eco", name: "Economics", code: "856", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "cs", name: "Computer Science", code: "868", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-accountancy": [
        { id: "eng", name: "English (Compulsory)", code: "801", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "acc", name: "Advanced Accounts", code: "858", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "com", name: "Commerce & Business Organization", code: "857", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "bst", name: "Business Studies", code: "859", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "eco", name: "Economics", code: "856", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-arts": [
        { id: "eng", name: "English (Compulsory)", code: "801", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "his", name: "History", code: "851", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "pol", name: "Political Science", code: "852", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "geo", name: "Geography", code: "853", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "psy", name: "Psychology / Sociology", code: "855", maxMarks: 100, passMarks: 35, category: "Elective", defaultSelected: true }
      ]
    }
  },

  matriculation: {
    id: "matriculation",
    name: "Matriculation",
    fullName: "Matriculation & Anglo-Indian Higher Secondary Board",
    logoColor: "from-amber-600 to-orange-700",
    badgeColor: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
    description: "Traditional English-medium matriculation curriculum with standard 500-mark / 600-mark evaluation and 35% pass rule.",
    passingPercentage: 35,
    gradingScale: [
      { grade: "A+", min: 90, max: 100, point: 10, remark: "Outstanding / High Distinction" },
      { grade: "A", min: 80, max: 89, point: 9, remark: "First Class with Distinction" },
      { grade: "B+", min: 70, max: 79, point: 8, remark: "First Class" },
      { grade: "B", min: 60, max: 69, point: 7, remark: "Second Class" },
      { grade: "C", min: 50, max: 59, point: 6, remark: "Third Class" },
      { grade: "D", min: 35, max: 49, point: 5, remark: "Pass Class" },
      { grade: "E", min: 0, max: 34, point: 0, remark: "Fail" }
    ],
    classes: [
      { id: "class-1", name: "Class 1", group: "Primary" },
      { id: "class-2", name: "Class 2", group: "Primary" },
      { id: "class-3", name: "Class 3", group: "Primary" },
      { id: "class-4", name: "Class 4", group: "Primary" },
      { id: "class-5", name: "Class 5", group: "Primary" },
      { id: "class-6", name: "Class 6", group: "Middle" },
      { id: "class-7", name: "Class 7", group: "Middle" },
      { id: "class-8", name: "Class 8", group: "Middle" },
      { id: "class-9", name: "Class 9", group: "High School" },
      { id: "class-10", name: "Class 10 (Matric)", group: "Matric Board" },
      { id: "class-11", name: "Class 11 (Matric +1)", group: "Higher Secondary" },
      { id: "class-12", name: "Class 12 (Matric +2)", group: "Higher Secondary Board" },
    ],
    streams: [
      { id: "general", name: "General / Matric Standard", forClasses: ["class-1", "class-2", "class-3", "class-4", "class-5", "class-6", "class-7", "class-8", "class-9", "class-10"] },
      { id: "bio-maths", name: "🧬 Bio-Maths Group (Language + English + Physics + Chemistry + Biology + Maths)", forClasses: ["class-11", "class-12"] },
      { id: "cs", name: "💻 Computer Science Group (Language + English + Physics + Chemistry + Maths + CS)", forClasses: ["class-11", "class-12"] },
      { id: "pure-science", name: "🔬 Pure Science Group (Language + English + Physics + Chemistry + Botany + Zoology)", forClasses: ["class-11", "class-12"] },
      { id: "commerce-maths", name: "📊 Commerce with Business Maths (Commerce + Accountancy + Eco + Business Maths)", forClasses: ["class-11", "class-12"] },
      { id: "commerce-ca", name: "🖥️ Commerce with Computer Applications (Commerce + Accountancy + Eco + CA)", forClasses: ["class-11", "class-12"] },
      { id: "accountancy", name: "📑 Accountancy & Auditing (Commerce + Accountancy + Auditing + Eco)", forClasses: ["class-11", "class-12"] },
      { id: "arts", name: "🎨 Arts & Humanities (History + Geography + Pol Science + Eco)", forClasses: ["class-11", "class-12"] }
    ],
    subjectsByClass: {
      primary: [
        { id: "lan1", name: "Language 1 (Tamil / Hindi)", code: "MAT-L1", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "English", code: "MAT-ENG", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "mat", name: "Mathematics", code: "MAT-M", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "sci", name: "General Science", code: "MAT-SCI", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "soc", name: "Social Studies", code: "MAT-SOC", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      middle: [
        { id: "lan1", name: "Language (Tamil / Regional)", code: "M-LAN", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "English Language & Prose", code: "M-ENG", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "mat", name: "Mathematics", code: "M-MAT", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "sci", name: "Integrated Science", code: "M-SCI", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "soc", name: "Social Science", code: "M-SOC", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      secondary: [
        { id: "lan1", name: "Language Paper I & II (Tamil/Hindi/French)", code: "10-LAN", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "English Paper I & II", code: "10-ENG", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "mat", name: "Mathematics", code: "10-MAT", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "sci", name: "Science (Physics, Chemistry, Biology)", code: "10-SCI", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "soc", name: "Social Science (History, Geography, Civics)", code: "10-SOC", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-bio-maths": [
        { id: "lan1", name: "Language (Tamil/Hindi/French)", code: "12-LAN", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "English", code: "12-ENG", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "phy", name: "Physics (Theory + Practical)", code: "12-PHY", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "chem", name: "Chemistry (Theory + Practical)", code: "12-CHM", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "bio", name: "Biology (Theory + Practical)", code: "12-BIO", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "mat", name: "Mathematics", code: "12-MAT", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-cs": [
        { id: "lan1", name: "Language (Tamil/Hindi/French)", code: "12-LAN", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "English", code: "12-ENG", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "phy", name: "Physics (Theory + Practical)", code: "12-PHY", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "chem", name: "Chemistry (Theory + Practical)", code: "12-CHM", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "mat", name: "Mathematics", code: "12-MAT", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "cs", name: "Computer Science (Theory + Practical)", code: "12-CS", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-pure-science": [
        { id: "lan1", name: "Language (Tamil/Hindi/French)", code: "12-LAN", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "English", code: "12-ENG", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "phy", name: "Physics (Theory + Practical)", code: "12-PHY", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "chem", name: "Chemistry (Theory + Practical)", code: "12-CHM", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "bot", name: "Botany (Theory + Practical)", code: "12-BOT", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "zoo", name: "Zoology (Theory + Practical)", code: "12-ZOO", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-commerce-maths": [
        { id: "lan1", name: "Language (Tamil/Hindi/French)", code: "12-LAN", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "English", code: "12-ENG", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "com", name: "Commerce", code: "12-COM", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "acc", name: "Accountancy", code: "12-ACC", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "eco", name: "Economics", code: "12-ECO", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "b_math", name: "Business Mathematics", code: "12-BM", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-commerce-ca": [
        { id: "lan1", name: "Language (Tamil/Hindi/French)", code: "12-LAN", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "English", code: "12-ENG", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "com", name: "Commerce", code: "12-COM", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "acc", name: "Accountancy", code: "12-ACC", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "eco", name: "Economics", code: "12-ECO", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "ca", name: "Computer Applications", code: "12-CA", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-accountancy": [
        { id: "lan1", name: "Language (Tamil/Hindi/French)", code: "12-LAN", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "English", code: "12-ENG", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "acc", name: "Advanced Accountancy", code: "12-ACC", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "com", name: "Commerce", code: "12-COM", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "audit", name: "Auditing Practice", code: "12-AUD", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "eco", name: "Economics", code: "12-ECO", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ],
      "senior-arts": [
        { id: "lan1", name: "Language (Tamil/Hindi/French)", code: "12-LAN", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "eng", name: "English", code: "12-ENG", maxMarks: 100, passMarks: 35, category: "Language", defaultSelected: true },
        { id: "his", name: "History", code: "12-HIS", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "pol", name: "Political Science", code: "12-POL", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "geo", name: "Geography", code: "12-GEO", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true },
        { id: "eco", name: "Economics", code: "12-ECO", maxMarks: 100, passMarks: 35, category: "Core", defaultSelected: true }
      ]
    }
  }
};

export const SAMPLE_STUDENTS = [
  {
    name: "Trisha",
    rollNumber: "CBSE-2026-1049",
    board: "cbse",
    className: "Class 12 (AISSCE)",
    stream: "bio-maths",
    schoolName: "Delhi Public School, R.K. Puram",
    term: "Final Board Examination 2026",
    marks: {
      eng_core: { obtained: 95, max: 100 },
      phy: { obtained: 92, max: 100 },
      chem: { obtained: 96, max: 100 },
      math: { obtained: 98, max: 100 },
      bio: { obtained: 99, max: 100 }
    }
  },
  {
    name: "Karthik Rajan",
    rollNumber: "TN-HSC-88392",
    board: "state_board",
    className: "Class 12 (HSC +2)",
    stream: "cs",
    schoolName: "St. John's Higher Secondary School",
    term: "Annual Board Exam 2026",
    marks: {
      lang1: { obtained: 88, max: 100 },
      eng: { obtained: 91, max: 100 },
      phy: { obtained: 94, max: 100 },
      chem: { obtained: 90, max: 100 },
      mat: { obtained: 98, max: 100 },
      cs: { obtained: 96, max: 100 }
    }
  },
  {
    name: "Ananya Mukherjee",
    rollNumber: "ICSE-2026-7712",
    board: "icse",
    className: "Class 10 (ICSE Board)",
    stream: "general",
    schoolName: "The Heritage International School",
    term: "ICSE Semester Final 2026",
    marks: {
      eng1: { obtained: 89, max: 100 },
      eng2: { obtained: 92, max: 100 },
      lan2: { obtained: 84, max: 100 },
      hgc: { obtained: 90, max: 100 },
      mat: { obtained: 94, max: 100 },
      sci: { obtained: 91, max: 100 },
      comp_app: { obtained: 97, max: 100 }
    }
  }
];
