import type { User } from "@/features/portfolio/types/user"

export const USER = {
  firstName: "Prathamesh",
  lastName: "Medage",
  displayName: "Prathamesh Medage",
  username: "prathamesh",
  gender: "male",
  pronouns: "he/him",
  bio: "AI engineer building reliable agent systems, developer tools, and thoughtful interfaces.",
  flipSentences: [
    "AI Engineer | Agentic Systems",
    "Building Pico — a terminal coding agent",
    "LLM Tooling · MCP · RAG · Evals",
    "Python · FastAPI · TypeScript",
    "Observability for AI Systems",
  ],
  address: "Pune, Maharashtra, India",
  email: "cHJhdGhhbWVzaG1lZGFnZTdAZ21haWwuY29t", // base64 encoded
  website: "https://prathameshtech.in",
  jobTitle: "AI Engineer",
  jobs: [
    {
      title: "Jr. Software Engineer",
      company: "Varroc Connect",
      website: "https://varrocconnect.com/",
    },
  ],
  about: `
- **AI Engineer** focused on agentic systems, developer tooling, and reliable LLM-powered products.
- Building **[Pico](https://github.com/Prathamesh-exe/pico)**, a model-agnostic terminal coding agent with tool discovery, approval-gated shell execution, persistent sessions, and Langfuse telemetry.
- Hands-on with **MCP**, **RAG**, **tool calling**, **model routing**, **agent evaluation**, and **observability**.
- Comfortable across the stack: **Python**, **FastAPI**, **TypeScript**, **Next.js**, **Docker**, **PostgreSQL**, **Kafka**, and **VictoriaMetrics**.
- I care about **evals, clear interfaces, and systems that behave predictably** when the model is wrong.
`,
  avatar: "/profile.jpg",
  ogImage: "/og-image.png", // TODO: Create your OG image
  timeZone: "Asia/Kolkata",
  keywords: [
    "prathamesh medage",
    "ai engineer",
    "ai agents",
    "llm",
    "mcp",
    "developer tools",
    "pico",
    "terminal-bench",
  ],
  dateCreated: "2023-10-20", // YYYY-MM-DD
} satisfies User
