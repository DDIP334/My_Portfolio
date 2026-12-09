/**
 * PORTFOLIO_DATA — Single source of truth for Dipesh's portfolio.
 * Update your email, social links, skills, projects, or photo captions here.
 */
const PORTFOLIO_DATA = {
  profile: {
    name: "Dipesh",
    fullName: "Dipesh",
    brand: "<Dipesh />",
    title: "Computer Engineering Student",
    college: "Khwopa College of Engineering",
    degree: "Bachelor of Computer Engineering (BCT)",
    location: "Bhaktapur / Kathmandu, Nepal",
    timezone: "Asia/Kathmandu",
    status: "Open to internships & projects",
    email: "dipesh@example.com",
    github: "https://github.com/dipesh",
    linkedin: "https://linkedin.com/in/dipesh",
    mainPhoto: "assets/photos/dipesh-outdoors.jpg",
    contactPhoto: "assets/photos/dipesh-portrait.jpg",
    typedRoles: [
      "build data-driven tools.",
      "solve problems with code.",
      "explore graphics & systems.",
      "engineer practical software."
    ],
    bio: [
      "I'm a Bachelor of Computer Engineering (BCT) student at Khwopa College of Engineering, Nepal. I enjoy working at the intersection of data, mathematics, and systems engineering—turning complex ideas into clean, usable software.",
      "From applying machine learning to real-world social challenges in Nepal like VerifyNepal, to understanding computing from microprocessor registers up to computer graphics, I focus on building fundamentals that last."
    ],
    stats: [
      { value: 4, suffix: "th", label: "Engineering Track (BCT)" },
      { value: 6, suffix: "+", label: "Core CS & Hardware Areas" },
      { value: 4, suffix: "", label: "Featured Builds" }
    ]
  },

  terminalTabs: {
    "profile.json": `{
  "name": "Dipesh",
  "degree": "BE Computer (BCT)",
  "institution": "Khwopa College of Engineering",
  "location": "Nepal (NPT / UTC+05:45)",
  "focus": ["Data Science", "Algorithms & DSA", "Computer Graphics", "Microprocessors"],
  "availability": "Open to internships & impactful collaborations"
}`,
    "coursework.txt": `Core Academic & Engineering Foundations
----------------------------------------
[01] Data Structures & Algorithms (C / C++)
[02] Python & Applied Data Science
[03] Numerical Methods & Linear Algebra
[04] Computer Graphics & OpenGL Rendering
[05] Microprocessor Architecture (8085 / 8086)
[06] Instrumentation & Embedded Interfacing`,
    "mindset.md": `# How I Work
- Start with clarity: define the real problem before writing code.
- Measure & verify: test edge cases, complexity, and usability.
- Keep it simple: clean architecture beats unnecessary complexity.
- Never stop learning: bridge theory from class into real tools.`
  },

  skills: [
    {
      name: "Data Structures & Algorithms",
      category: "algo",
      level: 85,
      summary: "Trees, graphs, dynamic programming, complexity analysis, and problem solving.",
      tags: ["C++", "C", "STL", "Problem Solving"]
    },
    {
      name: "Python & Data Science",
      category: "data",
      level: 82,
      summary: "Data cleaning, exploratory analysis, classification models, and automation scripts.",
      tags: ["Python", "Pandas", "NumPy", "Scikit-learn"]
    },
    {
      name: "Numerical Methods",
      category: "data",
      level: 78,
      summary: "Root finding, interpolation, numerical integration, and matrix computation.",
      tags: ["MATLAB / Python", "Linear Algebra", "Error Analysis"]
    },
    {
      name: "Computer Graphics",
      category: "systems",
      level: 74,
      summary: "Rasterization algorithms, 2D/3D transformations, clipping, and shaders.",
      tags: ["OpenGL", "C++", "Bresenham", "3D Math"]
    },
    {
      name: "Microprocessor Programming",
      category: "systems",
      level: 72,
      summary: "Assembly instructions, memory addressing, interrupts, and hardware timing.",
      tags: ["8085", "8086", "Assembly", "Architecture"]
    },
    {
      name: "Web & Instrumentation",
      category: "algo",
      level: 76,
      summary: "Responsive web interfaces, clean JavaScript architecture, and sensor interfacing.",
      tags: ["HTML5 / CSS3", "JavaScript", "Git", "Instrumentation"]
    }
  ],

  projects: [
    {
      id: "verify-nepal",
      title: "VerifyNepal (Khulasa Nepal)",
      category: "data",
      badge: "Featured Impact",
      monogram: "VN",
      gradient: "linear-gradient(135deg, #0f766e, #0284c7)",
      shortDesc: "Fraud-risk detection platform helping Nepali migrant workers verify overseas recruiters and job offers before paying or traveling.",
      stack: ["Python", "Machine Learning", "Data Analysis", "Web UI"],
      problem: "Aspiring migrant workers in Nepal often face fraudulent recruitment agencies, fake demand letters, and unverified overseas offers with high financial risk.",
      solution: "Designed a verification and risk-scoring workflow that cross-checks agency details, flags suspicious offer patterns, and presents clear safety signals in simple language.",
      highlights: [
        "Risk classification pipeline tailored to recruitment red flags",
        "Accessible interface focused on clarity for non-technical users",
        "Designed to prevent financial exploitation before departure"
      ],
      demoUrl: "",
      sourceUrl: ""
    },
    {
      id: "algo-sandbox",
      title: "DSA Pathfinding & Sort Visualizer",
      category: "algo",
      badge: "Algorithms",
      monogram: "{ }",
      gradient: "linear-gradient(135deg, #1d4ed8, #4f46e5)",
      shortDesc: "Interactive visual lab for stepping through Dijkstra, A*, BFS/DFS, and sorting algorithms with real-time operation counters.",
      stack: ["JavaScript", "C++", "Graph Theory", "HTML5 Canvas"],
      problem: "Abstract time-complexity bounds and recursion trees are difficult to intuit from static textbook pseudocode alone.",
      solution: "Built a step-by-step canvas visualizer supporting custom grid obstacles, speed controls, and side-by-side comparison of visited nodes and path costs.",
      highlights: [
        "Live comparison of BFS, Dijkstra, and A* heuristics",
        "Interactive wall drawing and weighted cell testing",
        "Zero external dependencies with smooth 60fps canvas rendering"
      ],
      demoUrl: "",
      sourceUrl: ""
    },
    {
      id: "graphics-engine",
      title: "2D/3D Graphics & Transform Lab",
      category: "systems",
      badge: "Graphics",
      monogram: "▲",
      gradient: "linear-gradient(135deg, #047857, #0d9488)",
      shortDesc: "Foundational computer graphics implementations covering Bresenham line/circle drawing, polygon clipping, and 3D matrix projections.",
      stack: ["C++", "OpenGL", "Linear Algebra", "Shaders"],
      problem: "High-level game engines hide how pixels, clipping planes, and perspective matrices actually work under the hood.",
      solution: "Implemented core rasterization and transformation pipelines from mathematical first principles to visualize camera projections and geometric transformations.",
      highlights: [
        "Custom 4x4 homogeneous transformation matrix utilities",
        "Cohen-Sutherland clipping and scanline polygon fill",
        "Interactive rotation, scaling, and perspective depth demos"
      ],
      demoUrl: "",
      sourceUrl: ""
    },
    {
      id: "numerical-kit",
      title: "Numerical Methods & 8085 Lab Suite",
      category: "data",
      badge: "Engineering Lab",
      monogram: "∑",
      gradient: "linear-gradient(135deg, #b45309, #d97706)",
      shortDesc: "Computational toolkit for Newton-Raphson, RK4 ODE solvers, and structured 8085/8086 microprocessor lab documentation.",
      stack: ["Python", "Numerical Methods", "8085 Assembly", "Instrumentation"],
      problem: "Engineering calculations and low-level assembly routines require repeatable verification across iterations and register states.",
      solution: "Organized reusable numerical solver scripts with convergence tables alongside clean, commented microprocessor programs for lab reference.",
      highlights: [
        "Automated iteration & error-tolerance convergence tables",
        "Clean implementations of Gauss elimination, Simpson's rule & RK4",
        "Well-documented 8085 timing and memory-interfacing routines"
      ],
      demoUrl: "",
      sourceUrl: ""
    }
  ],

  photos: [
    {
      id: "forest",
      src: "assets/photos/dipesh-outdoors.jpg",
      category: "recent",
      year: "Recent",
      title: "Pine Trail Portrait",
      caption: "Out in the pine woods — unplugging from screens and recharging with fresh air.",
      position: "center 20%"
    },
    {
      id: "traditional",
      src: "assets/photos/dipesh-traditional.jpg",
      category: "recent",
      year: "Culture",
      title: "Tradition & Celebration",
      caption: "Dressed in traditional attire with tika and garland during family festivities.",
      position: "center 12%"
    },
    {
      id: "portrait",
      src: "assets/photos/dipesh-portrait.jpg",
      category: "recent",
      year: "Portrait",
      title: "Candid Portrait",
      caption: "A relaxed snapshot from a family gathering.",
      position: "center 18%"
    },
    {
      id: "childhood",
      src: "assets/photos/dipesh-childhood.jpg",
      category: "childhood",
      year: "Childhood",
      title: "Curious Young Explorer",
      caption: "Early school days — full of questions about how everything worked.",
      position: "center 25%"
    },
    {
      id: "toddler",
      src: "assets/photos/dipesh-toddler.jpg",
      category: "childhood",
      year: "Throwback",
      title: "Where It All Started",
      caption: "The earliest snapshot — big smiles long before writing the first line of code.",
      position: "center 20%"
    }
  ]
};
