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
    image: "./assets/timbu.png",
    name: "Timbu Store",
    description: "Modern e-commerce storefront with product browsing, cart management, and responsive design built for the Timbu Cloud Shop API integration.",
    role: "Frontend developer",
    github: "https://github.com/omotayobolu/timbu-store",
    live: "https://timbu-stores.vercel.app/",
    tools: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
];

export default projects;
