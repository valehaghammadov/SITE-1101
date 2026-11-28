window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.skillTree = [
  {
    id: "programming",
    label: "Programming",
    brief: "Languages used for coursework, olympiad practice, and small systems.",
    nodes: [
      {
        id: "cpp",
        name: "C++",
        evidence: "Primary language for olympiad training and contest code."
      },
      {
        id: "python",
        name: "Python",
        evidence: "Research scripts, ML experiments (FGSM/ResNet-18), and ISO/TS 15066 modelling."
      },
      {
        id: "java",
        name: "Java",
        evidence: "AP Computer Science A (score 5) and teaching Java at Max College."
      },
      {
        id: "js",
        name: "JavaScript",
        evidence: "Basic use; this SITE 1101 site is HTML, CSS, and vanilla JS."
      }
    ]
  },
  {
    id: "mathematics",
    label: "Mathematics",
    brief: "Contest mathematics and the linear algebra used in CS and physics.",
    nodes: [
      {
        id: "linalg",
        name: "Linear algebra",
        evidence: "Current ADA coursework; also the language of ML and a good deal of physics."
      },
      {
        id: "problem-solving",
        name: "Mathematical problem-solving",
        evidence: "Olympiad training: proofs, combinatorics, number theory, and inequalities as practiced, not as a claim of mastery."
      },
      {
        id: "sat-math",
        name: "SAT Math 800",
        evidence: "Score report: 800 on the mathematics section."
      }
    ]
  },
  {
    id: "ai",
    label: "Artificial Intelligence",
    brief: "Introductory ML/DL and a concrete adversarial-attack experiment.",
    nodes: [
      {
        id: "ml",
        name: "Machine learning",
        evidence: "Supervised basics, metrics, and classical models as studied; NumPy / Pandas / scikit-learn."
      },
      {
        id: "dl",
        name: "Deep learning",
        evidence: "PyTorch basics and CNN/ResNet-18 used in the FGSM experiment."
      },
      {
        id: "adv",
        name: "Adversarial attacks",
        evidence: "Implemented FGSM on ResNet-18 (10 strengths, 1,000 images). PGD is known as a related method; FGSM is the implemented attack."
      }
    ]
  },
  {
    id: "electronics",
    label: "Electronics & Robotics",
    brief: "Course labs plus personal Arduino/ESP32 practice.",
    nodes: [
      {
        id: "logic",
        name: "Logic gates",
        evidence: "SITE 1101 Project 1: NOR, partial XOR, explained AND on a breadboard."
      },
      {
        id: "arduino",
        name: "Arduino & ESP32",
        evidence: "Personal assembly and programming; transistors and digital electronics."
      },
      {
        id: "robot-lab",
        name: "Course robotics",
        evidence: "SITE 1101 Project 3: part of the instruction code and hardware check."
      }
    ]
  },
  {
    id: "research",
    label: "Research",
    brief: "Small-team studies, not finished journal publications.",
    nodes: [
      {
        id: "lit",
        name: "Literature review",
        evidence: "12–15 sources on human–robot safety; reading around AI explanations and learning."
      },
      {
        id: "eval",
        name: "Experiment & evaluation",
        evidence: "FGSM accuracy sweep; modelling two ISO/TS 15066 modes; distinguishing perceived vs actual learning."
      }
    ]
  },
  {
    id: "communication",
    label: "Communication",
    brief: "Teaching, team lead, and languages.",
    nodes: [
      {
        id: "teaching",
        name: "Teaching",
        evidence: "Hour of Code / AP CSA at Max College; informal teaching of relatives in 10+ villages."
      },
      {
        id: "team",
        name: "Team lead",
        evidence: "Team captain on SITE Projects 1 and 3; research team leader roles."
      },
      {
        id: "langs",
        name: "Languages",
        evidence: "Azerbaijani (native), English (proficient), American Sign Language and Braille (beginner)."
      }
    ]
  }
];

window.SITE_DATA.skillCatalog = [
  {
    id: "informatics",
    title: "Informatics (competitive programming)",
    note: "Topics trained for olympiads. Presence on this list means study and practice, not a claim that every structure is production-ready.",
    groups: [
      {
        name: "Basics",
        items: [
          "Big-O",
          "Sorting",
          "Binary search",
          "Two pointers",
          "Prefix sums",
          "Greedy",
          "Backtracking",
          "Meet-in-the-middle"
        ]
      },
      {
        name: "Data structures",
        items: [
          "Stack / queue / deque",
          "Priority queue",
          "Set / map",
          "Monotonic stack",
          "Sparse table",
          "Segment tree (lazy / persistent)",
          "DSU (rollback)",
          "Fenwick tree",
          "Treap",
          "Trie"
        ]
      },
      {
        name: "Dynamic programming",
        items: [
          "Knapsack",
          "LIS / LCS",
          "Interval DP",
          "Bitmask / SOS",
          "Digit DP",
          "Tree / rerooting",
          "CHT / D&C / Knuth"
        ]
      },
      {
        name: "Graphs",
        items: [
          "BFS / DFS",
          "Shortest paths",
          "MST",
          "Topological sort",
          "Bridges",
          "LCA / HLD / centroid",
          "Flows / matching"
        ]
      },
      {
        name: "Math for CP",
        items: [
          "GCD / modular arithmetic",
          "Combinatorics",
          "Sieve / Möbius",
          "FFT / NTT",
          "Gauss / XOR basis"
        ]
      },
      {
        name: "Strings",
        items: ["Hashing", "KMP / Z", "Manacher", "Suffix array / automaton"]
      },
      {
        name: "Techniques",
        items: [
          "Offline queries / Mo / CDQ",
          "Small-to-large",
          "Bitset",
          "Constructive",
          "Interactive",
          "Double run"
        ]
      },
      {
        name: "Further topics (in training)",
        items: ["Dynamic DP", "Polynomial / power series", "Simplex", "Suffix tree"]
      }
    ]
  },
  {
    id: "general-cs",
    title: "General programming & CS",
    note: "Languages and tools actually used, with a few neighbouring topics from self-study.",
    groups: [
      {
        name: "Languages",
        items: ["C++", "Python", "Java", "JavaScript (basic)"]
      },
      {
        name: "Fundamentals",
        items: [
          "OOP",
          "Git / GitHub",
          "Linux / terminal",
          "Virtual machines (VirtualBox / KVM, Kali lab)"
        ]
      },
      {
        name: "CS basics",
        items: [
          "Data structures",
          "Algorithms",
          "OS basics",
          "Networking (HTTP / TCP)",
          "SQL",
          "Excel"
        ]
      },
      {
        name: "Web",
        items: ["HTML / CSS", "REST APIs"]
      },
      {
        name: "Tools on this site",
        items: ["Git", "GitHub", "Cursor"]
      }
    ]
  },
  {
    id: "ml-catalog",
    title: "Machine learning",
    note: "Introductory ML/DL plus one implemented attack. Not a professional ML engineer claim.",
    groups: [
      {
        name: "Background",
        items: ["Linear algebra", "Calculus", "Probability"]
      },
      {
        name: "Classical ML",
        items: [
          "Supervised / unsupervised",
          "Regression",
          "Gradient descent",
          "Regularisation",
          "Metrics",
          "Trees / forests / SVM / k-NN / k-means / PCA",
          "NumPy / Pandas / scikit-learn"
        ]
      },
      {
        name: "Deep learning",
        items: [
          "PyTorch basics",
          "Neural nets / backprop",
          "CNN basics",
          "Attention / transformers (intro)"
        ]
      },
      {
        name: "AI security (practiced)",
        items: ["FGSM on ResNet-18", "PGD (related method, studied)"]
      }
    ]
  },
  {
    id: "math-catalog",
    title: "Mathematics",
    note: "Olympiad syllabus and current linear algebra. Extra topics are marked as further study.",
    groups: [
      {
        name: "Proof habits",
        items: [
          "Induction",
          "Contradiction",
          "Invariants",
          "Extremal principle",
          "Pigeonhole",
          "Infinite descent"
        ]
      },
      {
        name: "Algebra",
        items: ["Polynomials / Vieta", "Inequalities (AM-GM, Cauchy, Jensen)", "Recurrences"]
      },
      {
        name: "Number theory",
        items: [
          "Fermat / Euler / Wilson",
          "Diophantine equations",
          "Order / primitive roots",
          "Quadratic residues"
        ]
      },
      {
        name: "Combinatorics & geometry",
        items: [
          "Generating functions",
          "Double counting",
          "Angle chasing",
          "Power of a point",
          "Ceva / Menelaus"
        ]
      }
    ]
  },
  {
    id: "physics-catalog",
    title: "Physics",
    note: "Lyceum physics, AP Physics C: Mechanics (4), and continuing interest toward particle physics. Not a physics degree.",
    groups: [
      {
        name: "Mechanics",
        items: [
          "Kinematics",
          "Newton’s laws",
          "Energy / momentum",
          "Rotation",
          "Oscillations",
          "Gravity / orbits"
        ]
      },
      {
        name: "Electricity",
        items: ["Circuits (Kirchhoff)", "Capacitors", "Magnetism", "Induction", "Transistors"]
      },
      {
        name: "Modern (introductory)",
        items: [
          "Special relativity",
          "Photoelectric effect",
          "Bohr model",
          "Basic quantum ideas",
          "Nuclear / cosmology basics"
        ]
      }
    ]
  }
];

window.SITE_DATA.activities = [
  {
    category: "Research",
    title: "Human–robot safety research group",
    meta: "Co-author and team leader · Prof. Guliev, MGIMO University · from June 2026",
    text: "Lead research on human–robot safety: review 12–15 sources, model two ISO/TS 15066 modes in Python, analyse three cases; manage schedule and slides."
  },
  {
    category: "Research",
    title: "AI-generated explanations and independent problem-solving",
    meta: "Co-author of independent research · from June 2026",
    text: "Ask whether understanding an AI-generated explanation becomes independent problem-solving — perceived learning versus actual learning."
  },
  {
    category: "Research",
    title: "Sabahın alimləri",
    meta: "Author and team leader · participation in a school research programme",
    text: "Implemented FGSM on ResNet-18; tested 10 perturbation strengths on 1,000 images; accuracy fell from 85% to 42%."
  },
  {
    category: "Academic",
    title: "National subject olympiads",
    meta: "Informatics, mathematics, physics · multi-year training",
    text: "Trained in algorithms, data structures, mathematics, and physics. National informatics bronze, 16th of 2,895."
  },
  {
    category: "Software",
    title: "Independent software practice",
    meta: "Self-taught C++, Java, Python, and application work",
    text: "Games, websites, tools, and automation built from scratch, including FindTab (Flutter + Supabase)."
  },
  {
    category: "Robotics",
    title: "Arduino and ESP32",
    meta: "Personal electronics · distinct from SITE 1101 Project 3",
    text: "Assemble and program small robotics projects; transistors, digital electronics, embedded systems."
  },
  {
    category: "Organising",
    title: "Max College chess",
    meta: "Weekly tournaments · organiser",
    text: "Coordinate players and matches; practice in planning and competitive decision-making."
  },
  {
    category: "Teaching",
    title: "Informal teaching during village visits",
    meta: "Relatives’ children · 10+ villages",
    text: "Share school knowledge and keep curiosity going outside the curriculum."
  },
  {
    category: "Sport",
    title: "Football, volleyball, capoeira",
    meta: "Defensive midfielder · independent capoeira practice",
    text: "Team sport plus a separate physical practice. ASL, Braille, and Morse explored as other forms of encoding."
  },
  {
    category: "Art",
    title: "Jollie Publication / Petrichor",
    meta: "Traditional artwork and poetry",
    text: "Selected for publication in the Petrichor poem book."
  }
];
