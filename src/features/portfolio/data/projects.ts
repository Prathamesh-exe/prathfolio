import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "pico",
    title: "Pico — Terminal Coding Agent",
    period: {
      start: "12.2026",
    },
    link: "https://github.com/Prathamesh-exe/pico",
    skills: [
      "Python",
      "AI Agents",
      "Tool Calling",
      "Model Runtime",
      "Langfuse",
      "Terminal-Bench",
      "Docker",
      "JSONL Sessions",
    ],
    description: `- Built a model-agnostic terminal coding agent in Python with one-shot and interactive REPL modes
- Designed a tool pipeline with schema validation, approval gates, read-only Plan mode, parallel scheduling, cancellation, and workspace-safe file and shell tools
- Added progressive tool discovery, persistent JSONL session trees, branching, checkpoint compaction, multi-provider BYOK credentials, and optional Langfuse end-to-end telemetry
- Ran the full 89-task Terminal-Bench 2.0 suite with DeepSeek V4.1 Flash at concurrency 2: 55/89 passed (61.8%)`,
    isExpanded: true,
  },
  {
    id: "custom-language-interpreter",
    title: "Custom Language & Interpreter",
    period: {
      start: "05.2026",
      end: "06.2026",
    },
    link: "https://github.com/Prathamesh-exe/crafting-interpreter",
    skills: [
      "Java",
      "Compilers",
      "Interpreters",
      "Lexer",
      "Recursive-Descent Parser",
      "AST",
      "Visitor Pattern",
      "Static Analysis",
    ],
    description: `- Built a dynamically typed programming language and tree-walk interpreter from scratch in Java
- Implemented the full pipeline: scanner, recursive-descent parser, AST, resolver for static scope analysis, and interpreter
- Supports closures, classes, inheritance, control flow and runtime error reporting
- Executes programs by walking the AST instead of compiling to bytecode, with a REPL and file runner`,
    isExpanded: true,
  },
  {
    id: "proxy-server",
    title: "Multithreaded Proxy Server with LRU Cache",
    period: {
      start: "2025",
      end: "2025",
    },
    link: "https://github.com/Prathamesh-exe/Proxy-Server-Impl",
    skills: [
      "Java",
      "Multithreading",
      "LRU Cache",
      "HashMap",
      "LinkedList",
      "Thread Pools",
      "Semaphores",
      "HTTP",
    ],
    description: `- Built multithreaded HTTP proxy server in Java to handle concurrent client requests
- Implemented LRU cache using HashMap and LinkedList for fast page retrieval
- Utilized thread pools and semaphores for controlled concurrency and efficient resource management`,
    isExpanded: true,
  },
  {
    id: "bi-dashboard",
    title: "Real-Time BI Dashboard",
    period: {
      start: "2025",
      end: "2025",
    },
    link: "https://github.com/Prathamesh-exe/openInsights",
    skills: [
      "Power BI REST API",
      "WebSockets",
      "Node.js",
      "Apache ECharts",
      "Real-time Analytics",
      "Team Leadership",
    ],
    description: `- Lead team to build open-source Power BI alternative with interactive analytics using Power BI REST API
- Implemented WebSockets for real-time data updates and responsive dashboards
- Developed data processing backend with Node.js
- Created interactive visualizations using Apache ECharts`,
    isExpanded: true,
  },
]
