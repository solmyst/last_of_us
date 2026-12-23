// lib/data.ts
// All portfolio content lives here. Components just render this data.
// Update here only — never hardcode content in JSX.

export type ProjectStatus = "live" | "shipped" | "wip" | "academic" | "pilot" | "demo";

export interface Project {
  id: string;
  number: string;
  status: ProjectStatus;
  name: string;
  tagline: string;
  userProblem: string;       // PM voice — what user pain does this solve?
  outcome: string;           // measurable or technical win
  whatIBuilt: string;        // engineer voice — the technical description
  decisions: Decision[];     // the key architectural/product decisions made
  stack: string[];
  image?: string;            // path to project mockup/screenshot
  links: {
    live?: string;
    github?: string;
    caseStudy?: string;
  };
  featured?: boolean;
}

export interface Decision {
  id: string;
  date: string;              // e.g. "Jan 2025"
  context: "architecture" | "product" | "build" | "scope";
  statement: string;         // "I chose X over Y"
  optionA: { label: string; why: string };
  optionB: { label: string; why: string };
  chose: "A" | "B";
  because: string;           // honest reasoning including tradeoffs
  wouldDoDifferently: string;
}

export interface SkillGroup {
  label: string;
  mode: "engineering" | "product" | "both";
  skills: Array<{
    name: string;
    level: "primary" | "production" | "learning" | "exploring" | "listed";
    note?: string;
  }>;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  tech: string[];
}

// ─── THE LAB ────────────────────────────────────────────────────────────────
// Builds from my GitHub that sit outside the nine case studies. Every line below is taken
// from the repository's own README, including what each one does not do.
export interface LabProject {
  id: string;
  name: string;
  tagline: string;
  status: "live" | "prototype" | "private" | "open source";
  idea: string;
  outcome: string;
  whatIBuilt: string;
  limits: string;
  stack: string[];
  links: { live?: string; github: string };
}
export const labProjects: LabProject[] = [
  {
    id: "daykit",
    name: "Daykit",
    tagline: "56 private browser tools. No uploads, no sign-up.",
    status: "live",
    idea: "Everyday jobs like merging a PDF or compressing an image should not need an account or a server that sees your files.",
    outcome: "56 working tools, including a full PDF editor with signing, across PDF, image, text, developer, calculators, productivity and media. It installs as an offline-capable web app, and the main bundle is about 81 KB gzipped.",
    whatIBuilt: "Files stay in browser memory, PDF work runs in a Web Worker, and the text, encoding and audio engines are pure and tested. Tests, a dependency audit and a deploy run on every push to main.",
    limits: "File tasks are capped at 50 MB. Numeric tools use JavaScript floating point, so they are everyday utilities, not accounting software.",
    stack: ["React", "Vite", "Web Workers", "Web Crypto", "PWA", "GitHub Actions"],
    links: { live: "https://daykit.anush.tech/", github: "https://github.com/solmyst/Daykit" },
  },
  {
    id: "meetingport",
    name: "Meetingport",
    tagline: "Do an anime hand sign on camera and vanish from the call.",
    status: "open source",
    idea: "Video calls show whatever the webcam sees. Meetingport sits between the webcam and the call: make a hand sign, an effect plays, and the meeting sees your empty room instead.",
    outcome: "A working local app for Google Meet, Zoom and Teams through a virtual camera. Seven gestures, including Instant Transmission, Shadow Clone and a snap that also mutes the mic. 130 automated tests run in CI.",
    whatIBuilt: "MediaPipe segmentation and hand landmarks feed a plain-Python gesture classifier and state machine that tests drive without a camera. The empty room is learned only from frames where you do not cover a pixel. Effects are a function of time, so reappearing plays them backwards.",
    limits: "Needs OBS Virtual Camera (or v4l2loopback on Linux) and Python 3.10–3.12. Gesture reliability depends on lighting and framing.",
    stack: ["Python", "MediaPipe", "OpenCV", "NumPy", "pyvirtualcam", "pytest", "GitHub Actions"],
    links: { github: "https://github.com/solmyst/Meetingport" },
  },
  {
    id: "chat-analyzer",
    name: "AI Chat Analyzer",
    tagline: "Your WhatsApp chat, analysed and Wrapped. Locally.",
    status: "open source",
    idea: "Local-first conversation intelligence with no accounts and no cloud. Upload a WhatsApp export and see who talks to whom, about what, and how that changed.",
    outcome: "Parser, analytics, relationship graph, topics and timeline, 12 AI report modes, Ask AI and a Spotify-Wrapped style story. 133 backend tests.",
    whatIBuilt: "A FastAPI and SQLite backend with a WhatsApp parser, a networkx relationship graph and VADER sentiment. The Wrapped story is computed from real numbers, not invented by the model. AI runs on the Gemini free tier or a copy-paste prompt.",
    limits: "WhatsApp exports have no reply metadata, so replies are inferred from message order. Local only, with no hosted demo.",
    stack: ["Python", "FastAPI", "SQLite", "networkx", "VADER", "Gemini", "Next.js", "Recharts"],
    links: { github: "https://github.com/solmyst/ai_chat" },
  },
  {
    id: "truthgraph",
    name: "TruthGraph AI",
    tagline: "Not just an answer: why you should trust it.",
    status: "open source",
    idea: "TruthGraph extracts the factual claims in a text, finds evidence, and explains exactly how each trust score was computed. Most AI systems give answers; this one says why you should trust it.",
    outcome: "A claim verification engine with streaming results, URL and PDF input, four citation formats, a history dashboard and 25 offline tests. It runs free, with a mock or a local Ollama model.",
    whatIBuilt: "A pipeline of claim extraction, Wikipedia evidence retrieval, stance judging and an explainable trust score. The score is deterministic: 30% source credibility, 35% agreement, 15% quantity, 20% no contradiction. Hybrid retrieval fuses BM25, MiniLM embeddings and a source-trust prior, and a graph-based fake-news classifier ships alongside.",
    limits: "The default mock judge uses honest heuristics with low confidence. There is no hosted demo yet.",
    stack: ["Python", "FastAPI", "Graph neural networks", "Sentence embeddings", "BM25", "SQLite", "Ollama", "Docker", "TypeScript"],
    links: { github: "https://github.com/solmyst/TruthGraph-AI-" },
  },
  {
    id: "context-os",
    name: "Context OS",
    tagline: "A private memory for your work and career.",
    status: "open source",
    idea: "Work context gets lost, so Context OS keeps original sources, structured memory and curated context packs distinct. Nothing is invented: verified claims need an outcome and a source.",
    outcome: "Projects with tasks, decisions, risks, meetings and evidence; a memory inbox with accept, correct and supersede; context packs exported as Markdown or JSON; verified career evidence for resumes.",
    whatIBuilt: "Every record belongs to one project, and ownership is checked on every read and write. Updates use version-checked atomic writes with an activity trail. Tokens are random 256-bit secrets stored only as digests.",
    limits: "No generative provider, embeddings or backup restore in this release. The hosted app needs the owner's sign-in.",
    stack: ["TypeScript", "Drizzle ORM", "D1 (SQLite)", "MCP"],
    links: { github: "https://github.com/solmyst/Context_os" },
  },
  {
    id: "synapse",
    name: "Synapse Company Brain",
    tagline: "A company's memory: who decided what, and why.",
    status: "prototype",
    idea: "When people change roles, the reasoning behind their work leaves with them. Synapse explores keeping that context: decisions, owners and dependencies.",
    outcome: "A working browser prototype and a researched production blueprint: knowledge map, an Ask-the-brain that cites sources or abstains, human review, decision memory, handover and approval flows, and simulated access roles.",
    whatIBuilt: "Deterministic retrieval with source references and abstention, a review step where an author cannot approve their own update, and five simulated roles with audit views. No build step and no dependencies.",
    limits: "No live model, connector or real authentication, and the sample data is fictional. The role switcher is a demo, not a security boundary.",
    stack: ["JavaScript (ES modules)", "localStorage", "Node test runner"],
    links: { github: "https://github.com/solmyst/Ai-brain" },
  },
];

// ─── PROJECTS ───────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: "krate",
    number: "001",
    status: "shipped",
    name: "krate",
    tagline: "A container runtime built from scratch in Go.",
    userProblem: "Docker abstracts everything, but understanding containerization requires diving into Linux primitives. Developers need a clear, minimal implementation of namespaces, cgroups, and overlay FS to understand container runtimes without the bloat.",
    outcome: "Successfully implemented process isolation (UTS/PID/NS/NET), resource limiting (cgroups v2), and copy-on-write filesystem (OverlayFS) with a web dashboard served by a custom Go HTTP daemon.",
    whatIBuilt: "Written in Go, utilizing raw system calls (clone, pivot_root, mount, unshare). Built a CLI with Cobra, a REST API with Gin, and a minimal Web UI dashboard for monitoring container memory and CPU usage in real-time.",
    decisions: [
      {
        id: "krate-go-vs-rust",
        date: "Apr 2026",
        context: "architecture",
        statement: "Go vs. Rust for container runtime from scratch",
        optionA: { label: "Go", why: "Better compatibility with Kubernetes ecosystems, faster prototyping, and native support for system calls via standard library package `syscall`." },
        optionB: { label: "Rust", why: "Superior safety guarantees and closer mapping to C system interfaces." },
        chose: "A",
        because: "Since standard runtimes like runc are built in Go, using Go allowed me to directly study and implement the same patterns (like the double-fork execution model) while keeping the code accessible to other backend engineers.",
        wouldDoDifferently: "Implement a proper network bridge (veth pairs) rather than just local unshare to allow containers to talk to the host network."
      }
    ],
    stack: ["Go", "Linux Namespaces", "cgroups v2", "OverlayFS", "Cobra", "Gin", "HTML5/JS"],
    image: "/projects/krate.png",
    links: {
      github: "https://github.com/solmyst/krate",
    },
    featured: true,
  },
  {
    id: "interview-ace",
    number: "002",
    status: "pilot",
    name: "InterviewAce",
    tagline: "Interview practice for candidates. A structured first round for hiring teams.",
    userProblem: "Candidates need realistic spoken practice and feedback they can act on. Hiring teams need a consistent first round that shows the evidence behind every answer, while people still make the decision.",
    outcome: "One product, two sides. B2C: voice interviews with Maya across six rounds, adaptive follow-ups, eight-dimension feedback and spoken retries in Answer Lab. B2B: a hiring workspace where companies build a role from their job description and rubric, share private candidate links and review transcripts, quoted evidence and reviewer notes. Company accounts are in early access.",
    whatIBuilt: "A React and TypeScript app on an Express API and SQLite, with practice and hiring kept in separate workspaces. NVIDIA inference powers questions and reports, AssemblyAI transcribes answers, Sarvam voices the interviewer, and MediaPipe reads camera landmarks on the device, so video is never recorded. Coding answers run against tests in five languages inside a bubblewrap sandbox with no network.",
    decisions: [
      {
        id: "ia-feedback-to-practice",
        date: "Oct 2026",
        context: "product",
        statement: "Turn a feedback report into a focused practice loop",
        optionA: { label: "Answer Lab", why: "Use transcript evidence, fixed checkpoints, spoken retries, and changed scenarios to make feedback actionable." },
        optionB: { label: "Report only", why: "Simpler to ship, but leaves the candidate to translate critique into practice." },
        chose: "A",
        because: "A score alone does not tell a candidate what to practice next. Answer Lab connects feedback to retry and transfer attempts while preserving original interview scores. Exact quote checks establish transcript provenance; they do not validate the model's interpretation.",
        wouldDoDifferently: "Validate coaching quality and learning outcomes with expert review before a broader public launch."
      },
      {
        id: "ia-b2c-and-b2b",
        date: "Dec 2026",
        context: "product",
        statement: "Take the practice product to hiring teams too",
        optionA: { label: "B2C and B2B on one engine", why: "The same interviewer, transcripts and evidence serve a candidate practising and a company screening a role." },
        optionB: { label: "Stay consumer-only", why: "A simpler product, but individual practice is a hard market to monetise." },
        chose: "A",
        because: "Companies already need a consistent first round, and the evidence model built for coaching is exactly what a reviewer needs. Practice and hiring stay in separate workspaces, and scores are framed as evidence for a human decision, never the decision itself.",
        wouldDoDifferently: "Define the hiring pilot's success metric with the first company accounts before widening early access."
      }
    ],
    stack: ["React", "TypeScript", "Express", "SQLite", "NVIDIA", "AssemblyAI", "Sarvam", "MediaPipe", "bubblewrap"],
    image: "/projects/interviewace.jpg",
    links: {
      github: "https://github.com/solmyst/AI-Powered-Interview-Coaching",
      live: "https://anvaya.indiasouthcentral.cloudapp.azure.com/interviewace/",
    },
    featured: true,
  },
  {
    id: "resume-tailor",
    number: "003",
    status: "live",
    name: "AI Resume Tailor",
    tagline: "Tailor a resume to the role, with context.",
    userProblem: "I noticed students spending hours manually tweaking resumes for different job descriptions. Instead of generic keyword stuffing, they needed a smart engine that understands semantic context and maps skills directly to JD requirements automatically.",
    outcome: "Built and launched a platform that improves ATS alignment through automated scoring, job-description-based optimization, and RAG-driven semantic matching.",
    whatIBuilt: "Designed a resume-tailoring workflow that compares a candidate's experience with a job description, scores alignment, and uses retrieval-augmented generation to support relevant edits.",
    decisions: [
      {
        id: "rt-backend-choice",
        date: "Jul 2025",
        context: "build",
        statement: "Python/Flask vs. Node.js for the tailoring engine",
        optionA: { label: "Python/Flask", why: "Rich NLP ecosystem (spaCy, Transformers) and easy model integration." },
        optionB: { label: "Node.js", why: "Consistent stack with the frontend, faster for I/O bound tasks." },
        chose: "A",
        because: "The core value of this app is NLP accuracy. Python's mature libraries for PDF parsing and semantic analysis saved months of dev time compared to building equivalent logic in Node.",
        wouldDoDifferently: "Use a task queue like Celery for the tailoring process to avoid blocking the API worker during heavy AI inference."
      }
    ],
    stack: ["React 18", "Python Flask", "spaCy", "Tailwind CSS", "OpenAI GPT", "TypeScript"],
    image: "/projects/AI-resume-tailor.png",
    links: {
      github: "https://github.com/solmyst/ai-resume-tailor",
      live: "https://solmyst.github.io/ai-resume-tailor/",
    },
    featured: true,
  },
  {
    id: "memeforge",
    number: "004",
    status: "live",
    name: "MemeForge AI",
    tagline: "Local-first AI meme generation. Snap, Roast, Repeat.",
    userProblem: "I wanted to build a native-feeling app for generating culturally specific, 'unhinged' memes. The challenge was doing this entirely on-device to ensure maximum privacy without relying on expensive, generic cloud APIs.",
    outcome: "100% local inference via Ollama. Features multiple humor personalities including 'GenZ Brainrot' and 'Desi Roast'. Works offline and is PWA-ready.",
    whatIBuilt: "Next.js 14 app hitting local Ollama (Llava/Moondream) for vision-to-caption. Custom HTML5 Canvas engine for baking captions onto images. PWA manifest for native-like installation.",
    decisions: [
      {
        id: "mf-local-vs-cloud",
        date: "Mar 2025",
        context: "architecture",
        statement: "Ollama vs. OpenAI Vision",
        optionA: { label: "Local Ollama", why: "Zero cost, private, works offline." },
        optionB: { label: "OpenAI API", why: "Better accuracy, no local GPU requirement." },
        chose: "A",
        because: "The 'Privacy and Performance' trade-off favored local. For a meme app, the fun is in the speed and 'unhinged' local model outputs.",
        wouldDoDifferently: "Implement a WebGL-based image editor for more complex filters before captioning."
      }
    ],
    stack: ["Next.js 14", "Ollama", "PWA", "TypeScript", "Tailwind CSS", "Canvas API"],
    image: "/projects/memeforge.png",
    links: {
      github: "https://github.com/solmyst/MemeForge-AI",
      live: "https://solmyst.github.io/MemeForge-AI/",
    },
    featured: true,
  },
  {
    id: "f1-dashboard",
    number: "005",
    status: "live",
    name: "F1 Pit Wall Dashboard",
    tagline: "High-performance Electron telemetry widget with CSS3 animations.",
    userProblem: "To create a cinematic, 'Always-on-Top' race tracking experience, standard web apps fall short. The technical goal was to engineer a native desktop widget that delivers real-time telemetry with zero lag and frameless OS integration.",
    outcome: "Engineered a unique 'Morphing Window' that shrinks from a full dashboard to a compact desktop widget. Implemented dynamic team-based theming for all 11 F1 teams.",
    whatIBuilt: "Native desktop app via Electron. Built a high-fidelity UI with vanilla JS and CSS keyframe animations for that 'racing feel'. Integrated a live race simulation and team radio ticker.",
    decisions: [
      {
        id: "f1-electron-vs-web",
        date: "Jan 2025",
        context: "architecture",
        statement: "Electron vs. Standard Web App",
        optionA: { label: "Electron Native", why: "Allows 'Always-on-Top' widgets and frameless windows." },
        optionB: { label: "Web PWA", why: "Better cross-platform compatibility, no install needed." },
        chose: "A",
        because: "The 'Pit Wall' widget mode required native OS features like frameless windows and being able to stay on top of other apps while the user works.",
        wouldDoDifferently: "Use a lighter framework like Tauri to reduce the bundle size from 80MB to <10MB."
      }
    ],
    stack: ["Electron", "Vanilla JS", "CSS3 Animations", "PWA", "Node.js"],
    image: "/projects/F1.png",
    links: {
      github: "https://github.com/solmyst/f1-dashboard",
      live: "https://solmyst.github.io/f1-dashboard/",
    },
    featured: false,
  },
  {
    id: "trip-helper",
    number: "006",
    status: "shipped",
    name: "Trip Helper (Indian Roads)",
    tagline: "Road trip planning with accurate toll and fuel estimates.",
    userProblem: "Indian highway travelers struggle with unpredictable toll costs and fuel estimation. Generic maps don't provide a granular expense breakdown for specific car models.",
    outcome: "Built an end-to-end trip planner that estimates tolls, fuel, and even food expenses. Integrated standard Indian emergency services and highway helplines.",
    whatIBuilt: "Flutter mobile app with a Spring Boot (Java) backend. Implemented a Haversine-based distance calculation and a custom toll plaza matching algorithm. Persistent user data via MySQL.",
    decisions: [
      {
        id: "th-spring-boot",
        date: "Oct 2024",
        context: "architecture",
        statement: "Spring Boot vs. Firebase for Backend",
        optionA: { label: "Spring Boot + MySQL", why: "Relational data for complex trip models, total control over logic." },
        optionB: { label: "Firebase", why: "Real-time updates, no server management, faster prototyping." },
        chose: "A",
        because: "I wanted to master the enterprise Java stack. The structured nature of trip data (users, cars, tolls, segments) fit perfectly with a relational database and Spring's robust API patterns.",
        wouldDoDifferently: "Integrate a real-time toll API (like FASTag data) instead of relying on a hardcoded plaza database."
      }
    ],
    stack: ["Flutter", "Dart", "Spring Boot", "MySQL", "Java", "Provider"],
    image: "/projects/trip-optimizer.png",
    links: {
      github: "https://github.com/solmyst/Trip_Helper",
    },
    featured: false,
  },
  {
    id: "sand-art",
    number: "007",
    status: "live",
    name: "Interactive Sand Simulator",
    tagline: "Physics-based particle art in your browser.",
    userProblem: "Most browser experiments lack realistic physics. I wanted to create a zen-like experience that correctly simulates gravity, friction, and particle collision.",
    outcome: "Fluid 60FPS simulation of thousands of sand particles. Implemented Rainbow and Mirror modes for symmetrical art creation.",
    whatIBuilt: "Built with p5.js using a grid-based particle system. Optimized for performance by only calculating physics for 'active' particles. Responsive canvas that adapts to screen size.",
    decisions: [
      {
        id: "sa-p5js",
        date: "Nov 2024",
        context: "build",
        statement: "p5.js vs. Vanilla Canvas API",
        optionA: { label: "p5.js", why: "Excellent abstractions for particle math and easy input handling." },
        optionB: { label: "Vanilla Canvas", why: "Absolute maximum performance, zero dependency weight." },
        chose: "A",
        because: "p5.js allowed me to focus on the 'fun' (the physics algorithms) rather than the boilerplate of canvas management. The overhead was negligible for this scale.",
        wouldDoDifferently: "Move the physics calculations to a Web Worker to keep the UI perfectly smooth regardless of particle count."
      }
    ],
    stack: ["JavaScript", "p5.js", "HTML5 Canvas", "CSS3"],
    image: "/projects/sand-art.png",
    links: {
      github: "https://github.com/solmyst/Sand-falling-project",
      live: "https://solmyst.github.io/Sand-falling-project/",
    },
    featured: false,
  },
  {
    id: "ascii-camera",
    number: "008",
    status: "demo",
    name: "ASCII Video Filter",
    tagline: "The world through a developer's eyes.",
    userProblem: "Boring video feeds. I wanted to turn reality into code in real-time.",
    outcome: "Zero-latency ASCII transformation of live video. Correctly maps pixel luminosity to character density.",
    whatIBuilt: "TypeScript implementation using a hidden canvas for pixel sampling. Optimized character lookup using a pre-calculated density string. Fully responsive camera interface.",
    decisions: [
      {
        id: "ac-ts-choice",
        date: "Oct 2024",
        context: "build",
        statement: "TypeScript vs. JavaScript",
        optionA: { label: "TypeScript", why: "Type safety for complex pixel buffer manipulations." },
        optionB: { label: "JavaScript", why: "Zero build step, faster 'edit-and-refresh' cycle." },
        chose: "A",
        because: "Pixel manipulation code is notoriously buggy. Having types for the `Uint8ClampedArray` and canvas contexts saved countless hours of debugging 'undefined' values in the render loop.",
        wouldDoDifferently: "Use WebGL shaders to perform the ASCII mapping on the GPU for even higher resolution support."
      }
    ],
    stack: ["TypeScript", "Canvas API", "Webcam API", "CSS Grid"],
    image: "/projects/ASCII.png",
    links: {
      github: "https://github.com/solmyst/ascii-camera",
      live: "https://solmyst.github.io/ascii-camera/",
    },
    featured: false,
  },
  {
    id: "relay-voice",
    number: "009",
    status: "demo",
    name: "Relay Voice",
    tagline: "Better conversations. Clearer next steps.",
    userProblem: "Teams exploring AI calling need to test a real conversation and inspect what happened afterward, before connecting phone lines or automating customer actions.",
    outcome: "A single-workspace browser voice demo with English, Hindi, and Hinglish conversations, automatic interruption, session memory, saved transcripts, operator-reviewed follow-up tasks, four demo flows and time-limited trial workspaces. An optional telephone bridge exists but has not yet carried a real call; CRM and calendar actions stay disabled.",
    whatIBuilt: "A FastAPI workspace with SQLite persistence, agent and contact management, a call studio, and history. Gnani provides streaming speech with a distinct voice per agent, Groq Qwen drives conversation with a Gemini fallback behind a circuit breaker, and Silero detects interruptions. Structured request review ties extracted preferences to customer transcript evidence.",
    decisions: [
      {
        id: "relay-review-before-action",
        date: "Oct 2026",
        context: "scope",
        statement: "Validate conversations before enabling external actions",
        optionA: { label: "Browser voice + operator review", why: "Inspect transcript evidence and corrections before saving a workspace-local lead or task." },
        optionB: { label: "Telephone and CRM automation", why: "A broader workflow, with additional integration and operational requirements." },
        chose: "A",
        because: "The demo separates conversational quality from external execution. Operators can review evidence, correct details, and assign follow-ups without implying a phone call, calendar booking, or CRM update occurred.",
        wouldDoDifferently: "Validate one pilot workflow and its measurable outcome before expanding into multi-tenant SaaS or telephony."
      }
    ],
    stack: ["Python", "FastAPI", "SQLite", "JavaScript", "Gnani", "Groq", "Gemini", "Silero VAD"],
    image: "/projects/relay-voice.png",
    links: { github: "https://github.com/solmyst/calling-sas", live: "https://solmyst.github.io/calling-sas/" },
    featured: true,
  },
];

// ─── STANDALONE DECISIONS LOG ─────────────────────────────────────────────────
// Sorted newest-first

const firstDecision = (id: string) => projects.find(project => project.id === id)?.decisions.slice(0, 1) ?? [];

export const decisionsLog: Decision[] = [
  ...["interview-ace", "relay-voice", "krate", "resume-tailor"].flatMap(firstDecision),
  {
    id: "global-state-management",
    date: "May 2025",
    context: "architecture",
    statement: "Context API vs. Zustand for Global State",
    optionA: { label: "React Context API", why: "No extra dependencies, built-in to React core." },
    optionB: { label: "Zustand", why: "Minimal boilerplate, optimized re-renders out of the box." },
    chose: "B",
    because: "For complex apps like the AI Interview Coach, managing state transitions (listening, processing, speaking) with Context led to unnecessary re-renders of the entire UI. Zustand's selector-based approach kept the 60FPS requirement intact.",
    wouldDoDifferently: "Use a more structured state machine (like XState) for the interview flow to handle edge cases in voice interruption better."
  },
  ...firstDecision("memeforge"),
  {
    id: "ui-styling-strategy",
    date: "Feb 2025",
    context: "build",
    statement: "Tailwind CSS vs. Styled Components",
    optionA: { label: "Tailwind CSS", why: "Rapid prototyping, zero runtime overhead, consistent design tokens." },
    optionB: { label: "Styled Components", why: "True CSS-in-JS, better for component-specific logic." },
    chose: "A",
    because: "Iterative design is key for my projects. Tailwind allowed me to tweak high-fidelity Bento layouts in real-time without context-switching to CSS files. The production bundle size wins were also significant.",
    wouldDoDifferently: "Establish a more rigid set of design tokens earlier to avoid 'utility bloat' in the JSX."
  },
  ...firstDecision("f1-dashboard"),
];

export const featuredProjectIds = ["interview-ace", "relay-voice", "krate", "resume-tailor"];

export const experienceIntro = "Four product internships at Park+, with increasing ownership across motor insurance, automotive discovery, and consumer trust.";

export const experiences: Experience[] = [
  {
    id: "park-plus-product",
    role: "Product Intern, Motor Insurance",
    company: "Park+",
    period: "June 2025 - August 2025",
    location: "Gurugram, India",
    description: "Part of the core team that grew Motor Insurance from soft launch to 7× DAU and 12× daily policy sales in eight weeks.",
    achievements: [
      "Joined the Motor Insurance team during the soft-launch phase, conducting 60–80 customer feedback calls daily (1,000+ total interactions) to identify friction points across the insurance purchase journey.",
      "Translated user insights into PRDs, user flows, and wireframes, redesigning key parts of the funnel including vehicle verification, quote discovery, policy comparison, and pricing presentation before the full-scale launch.",
      "Pitched and launched a WhatsApp re-engagement channel, segmenting users based on policy-expiry behavior and delivering 49K+ targeted messages that generated 3K+ app opens (~6% open rate) and reactivated high-intent users.",
      "Part of the core team that scaled the Motor Insurance vertical from 2,000 to 14,000 DAU (7x) and daily policy sales from 5 to 60 (12x) within 8 weeks, while building internal tooling and workflow automations that drove 15+ additional policy conversions per day."
    ],
    tech: ["User Research", "PRDs", "Funnel Optimization", "User Flows", "Re-engagement"]
  },

  {
    id: "park-plus-discovery",
    role: "Product Intern, Automotive & Discovery",
    company: "Park+",
    period: "January 2025 - March 2025",
    location: "Gurugram, India",
    description: "Improved test-drive booking and helped build the dealer and vehicle review ecosystem with product, design, and engineering teams.",
    achievements: [
      "Analysed friction in test-drive booking and lead management, informing a funnel redesign that grew daily bookings from 50 to 100+ (2×).",
      "Defined user flows and feature specifications for Dealer Review and Test Drive Review, generating 150+ reviews in the first week and scaling to 200+ dealer reviews and 250+ vehicle reviews daily."
    ],
    tech: ["Funnel Analysis", "User Flows", "Feature Specifications", "Stakeholder Management"]
  },
  {
    id: "park-plus-growth",
    role: "Product Intern, Execution & Growth",
    company: "Park+",
    period: "June 2024 - August 2024",
    location: "Gurugram, India",
    description: "Turned a trust barrier in the test-drive journey into Phonebook, a social-discovery feature built around people users already knew.",
    achievements: [
      "Identified that users lacked confidence in dealers and vehicle recommendations, limiting trust in the test-drive journey.",
      "Proposed and launched Phonebook to surface trusted contacts who owned a car or had taken a test drive through Park+.",
      "Scaled the feature to 4,000+ DAU by syncing and matching 1Cr+ user contacts against the Park+ network.",
      "Built prototypes and collaborated on contact-sync infrastructure and matching logic to enable trust-based discovery."
    ],
    tech: ["Product Discovery", "Prototyping", "Social Discovery", "Feature Rollout"]
  },
  {
    id: "park-plus-foundations",
    role: "Product Intern, Onboarding & Foundations",
    company: "Park+",
    period: "January 2024 - March 2024",
    location: "Gurugram, India",
    description: "Built a foundation in product management through product discovery, planning, and execution discussions.",
    achievements: [
      "Participated in product discovery, planning, and execution discussions to understand how ideas become features.",
      "Developed technical understanding by collaborating closely with engineering teams during feature development."
    ],
    tech: ["Product Discovery", "Planning", "Engineering Collaboration"]
  }
];

// ─── SKILLS ──────────────────────────────────────────────────────────────────

export const skillGroups: SkillGroup[] = [
  {
    label: "Product",
    mode: "product",
    skills: ["PRDs", "Funnel Optimization", "A/B Thinking", "User Research", "GTM", "Feature Rollout", "Stakeholder Management"].map(name => ({ name, level: "listed" as const })),
  },
  {
    label: "Data",
    mode: "both",
    skills: ["SQL", "Metabase", "Funnel Analysis", "Excel", "Google Sheets"].map(name => ({ name, level: "listed" as const })),
  },
  {
    label: "Design",
    mode: "product",
    skills: ["Figma", "Visily", "Wireframing", "Prototyping", "User Flows"].map(name => ({ name, level: "listed" as const })),
  },
  {
    label: "Languages",
    mode: "engineering",
    skills: ["C++", "Python", "JavaScript", "TypeScript"].map(name => ({ name, level: "listed" as const })),
  },
  {
    label: "Frameworks",
    mode: "engineering",
    skills: ["React", "Next.js", "Node.js", "FastAPI", "Flask"].map(name => ({ name, level: "listed" as const })),
  },
  {
    label: "Tools",
    mode: "both",
    skills: ["Git", "Docker", "GCP", "Firebase", "Vercel", "GitHub Actions", "Jira", "Notion", "Postman", "MoEngage"].map(name => ({ name, level: "listed" as const })),
  },
  {
    label: "Databases",
    mode: "engineering",
    skills: ["PostgreSQL", "SQLite", "Redis", "ChromaDB"].map(name => ({ name, level: "listed" as const })),
  },
  {
    label: "Concepts",
    mode: "engineering",
    skills: ["DSA", "System Design", "LLM Integration", "RAG", "REST APIs", "CI/CD"].map(name => ({ name, level: "listed" as const })),
  },
];

// ─── PROOF BANNER ─────────────────────────────────────────────────────────────

export const proofStats = [
  { value: "4", label: "Product Internships" },
  { value: "7x", label: "Motor Insurance DAU" },
  { value: "12x", label: "Daily Policy Sales" },
  { value: "10+", label: "Projects Built" },
  { value: "500+", label: "DSA Problems Solved" },
];

export const proofAttribution = "Motor Insurance results achieved as part of the Park+ core team: 2K to 14K DAU and 5 to 60 daily policy sales in eight weeks.";

// ─── CASE STUDIES (PM PROOF) ──────────────────────────────────────────────────

export interface CaseStudy {
  id: string;
  title: string;
  company: string;
  period: string;
  problem: string;
  whatIDid: string;
  result: string;
  metrics: { value: string; label: string }[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "phonebook",
    title: "Phonebook — Trust-Based Discovery",
    company: "Park+",
    period: "Jun–Aug 2024",
    problem: "Users lacked confidence in dealer and vehicle recommendations, limiting conversions in the test-drive journey. Trust was the bottleneck.",
    whatIDid: "Proposed and launched Phonebook — a feature that synced user contacts and surfaced trusted connections who owned a car or had taken a test drive through Park+. Built prototypes and collaborated on the contact-sync infrastructure and matching logic.",
    result: "Scaled to 4,000+ DAU by matching 1Cr+ user contacts against the Park+ network, turning personal trust into a product lever for discovery.",
    metrics: [
      { value: "4K+", label: "Daily Active Users" },
      { value: "1Cr+", label: "Contacts Synced" },
    ],
  },
  {
    id: "whatsapp-reengagement",
    title: "WhatsApp Re-Engagement Channel",
    company: "Park+",
    period: "Jun–Aug 2025",
    problem: "High-intent users were dropping off after viewing insurance quotes. The existing push-notification and in-app channels had low reactivation rates for users whose policies were nearing expiry.",
    whatIDid: "Pitched and launched a WhatsApp re-engagement channel. Segmented users based on policy-expiry behaviour and designed targeted message sequences. Coordinated with engineering on delivery infrastructure.",
    result: "Delivered 49K+ targeted messages that generated 3K+ app opens (~6% open rate), reactivating high-intent users and contributing to the funnel that grew daily policy sales from 5 to 60.",
    metrics: [
      { value: "49K+", label: "Messages Sent" },
      { value: "3K+", label: "App Opens" },
      { value: "~6%", label: "Open Rate" },
    ],
  },
  {
    id: "test-drive-funnel",
    title: "Test-Drive Booking Funnel Redesign",
    company: "Park+",
    period: "Jan–Mar 2025",
    problem: "Daily test-drive bookings were plateauing at 50, with significant friction in the booking and lead management funnel.",
    whatIDid: "Analysed friction points across the test-drive booking flow. Defined user flows and feature specifications for Dealer Reviews and Test Drive Reviews in collaboration with product, design, and engineering teams.",
    result: "Daily bookings grew from 50 to 100+ (2x). The review ecosystem generated 150+ reviews in the first week and scaled to 200+ dealer reviews and 250+ vehicle reviews daily.",
    metrics: [
      { value: "2x", label: "Daily Bookings" },
      { value: "200+", label: "Dealer Reviews/Day" },
      { value: "250+", label: "Vehicle Reviews/Day" },
    ],
  },
];

// ─── CURRENTLY BLOCK ─────────────────────────────────────────────────────────

export const currently = {
  building: "InterviewAce, Relay Voice and Meetingport",
  learning: "System design at scale, Advanced Go patterns, LLM Agents",
  reading: "Inspired by Marty Cagan and Clean Architecture",
  listening: "Lofi Beats for deep work",
};

// ─── PERSONAL ─────────────────────────────────────────────────────────────────

export const personal = {
  name: "Anush Gupta",
  handle: "sol / solmyst",
  university: "JECRC University (CS, AI & ML — Xebia Specialization)",
  year: "B.Tech CS (AI & ML) — Class of 2027",
  educationPeriod: "August 2023 - April 2027",
  graduating: "2027",
  email: "anushgupta105@gmail.com",
  github: "https://github.com/solmyst",
  leetcode: "https://leetcode.com/anushgupta105/",
  linkedin: "https://linkedin.com/in/anushgupta105",
  twitter: "https://x.com/GuptaAnush105",
  resume: "/Anush-Gupta-Product-Resume.pdf",
  openTo: "product management internships + full-time roles",
  outsideCode: "I’m a guitarist, video editor, gamer, and F1 fan who loves the blend of high-performance engineering and premium design. I enjoy building products and experiences that I’d genuinely want to use every day.",
  certifications: [
    "Google Cloud — RAG; GenAI Apps with Gemini and Streamlit",
    "JPMorgan Chase (Forage) — Software Engineering Job Simulation",
    "Microsoft & LinkedIn — Career Essentials in Software Development"
  ],
  terminalProfile: {
    roles: ["Product Manager", "Full-Stack Builder"],
    status: "Thinks in funnels. Measures outcomes.",
    stack: ["React", "Next.js", "Python", "SQL"],
    learning: ["System Design", "LLM Integration", "RAG"]
  }
};

export const timeline = [
  {
    year: "Now",
    title: "Building and interviewing",
    description: "Shipping krate (container runtime in Go), deepening system design, and actively looking for product roles where I can own outcomes end to end."
  },
  {
    year: "2026",
    title: "From practice to conversation",
    description: "Evolved InterviewAce into a voice-first coaching pilot with Answer Lab. Built Relay Voice, a browser voice demo with interruption, session memory, and operator-reviewed follow-ups."
  },
  {
    year: "2026",
    title: "krate — container runtime from scratch",
    description: "Built a Linux container runtime in Go with namespaces, cgroups v2, and overlay FS. REST API daemon and real-time web dashboard for container lifecycle management."
  },
  {
    year: "2025",
    title: "Motor Insurance & AI products @ Park+",
    description: "Part of the core team that grew Motor Insurance from 2K to 14K DAU (7x) and daily policy sales from 5 to 60 (12x) in eight weeks. Built AI Interview Coach and AI Resume Tailor end to end."
  },
  {
    year: "2024",
    title: "Discovery, trust & growth @ Park+",
    description: "Doubled daily test-drive bookings, built the review ecosystem, and launched Phonebook (4,000+ DAU, 1Cr+ contacts synced)."
  },
  {
    year: "2023–2027",
    title: "B.Tech, CS (AI & ML)",
    description: "JECRC University, Xebia Specialization. Building depth in data structures, system design, full-stack development, and AI integration."
  }
];

// ─── NEW CENTRALIZED DATA ───────────────────────────────────────────────────

export const heroData = {
  roles: ["PRODUCT MANAGER", "BUILDER"],
  tagline: "Thinks in funnels. Builds in code. Measures in outcomes.",
  description: "Four product internships at Park+, with increasing ownership across insurance, automotive discovery, and consumer trust. I connect user research and product decisions with the technical depth to build and ship.",
};

export const dualIdentityData = {
  title: "What I Am",
  subtitle: "Two mindsets. One builder.",
  engineer: {
    title: "Engineer Mode",
    intro: "When I see a problem, I think:",
    bullets: [
      "What's the data model?",
      "Where are the failure points?",
      "What's the O(n) here?",
      "Can this be stateless?",
    ],
    stack: "C++ / Python / TypeScript / React / Next.js / PostgreSQL / Docker",
    learning: "system design, LLM integration, retrieval-augmented generation",
  },
  product: {
    title: "Product Mode",
    intro: "When I see a problem, I think:",
    bullets: [
      "Who is this actually for?",
      "What does success look like in 90 days?",
      "What's the riskiest assumption?",
      "What's the MVP surface area?",
    ],
    tools: "PRDs, funnel optimization, user research, GTM, feature rollout, stakeholder management",
    reading: "Inspired (Cagan), shaped thinking, outcome-based roadmaps",
  },
};

export const dualBrainData = {
  codeLines: [
    { text: "// memeforge — local inference", type: "comment" },
    { text: "import { Ollama } from 'ollama'", type: "import" },
    { text: "", type: "blank" },
    { text: "const generateMeme = async (", type: "code" },
    { text: "  image: File,", type: "code" },
    { text: "  context: string", type: "code" },
    { text: ") => {", type: "code" },
    { text: "  const model = new Ollama()", type: "code" },
    { text: "  // zero api cost. always.", type: "comment" },
    { text: "  return model.vision({", type: "code" },
    { text: "    model: 'llava',", type: "code" },
    { text: "    image, context", type: "code" },
    { text: "  })", type: "code" },
    { text: "}", type: "code" },
  ],
  pmItems: [
    { text: "User problem identified", done: true },
    { text: "Riskiest assumption: GPU availability", done: true },
    { text: "MVP scope locked", done: true },
    { text: "Privacy req: local-only", done: true },
    { text: "Success metric: zero API cost", done: true },
    { text: "Ship. Iterate.", done: false, active: true },
  ],
};

export const loadingScreenData = {
  lines: [
    { delay: 0, dur: 0, type: 'spacer' },
    { delay: 80, dur: 200, prefix: 'SYS', cls: 'text-white/20', text: 'initializing...' },
    { delay: 300, dur: 160, prefix: 'OK', cls: 'text-emerald-400', text: 'product manager · builder' },
    { delay: 500, dur: 120, prefix: 'BOOT', cls: 'text-white/80', text: 'launching portfolio...' },
  ]
};

export const easterEggData = {
  messages: [
    "$ system.init()",
    `$ loading_profile: solmyst`,
    "$ status: building_the_future",
    "$ diagnostic: checking_core_vitals...",
    "$ ----------------------------------",
    "$ engineering: [####################] 100%",
    "$ product_sense: [##################--] 90%",
    "$ aesthetic: [####################] 100%",
    "$ caffeination: [####################] 100%",
    "$ ----------------------------------",
    "$ recommendation: hire_immediately",
    `$ follow_link: github.com/solmyst`,
    `$ contact_established: anushgupta105@gmail.com`,
    "$ system: mission_accomplished.",
    "$ press ESC to return to reality",
  ]
};

export const footerData = {
  location: "Jaipur, RJ",
  status: "BUILDING",
};
