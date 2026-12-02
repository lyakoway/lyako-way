import { PersonalProps } from "src/common/types/lang";

export const personal: PersonalProps = {
  title: "AI / LLM Engineer",
  titleText: "More about me",
  text1: "",
  text2: "",
  text3: "",
  stackTitle: "Working with",
  stack: [
    "Python",
    "TypeScript / JavaScript",
    "FastAPI",
    "LLMs",
    "RAG",
    "AI agents",
    "Agent Loop (ReAct)",
    "Text-to-SQL",
    "AI APIs",
  ],
  page: {
    hero: {
      role: "AI / LLM Engineer",
      tagline: "I ship production RAG and Text-to-SQL agents.",
    },
    stats: [
      { value: "2 hours → 2 minutes", label: "Report preparation" },
      { value: "87%", label: "Recall@1 · held-out RAG" },
      { value: "~85%", label: "normalized SQL correctness · held-out" },
    ],
    about: {
      title: "About me",
      items: [
        "**AI / LLM engineer** with 7+ years in software engineering, including **2+ years building production LLM systems**. Focus — RAG, AI agents and Text-to-SQL.",
        "**I own the path from prototype to production:** LLM orchestration, retrieval, tool execution, evaluation, backend and frontend — responsible for the whole path: Python / FastAPI, held-out evaluation, React / Next.js.",
        "**Open to opportunities:** AI / LLM Engineer, MLOps Engineer, AI Platform Engineer — remote.",
      ],
    },
    products: {
      title: "AI products",
      items: [
        {
          name: "RAG Chat",
          href: "rag-chat",
          tagline:
            "Document Q&A over PDF, Word and Excel — answers grounded in source citations.",
          paragraphs: [
            "**Architecture:** hybrid BM25 + vector search → RRF → LLM, plus an AI Agent with its own FastAPI tool loop.",
          ],
          result: "Held-out Recall@1 53% dense-only → 87% hybrid.",
          stack: {
            label: "Stack",
            items: [
              "Python",
              "FastAPI",
              "RAG",
              "ChromaDB",
              "fastembed",
              "BM25",
              "RRF",
              "React",
              "TypeScript",
              "Vite",
            ],
          },
        },
        {
          name: "AI Data Pilot",
          href: "ai-data-pilot",
          tagline:
            "A multi-agent platform from a natural-language question to a ready analytical result.",
          paragraphs: [
            "**Atlas — data agent:** Natural Language → Text-to-SQL → Tool Calling → Analytics → Answer.",
            "**Doc — RAG agent:** Hybrid Search → Documents → Answer + Citations. Critical computations run in deterministic Python, not the LLM.",
          ],
          result:
            "Report prep 2 hours → 2 minutes, ~85% normalized SQL, 174 tests.",
          stack: {
            label: "Stack",
            items: [
              "Python",
              "FastAPI",
              "ReAct",
              "Tool Calling",
              "Text-to-SQL",
              "RAG",
              "PostgreSQL",
              "ClickHouse",
              "React",
              "TypeScript",
            ],
          },
        },
      ],
    },
    approach: {
      title: "My approach to AI Engineering",
      intro:
        "An AI product is not «LLM + prompt». Quality, reliability and behavior have to be measurable.",
      principles: [
        {
          num: "01",
          title: "Metrics before code",
          text: "First I define what «the system works» means and how to measure it:",
          items: ["quality · latency · cost · reliability"],
        },
        {
          num: "02",
          title: "Evaluation before optimization",
          text: "Held-out set → experiment → decision. In RAG Chat the hybrid won (53% → 87% Recall@1). The reranker lost (−45 p.p., +~3 s). Numbers are on the case study.",
        },
        {
          num: "03",
          title: "Deterministic where it matters",
          text: "Sums, percentages and trends are computed in Python. The LLM does not touch what code already solves reliably.",
        },
        {
          num: "04",
          title: "Observable systems",
          text: "Tool calls, steps, errors and latency stay visible:",
          items: ["Tool Calling · ReAct · execution trace · self-correction"],
        },
        {
          num: "05",
          title: "Reproducible quality",
          text: "Results have to be comparable between versions:",
          items: ["Golden Set → Tests → CI → Regression"],
        },
      ],
      cycle: {
        title: "My engineering cycle",
        steps: [
          "Problem",
          "Hypothesis",
          "Implementation",
          "Tests",
          "Measurement",
          "Decision",
          "Production",
          "Feedback",
        ],
      },
    },
    engineering: {
      title: "End-to-End Engineering",
      steps: [
        "Architecture",
        "Backend",
        "AI",
        "Data",
        "Evaluation",
        "Frontend",
        "Infrastructure",
      ],
      text: "I cover the path from AI architecture and backend to frontend, evaluation and production.",
    },
    mlops: {
      title: "MLOps & production reliability",
      intro:
        "I own the system past deployment: reproducibility, observability and predictable releases are part of shipping, not an afterthought.",
      items: [
        "**Lifecycle:** experiment and data versioning, model registry, reproducible pipelines (MLflow, Airflow, CI/CD), scheduled retraining.",
        "**Deployment & inference:** Docker / Kubernetes, GPU-accelerated LLM serving (vLLM, Triton); canary releases and rollbacks.",
        "**Observability:** latency and quality dashboards, data drift and skew alerts (Prometheus, Grafana).",
        "**Infrastructure as Code:** Terraform, Helm, GitOps — environments are reproducible.",
      ],
    },
    stack: {
      title: "Technology stack",
      groups: [
        {
          title: "Languages",
          items: ["Python", "TypeScript", "JavaScript", "Go"],
        },
        {
          title: "LLM & agents",
          items: [
            "ReAct",
            "Tool Calling",
            "Text-to-SQL",
            "Multi-Agent",
            "Prompt / context",
          ],
        },
        {
          title: "RAG & eval",
          items: [
            "Hybrid BM25 + vectors",
            "RRF",
            "fastembed",
            "ChromaDB",
            "Held-out Recall@K",
            "LLM-as-a-Judge",
          ],
        },
        {
          title: "Backend & product",
          items: [
            "FastAPI",
            "PostgreSQL",
            "ClickHouse",
            "Kafka",
            "RabbitMQ",
            "React",
            "Next.js",
          ],
        },
        {
          title: "MLOps & Infra",
          items: [
            "Docker",
            "Kubernetes",
            "CI/CD",
            "GitOps",
            "vLLM",
            "Triton",
            "MLflow",
            "Airflow",
            "Prometheus",
            "Grafana",
            "Terraform",
            "Helm",
          ],
        },
      ],
    },
    growth: {
      title: "Where I'm heading",
      chips: ["Agentic AI", "Production LLM Systems", "LLM Observability"],
      text: "Reliable AI systems that work with data, documents and tools — with control, measurement and a predictable result.",
    },
  },
};
