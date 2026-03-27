import {
  Activity,
  Boxes,
  Bot,
  BrainCircuit,
  Braces,
  Brain,
  CircuitBoard,
  Cpu,
  CloudCog,
  Cloud,
  Database,
  FileSearch,
  Github,
  Layers3,
  Mail,
  MessageSquareMore,
  Radar,
  Network,
  ScanSearch,
  PanelsTopLeft,
  Sparkles,
  TimerReset,
  Telescope,
  WandSparkles,
  Waves,
  Workflow
} from "lucide-react";

export const profile = {
  name: "Anmol Garg",
  title: "Data & AI Engineer",
  headline: "I engineer data + AI systems that scale, reason, and deliver measurable impact.",
  subheadline:
    "3+ years building scalable data platforms and AI-powered systems using LLMs, RAG architectures, and modern data stacks.",
  summary:
    "I build systems that connect modern data engineering with practical AI. That means scalable pipelines, solid cloud foundations, and AI workflows that turn retrieval, embeddings, and LLM orchestration into production-ready capabilities.",
  location: "Maharashtra, India",
  availability: "Open to Data & AI Engineer roles",
  email: "anmolgarg848@gmail.com",
  phone: "8650660652",
  linkedin: "https://www.linkedin.com/in/anmol-garg-a98998173/",
  github: "https://github.com/anmolgarg848",
  leetcode: "#"
};

export const navItems = [
  { label: "Home", href: "#top" },
  { label: "Featured", href: "#featured-project" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "AI Systems", href: "#ai-expertise" },
  { label: "Design", href: "#system-design" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" }
];

export const stats = [
  { icon: Activity, label: "Processed", value: "10M+ records/day" },
  { icon: CloudCog, label: "Cloud", value: "AWS + Azure" },
  { icon: Waves, label: "Pipelines", value: "Batch + Streaming" },
  { icon: Bot, label: "AI Stack", value: "LLMs, RAG, Vector Search" }
];

export const heroSequence = ["Batch", "Streaming", "RAG", "Intelligent Systems"];

export const credibilityStrip = [
  "10M+ records/day",
  "Production AI pipelines",
  "Real-time + batch systems"
];

export const impactMetrics = [
  { label: "Records Processed Daily", value: "10M+", icon: Activity },
  { label: "Documents Indexed (RAG)", value: "50K+", icon: FileSearch },
  { label: "Retrieval Latency", value: "<300ms", icon: TimerReset },
  { label: "Production Experience", value: "3+ Years", icon: Telescope }
];

export const experiences = [
  {
    company: "EXL Analytics [UK]",
    role: "Data Engineer",
    period: "March 2025 - Present",
    achievements: [
      "Migrated legacy on-premise processes to cloud-native Spark workflows, reducing processing time by 20%.",
      "Built a FastAPI-based microservice on Kubernetes to publish events into Kafka for real-time downstream processing.",
      "Partnered with stakeholders across SIT and UAT to reduce release friction and stabilize production delivery."
    ]
  },
  {
    company: "Reliance Jio",
    role: "Data Engineer",
    period: "December 2023 - March 2025",
    achievements: [
      "Engineered a Hive-driven alerting system for JioFiber outages, reducing downtime resolution time by 40%.",
      "Optimized Spark performance to improve batch runtimes by 20% and improve storage efficiency by 15 TB.",
      "Built validation pipelines for 50,000+ monthly connections and reduced manual intervention by 80%."
    ]
  },
  {
    company: "Hexaware Technologies",
    role: "Data Analyst, Intern",
    period: "March 2023 - August 2023",
    achievements: [
      "Developed a Spark-based ETL workflow to automate loading server data into SQL.",
      "Replaced a manual Excel-based process with a reproducible pipeline.",
      "Improved turnaround time for KPI analysis across stakeholder teams."
    ]
  }
];

export const projects = [
  {
    title: "RAG-Based AI Assistant",
    problem:
      "Internal knowledge was scattered across documents and systems, making it slow for users to find the right answer or context.",
    architecture:
      "Documents were chunked, embedded, indexed into a vector store, and retrieved into an LLM-driven answer pipeline for context-aware responses.",
    stack: ["LangChain", "LangGraph", "OpenAI Embeddings", "Pinecone / FAISS", "Python"],
    scale: "50K+ indexed knowledge chunks across structured and unstructured sources",
    challenge:
      "Naive prompting produced shallow answers and no retrieval grounding, making the system unreliable for business-facing usage.",
    solution:
      "Built a retrieval-first architecture with chunked documents, embeddings, semantic search, and controlled orchestration for context-aware answers.",
    impact: "Reduced manual search effort and sped up insight retrieval with context-aware responses and a retrieval layer designed for practical trust.",
    demoHref: "#contact",
    githubHref: "https://github.com/anmolgarg848"
  },
  {
    title: "AI Data Pipeline",
    problem:
      "AI applications needed a reliable path from raw data to embeddings, retrieval-ready storage, and downstream model interaction.",
    architecture:
      "A structured flow handled ingestion, preprocessing, embedding generation, storage, and retrieval, with clear boundaries between data prep and model-serving layers.",
    stack: ["Python", "Spark", "Embeddings", "Vector DB", "Batch + Real-Time Processing"],
    scale: "Hybrid pipeline pattern designed for high-volume ingestion and retrieval-ready indexing",
    challenge:
      "AI applications often break because data preparation, embedding generation, and retrieval layers are loosely connected and hard to operationalize.",
    solution:
      "Designed an end-to-end pipeline with deterministic ingestion, preprocessing, embedding storage, and retrieval surfaces that can be monitored independently.",
    impact: "Created a reusable architecture for converting raw datasets into AI-ready retrieval pipelines with cleaner operational boundaries.",
    demoHref: "#contact",
    githubHref: "https://github.com/anmolgarg848"
  },
  {
    title: "Streaming + AI Inference",
    problem:
      "Real-time systems often stop at ingestion, leaving intelligence delayed when use cases require immediate scoring or anomaly detection.",
    architecture:
      "Kafka ingested live events, stream processing prepared inference features, and downstream model logic produced real-time decisions for operational use cases.",
    stack: ["Kafka", "Streaming Pipelines", "Python", "Inference APIs", "Anomaly Detection"],
    scale: "Real-time event flow designed for high-throughput operational decision systems",
    challenge:
      "Streaming systems often stop at transport, while AI use cases need low-latency feature preparation and inference readiness.",
    solution:
      "Extended the stream path into an intelligence layer by structuring feature preparation, low-latency scoring, and downstream action hooks.",
    impact: "Turned streaming infrastructure into an intelligence layer that supports practical anomaly detection and decision-ready inference.",
    demoHref: "#contact",
    githubHref: "https://github.com/anmolgarg848"
  }
];

export const featuredProject = {
  title: "Production-Ready RAG System at Scale",
  summary:
    "A retrieval-first AI system designed for fast, grounded answers across a large document set, with strong separation between indexing, retrieval, orchestration, and response generation.",
  metrics: [
    "<300ms retrieval latency",
    "50K+ documents indexed",
    "Context-aware answers"
  ],
  stack: [
    "LangChain / LangGraph",
    "FastAPI",
    "OpenAI Embeddings",
    "Pinecone / FAISS",
    "Async retrieval + caching"
  ],
  architecture: [
    "Data",
    "Chunking",
    "Embeddings",
    "Vector DB",
    "Retriever",
    "LLM",
    "Response"
  ],
  detail:
    "The system is structured around retrieval before generation, with embedding workflows, vector storage, async retrieval, and response composition designed for latency, observability, and grounded output.",
  caseStudyHref: "#projects",
  githubHref: "https://github.com/anmolgarg848",
  demoHref: "#live-demo"
};

export const skills = [
  {
    name: "Spark",
    icon: Sparkles
  },
  {
    name: "Kafka",
    icon: Activity
  },
  {
    name: "Airflow",
    icon: Workflow
  },
  {
    name: "AWS",
    icon: Cloud
  },
  {
    name: "Azure",
    icon: CloudCog
  },
  {
    name: "Python",
    icon: Braces
  },
  {
    name: "SQL",
    icon: Database
  },
  {
    name: "Databricks",
    icon: Boxes
  },
  {
    name: "LangChain",
    icon: CircuitBoard
  },
  {
    name: "LangGraph",
    icon: Network
  },
  {
    name: "Vector DBs",
    icon: ScanSearch
  },
  {
    name: "OpenAI APIs",
    icon: Bot
  },
  {
    name: "Embeddings",
    icon: Brain
  },
  {
    name: "Prompt Engineering",
    icon: WandSparkles
  },
  {
    name: "RAG Architecture",
    icon: FileSearch
  }
];

export const groupedSkills = [
  {
    title: "Data Engineering",
    items: ["Spark", "Kafka", "Airflow", "SQL"],
    icon: Workflow
  },
  {
    title: "AI Systems",
    items: ["LangChain", "LangGraph", "RAG", "Vector DBs"],
    icon: BrainCircuit
  },
  {
    title: "Cloud & Infra",
    items: ["AWS", "Azure", "Kubernetes"],
    icon: CloudCog
  },
  {
    title: "Programming",
    items: ["Python"],
    icon: Braces
  }
];

export const aiExpertise = [
  {
    title: "RAG Systems",
    icon: FileSearch,
    details: [
      "Retrieval-Augmented Generation pipelines",
      "Chunking, embeddings, and retrieval optimization"
    ]
  },
  {
    title: "LLM Orchestration",
    icon: Workflow,
    details: [
      "LangChain and LangGraph workflows",
      "Prompt engineering and multi-step execution chains"
    ]
  },
  {
    title: "Vector Databases",
    icon: Database,
    details: [
      "Pinecone, FAISS, and Weaviate patterns",
      "Semantic search and context retrieval systems"
    ]
  },
  {
    title: "AI Pipelines",
    icon: Layers3,
    details: [
      "Data to embedding to retrieval to generation flows",
      "Hybrid batch and real-time AI system design"
    ]
  },
  {
    title: "Model Integration",
    icon: Bot,
    details: [
      "OpenAI and LLM API integration",
      "Fine-tuning awareness and practical production constraints"
    ]
  }
];

export const architectureFlow = [
  "Data",
  "Embeddings",
  "Vector DB",
  "LLM",
  "Response"
];

export const liveDemo = {
  title: "Try My AI System",
  prompt:
    "Ask how a production RAG system should be designed for scale, latency, and grounded responses.",
  suggestions: [
    "How would you design a RAG system for 50K+ documents?",
    "How do you keep retrieval latency under 300ms?",
    "Why use retrieval-first instead of naive prompting?"
  ],
  response:
    "I’d separate ingestion, chunking, embedding generation, vector indexing, retrieval, and response composition into clean layers. That makes the system easier to scale, measure, and optimize. Retrieval-first design helps keep answers grounded, while caching and async retrieval keep latency low enough for real user workflows."
};

export const systemDesignPrinciples = [
  "Separate ingestion, processing, and inference layers so each can scale and fail independently.",
  "Use retrieval-first RAG architectures instead of naive prompting when correctness and grounding matter.",
  "Design for observability from day one with logs, metrics, and traceable decision points.",
  "Optimize for latency, cost, and scalability together rather than overfitting to a single metric.",
  "Use hybrid architectures that combine batch, streaming, and inference instead of forcing one pattern everywhere."
];

export const contactLinks = [
  { label: "Email", href: `mailto:${profile.email}`, value: profile.email, icon: Mail },
  { label: "LinkedIn", href: profile.linkedin, value: "LinkedIn", icon: PanelsTopLeft },
  { label: "GitHub", href: profile.github, value: "GitHub", icon: Github },
  { label: "Let's Talk", href: `mailto:${profile.email}?subject=Portfolio%20Inquiry`, value: "Recruiter-friendly contact", icon: MessageSquareMore }
];

export const differentiators = [
  "I don't just build pipelines. I build systems that make data useful to both people and AI applications.",
  "My engineering depth spans real-time streams, cloud platforms, warehouse design, and practical GenAI system architecture.",
  "I focus on production-ready AI use cases with clear retrieval, orchestration, and reliability boundaries."
];

export const resumeHighlights = [
  "3+ years building scalable data platforms and AI-powered systems across modern cloud and streaming stacks.",
  "Hands-on across ETL, Spark, Kafka, LLM integrations, vector search, and retrieval-based AI workflows.",
  "Focused on practical AI engineering, where intelligent systems are backed by strong data architecture."
];

export const consoleMessage = `
Anmol Garg Portfolio
Built for recruiters, hiring managers, and teams that care about scalable data systems.
`;
