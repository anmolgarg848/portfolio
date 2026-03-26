import {
  BrainCircuit,
  Cloud,
  Database,
  Layers3,
  Sparkles,
  Workflow
} from "lucide-react";

export const profile = {
  name: "Anmol Garg",
  title: "Data Engineer | Big Data, ETL & Cloud Systems",
  headline:
    "I build scalable data pipelines, distributed ETL systems, and cloud-first platforms that make enterprise data operations faster, cleaner, and more reliable.",
  summary:
    "With 3+ years of experience across telecom and finance, I’ve worked on modernizing legacy data stacks, building ETL systems at scale, and creating infrastructure that helps teams move from manual operations to dependable, production-grade data workflows.",
  location: "Maharashtra, India",
  availability: "Open to impactful data roles",
  email: "anmolgarg848@gmail.com",
  phone: "+91 8506060652",
  linkedin: "https://www.linkedin.com/in/anmol-garg-a98998173/",
  github: "#",
  leetcode: "#"
};

export const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Work", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Showcase", href: "#ai-showcase" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" }
];

export const stats = [
  { value: "3+", label: "Years building production data platforms" },
  { value: "20%", label: "Processing time reduction on cloud migration work" },
  { value: "80%", label: "Manual intervention reduced in scheduled workflows" }
];

export const experiences = [
  {
    company: "EXL Analytics [UK]",
    role: "Data Engineer",
    period: "March 2025 - Present",
    impact:
      "Migrated legacy on-premise processes to cloud-native big data workflows using Spark, reducing processing time by 20%. Developed a microservice pipeline on Kubernetes that used FastAPI to publish messages into a Kafka broker for real-time data processing. Partnered with business stakeholders during SIT and UAT to streamline production releases and remove high-friction delivery defects.",
    metrics: ["20% faster processing", "Spark migration to cloud", "FastAPI + Kafka on Kubernetes"]
  },
  {
    company: "Reliance Jio",
    role: "Data Engineer",
    period: "December 2023 - March 2025",
    impact:
      "Engineered a Hive-driven alerting system to detect JioFiber outages, reducing downtime resolution time by 40% and analyzing 100K+ daily complaints. Optimized Spark performance to improve batch runtimes by 20% and data storage efficiency by 15 TB through optimized partitioning. Built validation pipelines that processed 50,000+ monthly JioFiber WiFi connections and introduced scheduling workflows that cut manual intervention by 80%.",
    metrics: ["40% faster outage resolution", "100K+ daily complaints analyzed", "15 TB storage optimized"]
  },
  {
    company: "Hexaware Technologies",
    role: "Data Analyst, Intern",
    period: "March 2023 - August 2023",
    impact:
      "Developed a Spark-based ETL job to automate loading data from server systems into SQL, replacing an earlier manual Excel-based process and enabling faster analysis across key engagement KPIs.",
    metrics: ["Spark ETL automation", "Manual Excel workflow replaced", "Faster KPI analysis"]
  }
];

export const projects = [
  {
    title: "Cloud Migration for Legacy Data Pipelines",
    problem:
      "Existing on-premise data processes were slowing business operations and creating friction for scalable deployment in cloud environments.",
    stack: ["Spark", "PySpark", "AWS", "Azure", "GCP", "Docker"],
    impact: "Migrated legacy workloads to cloud-based big data systems and reduced processing time by 20%."
  },
  {
    title: "Real-Time Message Publishing Service",
    problem:
      "The business needed a reliable way to push operational events into a streaming ecosystem for downstream real-time processing.",
    stack: ["FastAPI", "Kafka", "Kubernetes", "Python", "Docker"],
    impact: "Built a microservice-based message publisher that enabled real-time ingestion into Kafka and supported scalable deployment."
  },
  {
    title: "JioFiber Validation & Alerting Pipeline",
    problem:
      "Operations teams needed faster, more reliable ways to identify outages and validate large volumes of connection data without manual bottlenecks.",
    stack: ["Hive", "Spark", "Airflow", "SQL", "Parquet"],
    impact: "Reduced outage resolution time by 40%, validated 50,000+ monthly connections, and cut manual workflow intervention by 80%."
  }
];

export const skillGroups = [
  {
    title: "Data Engineering",
    icon: Database,
    items: ["Python", "SQL", "Scala", "Java", "Apache Spark", "PySpark", "Kafka", "Hive"]
  },
  {
    title: "Cloud",
    icon: Cloud,
    items: ["AWS", "Azure", "GCP", "ADLS", "Synapse", "Databricks", "Docker", "Kubernetes"]
  },
  {
    title: "AI / ML",
    icon: BrainCircuit,
    items: ["Data Modeling", "ETL Design", "Distributed Systems", "Performance Tuning", "Validation Workflows", "Production Scheduling"]
  }
];

export const showcaseCards = [
  {
    title: "Streaming-Ready Data Architecture",
    icon: Sparkles,
    summary:
      "A production-oriented architecture for moving from operational data sources into scalable messaging and downstream processing systems."
  },
  {
    title: "Operational Alerting Pipeline",
    icon: Workflow,
    summary:
      "Built to detect service outages, prioritize action quickly, and reduce dependency on slow manual resolution loops."
  },
  {
    title: "Distributed ETL Performance Design",
    icon: Layers3,
    summary:
      "Focused on Spark optimization, partition strategy, cloud migration, and batch pipeline reliability at scale."
  }
];

export const architectureNodes = [
  { name: "Sources", detail: "Legacy apps, server data, flat files" },
  { name: "Ingestion", detail: "APIs, Kafka, scheduled loads" },
  { name: "Processing", detail: "Spark, Hive, PySpark" },
  { name: "Storage", detail: "ADLS, Delta, SQL, Parquet" },
  { name: "Serving", detail: "Dashboards, operations, analytics" },
  { name: "Orchestration", detail: "Airflow + cloud workflows" }
];

export const contactLinks = [
  { label: "Phone", href: `tel:${profile.phone.replace(/\s+/g, "")}`, value: profile.phone },
  { label: "Email", href: `mailto:${profile.email}`, value: profile.email },
  { label: "LinkedIn", href: profile.linkedin, value: "LinkedIn" },
  { label: "GitHub", href: profile.github, value: "GitHub" }
];

export const differentiators = [
  "Hands-on with large-scale ETL systems across finance and telecom environments.",
  "Comfortable moving between distributed processing, orchestration, cloud platforms, and production support.",
  "Strong bias toward measurable operational gains such as lower processing time, lower downtime, and less manual effort."
];

export const focusModes = [
  {
    label: "Build",
    summary: "Shipping scalable ETL pipelines, ingestion services, and cloud-based data workflows with strong production discipline."
  },
  {
    label: "Optimize",
    summary: "Improving Spark jobs, partitioning strategy, storage efficiency, and orchestration reliability for better runtime performance."
  },
  {
    label: "Explore",
    summary: "Experimenting with new architectures, data tooling, and platform patterns that can improve throughput and maintainability."
  }
];

export const resumeHighlights = [
  "Data Engineer with 3+ years of experience building large-scale data pipelines, ETL systems, and warehouse solutions.",
  "Worked with Python, SQL, Spark, Docker, Databricks, AWS, and Kafka to deliver scalable solutions for Fortune 100 finance and telecom companies.",
  "Certified in Azure Fabric and Databricks, with strong hands-on depth in distributed systems, orchestration, and cloud migration."
];

export const consoleMessage = `
Portfolio loaded
Built with intention, motion, and a bias toward systems that scale.
Replace the placeholder content in lib/data.ts to make this site your own.
`;
