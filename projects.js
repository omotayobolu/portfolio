const projects = [
  {
    id: 1,
    image: "./assets/archivita-placeholder.svg",
    name: "ArchiVita",
    description: "AI-powered health records platform with medical Q&A chat, medication tracking with drug-interaction alerts, and Fasten Health integration for importing patient records from Epic/MyChart.",
    role: "Core features developer",
    github: null,
    live: "https://archivita.ai",
    tools: ["React", "TypeScript", "Supabase", "PostgreSQL", "LLMs", "PWA"],
  },
  {
    id: 2,
    image: "./assets/shortlistly-placeholder.svg",
    name: "Shortlistly",
    description: "AI-powered job board with resume matching. Recruiters post jobs and review ranked applicants; job seekers apply and get match scores based on cosine similarity between resume and job embeddings.",
    role: "Full-stack developer",
    github: "https://github.com/omotayobolu/shortlistly",
    live: null,
    tools: ["React", "TypeScript", "Express", "PostgreSQL", "Pinecone", "OpenRouter"],
  },
  {
    id: 3,
    image: "./assets/recruiter-chatbot-placeholder.svg",
    name: "Recruiter AI Assistant",
    description: "Intelligent chatbot that answers natural-language questions about job applicants using retrieval-augmented generation (RAG). Retrieves and ranks relevant candidate data, then sends context to an LLM for comprehensive answers.",
    role: "Full-stack developer",
    github: null,
    live: null,
    tools: ["LLMs", "Vector Search", "Retrieval", "RAG", "TypeScript"],
  },
];

export default projects;
