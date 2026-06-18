export const siteConfig = {
  name: "Cursor Intro",
  title: "Learn Cursor in 5 Minutes",
  description:
    "A beginner-friendly guide to Cursor — the AI-powered code editor. Learn what it is, key features, and how to get started.",
  downloadUrl: "https://cursor.com/download",
  docsUrl: "https://cursor.com/docs",
  websiteUrl: "https://cursor.com",
} as const;

export const navLinks = [
  { href: "#what-is", label: "What is Cursor" },
  { href: "#features", label: "Features" },
  { href: "#getting-started", label: "Get Started" },
  { href: "#workflow", label: "How to Use" },
  { href: "#learn-more", label: "Learn More" },
] as const;

export const heroContent = {
  badge: "Beginner friendly",
  headline: "Learn Cursor in 5 minutes",
  subheadline:
    "Cursor is an AI-powered code editor that helps you write, edit, and understand code faster — like having a coding partner built into your IDE.",
  ctaLabel: "Download Cursor",
  narration:
    "Welcome to Cursor Intro. Cursor is an AI-powered code editor forked from VS Code. It helps you write code faster with smart autocomplete, an AI chat agent, and inline edits. This page will walk you through the basics in just a few minutes.",
} as const;

export const videoContent = {
  youtubeId: "mtfOZ6PoGsA",
  title: "Cursor's largest update yet — official product video",
  thumbnailUrl: "https://img.youtube.com/vi/mtfOZ6PoGsA/maxresdefault.jpg",
  longFormUrl: "https://www.youtube.com/watch?v=4IskO3BKwNY",
  longFormLabel: "Cursor 101 — full official tutorial",
} as const;

export const whatIsContent = {
  id: "what-is",
  title: "What is Cursor?",
  paragraphs: [
    "Cursor is a desktop code editor built on top of VS Code. If you've used VS Code before, you'll feel right at home — same layout, extensions, and shortcuts.",
    "What makes Cursor different is AI built directly into the editor. Instead of copying code back and forth with a chatbot, Cursor reads your project, suggests completions as you type, and can make multi-file changes for you.",
  ],
  analogy:
    "Think of it as VS Code with a coding copilot sitting beside you — one that actually understands your codebase.",
  narration:
    "Cursor is a code editor based on VS Code with AI built in. It understands your project files and helps you write, edit, and debug code without leaving the editor.",
} as const;

export type FeatureIcon =
  | "keyboard"
  | "bot"
  | "pencil"
  | "search"
  | "book-open"
  | "terminal";

export const featuresContent = {
  id: "features",
  title: "Key Features",
  subtitle: "Everything you need to code with AI — inside one editor.",
  narration:
    "Cursor has six core features: Tab autocomplete predicts your next edit, the Agent handles complex tasks, Inline Edit lets you change selected code, codebase indexing helps AI understand your project, Rules and Skills give persistent guidance, and MCP connects external tools.",
  items: [
    {
      icon: "keyboard" as FeatureIcon,
      title: "Tab Autocomplete",
      description:
        "Press Tab to accept AI suggestions as you type. Cursor predicts multi-line edits and can suggest changes across multiple files.",
    },
    {
      icon: "bot" as FeatureIcon,
      title: "Agent & Chat",
      description:
        "Describe what you want in plain English. The Agent explores your codebase, edits files, runs commands, and works through tasks autonomously.",
    },
    {
      icon: "pencil" as FeatureIcon,
      title: "Inline Edit",
      description:
        "Select code and press Ctrl+K (Cmd+K on Mac) to make targeted changes. Perfect for quick refactors without opening a full chat.",
    },
    {
      icon: "search" as FeatureIcon,
      title: "Codebase Understanding",
      description:
        "Cursor indexes your project so AI knows your files, functions, and patterns. Use @ mentions to reference specific files or folders.",
    },
    {
      icon: "book-open" as FeatureIcon,
      title: "Rules & Skills",
      description:
        "Set project rules so the AI follows your conventions. Skills add reusable instructions for common workflows like code review or testing.",
    },
    {
      icon: "terminal" as FeatureIcon,
      title: "MCP & Terminal",
      description:
        "Connect external tools via MCP servers. Use Cursor in your terminal and integrate with GitHub, Slack, and your existing dev stack.",
    },
  ],
} as const;

export const gettingStartedContent = {
  id: "getting-started",
  title: "Getting Started",
  subtitle: "Up and running in four simple steps.",
  narration:
    "To get started: download Cursor from cursor.com, open a project folder, sign in, then try Tab autocomplete followed by the Agent chat for a small task.",
  steps: [
    {
      step: 1,
      title: "Download Cursor",
      description:
        "Visit cursor.com and install the desktop app for Windows, macOS, or Linux. It's free to start.",
    },
    {
      step: 2,
      title: "Open a Project",
      description:
        "Open any folder on your computer — an existing repo or a new empty folder. Cursor works on local files.",
    },
    {
      step: 3,
      title: "Sign In",
      description:
        "Create an account or sign in to unlock AI features. Choose a plan that fits your usage.",
    },
    {
      step: 4,
      title: "Try Tab, Then Agent",
      description:
        "Start typing and press Tab to accept suggestions. Then open Chat and ask the Agent to help with a small task.",
    },
  ],
} as const;

export const workflowContent = {
  id: "workflow",
  title: "How to Use Cursor",
  subtitle: "Pick the right level of AI help for each task.",
  narration:
    "Cursor offers three levels of AI help. Tab is for quick completions as you type. Inline Edit with Ctrl K is for focused changes to selected code. The Agent is for larger tasks that span multiple files. Start small and increase autonomy as you get comfortable.",
  levels: [
    {
      level: "Light",
      tool: "Tab",
      shortcut: "Tab",
      description: "Accept AI completions while you type. Best for everyday coding.",
      tip: "Keep typing naturally — Cursor learns from your patterns.",
    },
    {
      level: "Medium",
      tool: "Inline Edit",
      shortcut: "Ctrl+K / Cmd+K",
      description: "Select code and describe the change you want in one spot.",
      tip: "Great for renaming, refactoring, or adding comments to a function.",
    },
    {
      level: "Full",
      tool: "Agent",
      shortcut: "Ctrl+I / Cmd+I",
      description: "Hand off multi-step tasks. The Agent reads files, edits, and runs commands.",
      tip: "Be specific: mention files, expected behavior, and constraints.",
    },
  ],
  tips: [
    "Start with small tasks to learn how the Agent behaves in your project.",
    "Use @ to reference files so the AI has the right context.",
    "Add Rules in .cursor/rules to enforce your team's coding standards.",
    "Review AI changes before committing — you're always in control.",
  ],
} as const;

export const learnMoreContent = {
  id: "learn-more",
  title: "Learn More",
  subtitle: "Common questions and resources to go deeper.",
  narration:
    "For more help, visit the official Cursor documentation at cursor.com slash docs, or watch the Cursor 101 tutorial on YouTube for a full walkthrough.",
  faq: [
    {
      question: "Is Cursor free?",
      answer:
        "Cursor offers a free tier with limited AI usage. Paid plans unlock more requests and advanced models. Check cursor.com/pricing for current details.",
    },
    {
      question: "Do I need to know VS Code?",
      answer:
        "It helps, but it's not required. Cursor uses the same interface as VS Code. If you're new to coding editors, the Getting Started section above covers the basics.",
    },
    {
      question: "Will Cursor send my code to the cloud?",
      answer:
        "AI features process your code to generate suggestions. Cursor offers privacy modes and enterprise options. Review their privacy policy and settings for your use case.",
    },
    {
      question: "Can I use my own AI models?",
      answer:
        "Yes. Cursor supports multiple models from OpenAI, Anthropic, Google, and Cursor's own Composer model. You can switch models in the chat panel.",
    },
    {
      question: "What are MCP servers?",
      answer:
        "MCP (Model Context Protocol) lets Cursor connect to external tools — databases, APIs, issue trackers, and more — so the Agent can use them during tasks.",
    },
  ],
} as const;

export const footerContent = {
  tagline: "Built to help newcomers discover Cursor.",
  links: [
    { href: "https://cursor.com", label: "Cursor.com" },
    { href: "https://cursor.com/docs", label: "Documentation" },
    { href: "https://cursor.com/download", label: "Download" },
    { href: "https://www.youtube.com/@cursor_ai", label: "YouTube" },
  ],
} as const;
