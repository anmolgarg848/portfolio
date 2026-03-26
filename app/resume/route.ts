import { profile } from "@/lib/data";

const resumeText = `${profile.name}
${profile.title}

Summary
Data Engineer with 3+ years of experience building large-scale data pipelines, ETL systems, and warehouse solutions across finance and telecom environments.

Core Strengths
- Python, SQL, Spark, Docker, Databricks, AWS, Kafka
- Big data processing with Spark, Hive, Airflow, and cloud ecosystems
- ETL design, performance tuning, workflow scheduling, and validation systems

Experience Highlights
- Reduced processing time by 20% while migrating legacy workloads to cloud-native big data systems.
- Built alerting and validation systems that reduced downtime resolution by 40% and cut manual intervention by 80%.
- Developed Spark-based ETL automation to replace manual Excel workflows and accelerate KPI analysis.

Contact
Phone: ${profile.phone}
Email: ${profile.email}
LinkedIn: ${profile.linkedin}
GitHub: ${profile.github}
`;

export async function GET() {
  return new Response(resumeText, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": 'attachment; filename="anmol-garg-resume.txt"'
    }
  });
}
