window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.projects = {
  course: [
    {
      id: "logic-gates",
      code: "SITE 1101 · Project 1",
      title: "Logic Gates on a Breadboard",
      role: "Team Captain",
      date: "17 October 2026",
      kind: "course",
      image: "assets/images/project-1-breadboard-1.webp",
      images: ["assets/images/project-1-breadboard-1.webp", "assets/images/project-1-breadboard-2.webp"],
      imageAlt:
        "Still from the Project 1 demonstration video of breadboard logic-gate construction.",
      video: "https://youtu.be/uUE0sUwJ3NE",
      summary:
        "A laboratory exercise in constructing digital logic from physical components rather than from simulation alone.",
      objective:
        "Build working logic gates on a breadboard and be able to explain how each gate follows from the underlying circuit.",
      contribution:
        "Researched how to construct each gate, built a NOR gate, built part of an XOR gate, and explained how to build an AND gate.",
      learned:
        "How common logic gates are assembled in hardware, and how to divide that work inside a team.",
      tools: ["Breadboard", "Logic gates", "Digital electronics"],
      missions: [
        {
          label: "Problem",
          text: "Translate abstract gate symbols into a circuit that can actually be wired and tested on a breadboard."
        },
        {
          label: "Approach",
          text: "Study each gate’s truth table and transistor-level idea, then assemble NOR first before attempting XOR."
        },
        {
          label: "Implementation",
          text: "Built NOR, contributed to XOR, and walked the team through AND construction."
        },
        {
          label: "Result",
          text: "A recorded demonstration of the build, and a clearer sense of how digital logic sits on physical hardware."
        }
      ]
    },
    {
      id: "hour-of-code",
      code: "SITE 1101 · Project 2 · Hour of AI",
      title: "Hour of AI: Sharing Our Knowledge of Algorithms",
      role: "Instructor, team",
      date: "SITE 1101, Fall 2026",
      kind: "course",
      image: "assets/images/project-2-teaching-1.webp",
      images: ["assets/images/project-2-teaching-1.webp", "assets/images/project-2-teaching-2.webp"],
      imageAlt: "Students presenting and teaching at Max College.",
      video: "https://www.youtube.com/watch?v=fXnwYJ5vvPM",
      summary:
        "We developed our understanding of algorithms and shared our knowledge with Max College. The Hour of Code campaign takes place each year during the Computer Science Education Week in December. Note: this year, it is called Hour of AI.",
      objective:
        "Develop our understanding of algorithms and communicate that knowledge to students at Max College.",
      contribution:
        "Worked with a team to develop our understanding of algorithms and share our knowledge with Max College during the Hour of AI campaign.",
      learned:
        "How explaining algorithms to others strengthens our own understanding and technical communication.",
      tools: ["Algorithms", "Hour of AI", "Technical communication"],
      missions: [
        {
          label: "Problem",
          text: "Develop our understanding of algorithms and share that knowledge with students at Max College."
        },
        {
          label: "Approach",
          text: "Take part in the Hour of Code campaign, known this year as Hour of AI."
        },
        {
          label: "Implementation",
          text: "Work as a team to share algorithmic knowledge with Max College."
        },
        {
          label: "Result",
          text: "A stronger understanding of algorithms through explaining and sharing them with others."
        }
      ]
    },
    {
      id: "robotics",
      code: "SITE 1101 · Project 3",
      title: "Robot Route Instructions",
      role: "Team Captain",
      date: "26 November 2026",
      kind: "course",
      image: "assets/images/project-3-route-1.webp",
      images: ["assets/images/project-3-route-1.webp", "assets/images/project-3-route-2.webp", "assets/images/project-3-robot-1.webp"],
      imageAlt:
        "Still from the Project 3 demonstration video of the course robotics task.",
      video: "https://youtu.be/PuHLJq71f1g",
      summary:
        "A robotics lab: instruct a provided robot so that it completes a given route.",
      objective:
        "Give the robot a working sequence of instructions and keep the hardware correctly assembled for the run.",
      contribution:
        "Helped write part of the code and checked that components on the robot were in place.",
      learned:
        "How a robot is instructed to finish a concrete task, and how software and hardware checks depend on each other.",
      tools: ["Robotics", "Embedded instructions", "Team hardware check"],
      missions: [
        {
          label: "Problem",
          text: "Finish a prescribed route with a robot whose parts and program both have to be correct."
        },
        {
          label: "Approach",
          text: "Split work between writing instructions and verifying physical assembly."
        },
        {
          label: "Implementation",
          text: "Contributed code and inspected placement of components before the run."
        },
        {
          label: "Result",
          text: "A recorded demonstration of the robotics task and a practical view of robot instruction."
        }
      ]
    }
  ],
  independent: [
    {
      id: "human-robot-safety",
      code: "Independent research",
      title: "Human–Robot Safety",
      role: "Co-author and team leader",
      date: "From June 2026, ongoing",
      kind: "independent",
      image: null,
      imageAlt: "",
      video: null,
      summary:
        "Student research group under Professor Guliev (MGIMO University). Lead work on human–robot safety.",
      objective:
        "Study how collaborative-robot safety modes are described in standards and in documented cases.",
      contribution:
        "Review 12–15 sources, model two ISO/TS 15066 modes in Python, analyse three cases, and manage schedule and slides.",
      learned:
        "How a safety standard becomes something you can model, and how to keep a small research team on a timetable.",
      tools: ["Python", "ISO/TS 15066", "Literature review"],
      missions: [
        {
          label: "Problem",
          text: "Describe human–robot safety in a way that is faithful to ISO/TS 15066 and to real incidents."
        },
        {
          label: "Approach",
          text: "Read the standard, implement two operating modes in Python, and read three cases against that model."
        },
        {
          label: "Implementation",
          text: "Source review, Python modelling, case analysis, and coordination of slides and schedule."
        },
        {
          label: "Result",
          text: "Ongoing co-authored research; not a finished public paper on this site."
        }
      ]
    },
    {
      id: "ai-explanations",
      code: "Independent research",
      title: "AI Explanations and Independent Problem-Solving",
      role: "Co-author",
      date: "From June 2026, ongoing",
      kind: "independent",
      image: null,
      imageAlt: "",
      video: null,
      summary:
        "Independent research on whether understanding an AI-generated explanation translates into being able to solve the next problem alone.",
      objective:
        "Separate perceived learning from actual independent problem-solving after reading model-generated explanations.",
      contribution:
        "Investigate the gap between following an explanation and transferring it to a new task.",
      learned:
        "That fluency with an explanation is not the same evidence as an unaided solution.",
      tools: ["Research design", "Evaluation"],
      missions: [
        {
          label: "Problem",
          text: "People often feel they have learned from an AI explanation. That feeling may not predict independent skill."
        },
        {
          label: "Approach",
          text: "Look at perceived versus actual learning after AI-generated explanations."
        },
        {
          label: "Implementation",
          text: "Ongoing independent study; methods are still in progress."
        },
        {
          label: "Result",
          text: "A live research question, not a completed finding to report here."
        }
      ]
    },
    {
      id: "fgsm-resnet",
      code: "Sabahın alimləri · participation",
      title: "FGSM on ResNet-18",
      role: "Author and team leader",
      date: "School research programme",
      kind: "independent",
      image: null,
      imageAlt: "",
      video: null,
      summary:
        "Implemented FGSM against ResNet-18 as part of Sabahın alimləri. This is participation in a research programme, not a competition medal.",
      objective:
        "Measure how image-classifier accuracy falls under a standard white-box adversarial perturbation.",
      contribution:
        "Implemented FGSM on ResNet-18; tested 10 perturbation strengths on 1,000 images, reducing accuracy from 85% to 42%.",
      learned:
        "How a small, well-defined attack can collapse accuracy, and how to report that drop without overstating the claim.",
      tools: ["PyTorch", "ResNet-18", "FGSM", "Adversarial ML"],
      missions: [
        {
          label: "Problem",
          text: "A classifier that looks accurate on clean images can fail under tiny, targeted perturbations."
        },
        {
          label: "Approach",
          text: "Use FGSM at ten strengths on a 1,000-image test set."
        },
        {
          label: "Implementation",
          text: "ResNet-18 + FGSM; record accuracy against perturbation strength."
        },
        {
          label: "Result",
          text: "Accuracy fell from 85% to 42% across the tested strengths."
        }
      ]
    },
    {
      id: "arduino-esp32",
      code: "Independent practice",
      title: "Arduino and ESP32 Electronics",
      role: "Individual practice",
      date: "Ongoing",
      kind: "independent",
      image: null,
      imageAlt: "",
      video: null,
      summary:
        "Personal work assembling and programming small robotics and electronics projects. Separate from the SITE 1101 robotics lab.",
      objective:
        "Learn embedded construction by building with Arduino, ESP32, transistors, and digital electronics.",
      contribution:
        "Assembled and programmed projects; experimented with transistors, electronics, and embedded systems.",
      learned:
        "That firmware and wiring errors present the same way until you isolate them.",
      tools: ["Arduino", "ESP32", "Transistors", "Digital electronics"],
      missions: [
        {
          label: "Problem",
          text: "Move from circuit diagrams to boards that actually run a program."
        },
        {
          label: "Approach",
          text: "Build small Arduino and ESP32 projects and debug hardware and code together."
        },
        {
          label: "Implementation",
          text: "Ongoing personal practice, not a single named competition robot."
        },
        {
          label: "Result",
          text: "Working familiarity with embedded parts used later in coursework."
        }
      ]
    },
    {
      id: "findtab",
      code: "Independent software",
      title: "FindTab",
      role: "Developer",
      date: "Personal project",
      kind: "independent",
      image: null,
      imageAlt: "",
      video: null,
      summary:
        "A Flutter application for live food-court table status and short reservations, with a web admin panel.",
      objective:
        "Show table occupancy in real time and let users reserve a table for a short window.",
      contribution:
        "Designed and built the app: table map, reservation timing, premium options, and an admin panel for tables, ads, and statistics.",
      learned:
        "How a client, a realtime backend, and an admin tool have to agree on the same status model.",
      tools: ["Flutter", "Supabase", "Provider", "Dart"],
      missions: [
        {
          label: "Problem",
          text: "Food-court tables change status quickly; a static map is already wrong."
        },
        {
          label: "Approach",
          text: "Realtime status (empty / reserved / occupied) and short reservation windows."
        },
        {
          label: "Implementation",
          text: "Flutter client, Supabase backend, admin panel for tables, ads, and CSV export."
        },
        {
          label: "Result",
          text: "A working educational/demo system, not a production food-court deployment."
        }
      ]
    }
  ]
};
