export interface Experience {
  id: string
  title: string
  company: string
  companyUrl?: string
  location: string
  type: 'full-time' | 'internship' | 'contract' | 'professional' | 'research'
  startDate: string
  endDate: string | 'Present'
  description: string[]
  technologies: string[]
}

export const experiences: Experience[] = [
  {
    id: 'oscar-health',
    title: 'Forward Deployed AI Engineer',
    company: 'Oscar Health',
    companyUrl: 'https://www.hioscar.com',
    location: 'New York, NY (Remote)',
    type: 'professional',
    startDate: 'May 2026',
    endDate: 'Present',
    description: [
      'Built Oswell, a customer-facing AI agent, from conversations with brokers and members through tools, orchestration, and evaluation. It answers questions about benefits, test results, broker appointments, and commissions. Built an internal ChatGPT plugin with permission-scoped access to broker data.',
      'Launched extraction across 14,000+ provider contracts for the legal team. The system resolves amendment chains to current rates, reducing manual review and helping analysts find the terms that apply today.',
      'Owned a self-service analytics agent from proof of concept to production. Employees can get answers in under a minute instead of waiting days for analysis.',
      'Carried each user’s access rights through every agent and tool call over certified metrics in Cube, dbt, and BigQuery. Golden-set evaluations gate changes, with Langfuse traces and PagerDuty alerts for production monitoring.',
      'Built an MCP code review harness that flags policy violations, missing auth scopes, and prompt-injection risks before human review. Used across 7,000+ pull requests, it gives engineers earlier feedback and shortens review time.',
      'Delivered plugins, MCP servers, and skills for legal, finance, and people teams. Rolled out Codex to engineering and ran weekly office hours to help non-technical staff use AI tools in their work.',
    ],
    technologies: ['MCP', 'Cube', 'dbt', 'OAuth2', 'Langfuse', 'LLM-as-Judge', 'Codex', 'BigQuery', 'PagerDuty'],
  },
  {
    id: 'modmed',
    title: 'AI Engineer, GenAI Applications & LLM Systems',
    company: 'ModMed',
    companyUrl: 'https://modmed.com',
    location: 'Boca Raton, FL (Remote)',
    type: 'full-time',
    startDate: 'Feb 2025',
    endDate: 'May 2026',
    description: [
      'Shipped a clinical AI scribe for 15,000+ providers, turning real-time transcriptions into SOAP notes and reducing the documentation clinicians need to complete by hand.',
      'Built a document pipeline with the OpenAI Agents SDK, OCR, and a fine-tuned Qwen2-VL model to classify, extract, and route clinical pages. Replaced an external vendor with an in-house system at 95% lower cost.',
      'Built a clinical knowledge graph over the EHR warehouse with pgvector so teams could query clinical metrics in plain English instead of sending routine requests to analysts.',
      'Put clinical RAG into production using LoRA-tuned small models, hybrid retrieval, and cross-encoder reranking to find relevant information across clinical documents.',
      'Open-sourced MEDHALT for clinical hallucination detection. Built PHI-safe pipelines with redaction, prompt-injection filtering, audit logging, and monitoring to catch quality issues in production.',
    ],
    technologies: [
      'Python',
      'LangChain',
      'LangGraph',
      'VLMs',
      'RAG',
      'pgvector',
      'Databricks',
      'Kubernetes',
      'MLflow',
    ],
  },
  {
    id: 'geospider',
    title: 'AI Software Developer Intern',
    company: 'GeoSpider AI',
    location: 'USA (Remote)',
    type: 'internship',
    startDate: 'May 2024',
    endDate: 'Jul 2024',
    description: [
      'Built a LangGraph multi-agent support system that resolved routine customer tickets without manual intervention. Added routing and evaluation to improve answer helpfulness.',
      'Combined FAISS and keyword search with reranking, and served concurrent users through vLLM with lower response latency.',
    ],
    technologies: ['LangGraph', 'FAISS', 'vLLM', 'Redis', 'FastAPI', 'LLM-as-Judge'],
  },
  {
    id: 'uf-gra',
    title: 'Graduate Researcher, AI/ML',
    company: 'University of Florida',
    companyUrl: 'https://ufl.edu',
    location: 'Gainesville, FL',
    type: 'research',
    startDate: 'Feb 2023',
    endDate: 'Dec 2024',
    description: [
      'Developed a hybrid YOLOv8-ViT model for small-object detection, with Grad-CAM visualizations to explain model predictions.',
      'Built a React dashboard that made research results easier for the lab to inspect. Automated retraining with MLflow and GitHub Actions to move models into use faster.',
    ],
    technologies: ['Python', 'YOLOv8', 'ViT', 'CLIP', 'MLflow', 'Grad-CAM'],
  },
  {
    id: 'att',
    title: 'Software Data Engineer',
    company: 'AT&T (via Accenture)',
    companyUrl: 'https://att.com',
    location: 'Bangalore, India',
    type: 'full-time',
    startDate: 'Jun 2021',
    endDate: 'Dec 2022',
    description: [
      'Built a BERT and XGBoost classifier to identify when a technician was needed, avoiding unnecessary dispatches and saving $2M annually.',
      'Built anomaly detection for network telemetry to help teams diagnose incidents sooner and reduce escalations.',
      'Optimized PySpark and Delta Lake pipelines for network logs, and built a BERT classifier to categorize support tickets.',
    ],
    technologies: [
      'Python',
      'PySpark',
      'BERT',
      'Azure Synapse',
      'Delta Lake',
      'Elasticsearch',
    ],
  },
]

export const education = [
  {
    id: 'uf',
    degree: 'Master of Science in Computer & Information Science',
    school: 'University of Florida',
    location: 'Gainesville, FL',
    year: '2023 - 2024',
    focus: 'Machine Learning, Computer Vision, Data Engineering',
  },
  {
    id: 'gitam',
    degree: 'Bachelor of Technology in Computer Science',
    school: 'GITAM University',
    location: 'Visakhapatnam, India',
    year: '2017 - 2021',
    gpa: '3.9/4.0',
    focus: 'Software Engineering, Data Science',
  },
]
