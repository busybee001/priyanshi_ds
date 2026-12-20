export const data = {
  name: "Priyanshi Shukla",
  photo: "images/priyanshi.jpg",
  location: "McLean, VA",
  phone: "+1 (804) 386-9533",
  email: "pri.shukla007@gmail.com",
  github: "busybee001",
  linkedin: "priyanshidev",

  headline: "Innovative and collaborative Machine Learning Engineer with 2+ years of experience building scalable applications and solving complex business problems.",

  skills: {
    languages: ["Python", "Flutter-Dart", "JavaScript", "SQL", "Java", "C", "C++", "R"],
    tools: ["VS Code", "IntelliJ", "Android Studio", "Visual Studio", "Unity Engine", "n8n", "Databricks", "Snowflake", "RShiny", "AWS", "CI/CD", "Git"],
    frameworks: ["NodeJS", "Flutter", "React", "ExpressJS", "MongoDB", "PostgreSQL", "Redis", "Kafka", "FastAPI", "Machine Learning", "LLM", "AI", "RAG"],
  },

  experience: [
    {
      company: "caseFit Technologies",
      title: "Software ML Engineer",
      dates: "Sep 2021 – Jun 2023",
      bullets: [
        "Owned end-to-end development of core caseFit mobile and backend services, delivering production-ready features with 99%+ availability and reducing user-visible latency by approximately 75% through optimized API design and data flow architecture.",
        "Designed and implemented scalable backend services using FastAPI and PostgreSQL, reducing query execution time 3× and increasing system throughput for consultation requests by 40%.",
        "Collaborated directly with product stakeholders on requirements, UX design, and release planning, enabling a functioning MVP within 8 weeks while maintaining code quality and operational stability.",
      ],
    },
  ],

  projects: [
    {
      name: "Notecraft-AI",
      stack: ["ExpressJS", "Web-Sockets", "React", "AWS", "Llama-3", "MongoDB", "Tailwind CSS", "CI/CD", "Git"],
      bullets: [
        "Conceptualized and engineered an AI-integrated note-taking and to-do planner that enables users to create and share notes with real-time chat, collaboration, and updates.",
        "Leveraged AWS Lambda and API Gateway to support code execution in 5+ languages directly on the platform, with output returned in approximately 5 seconds.",
      ],
      links: [{ label: "Repo", href: "https://github.com/busybee001/NoteCraft" }],
    },
    {
      name: "Cancer Gene Detection",
      stack: ["Python", "R", "Jupyter Notebook"],
      bullets: [
        "Reduced dimensionality from more than 20K features to 500 features, a 99.7% reduction.",
        "Applied multiple clustering algorithms to principal components to group patients and validated the resulting clusters using the original labels.",
      ],
      links: [{ label: "Repo", href: "https://github.com/busybee001/Gene-Expression-Cancer-RNA-Sequence" }],
    },
    {
      name: "IntelliQuery Engine",
      stack: ["LLM", "RAG", "FAISS", "Embeddings", "Semantic Search"],
      bullets: [
        "Built a RAG system using LLM embeddings and FAISS vector search, enabling semantic search across 10K+ document chunks with <800ms response time.",
        "Implemented intent routing for legal queries, improving response accuracy by ~45% and reducing manual validation effort by ~50%.",
      ],
      links: [{ label: "Repo", href: "https://github.com/busybee001/IntelliQuery-Engine" }],
    },
  ],

  achievements: [
    "Lead multiple teams as President of a top technical club (iOS Club)",
    "Recognized by the Honorable Assistant Vice President for contributions to the university and club",
    "Published 5+ games and apps on Google Play with 1000+ users",
    "First runner-up in an AI Buildathon and secured an internship",
    "Developed the adVITya tech-fest website, serving 15,000+ users",
    "Runner-up in the IT Unplugged’20 Hackathon",
    "Cleared multiple skill-assessment certification exams on HackerRank and CodinGame"
  ],

  education: [
    {
      school: "University of the Potomac",
      degree: "M.S. Computer Science - Artificial Intelligence",
      dates: "Feb 2026 – Dec 2027",
    },
    {
      school: "I.T. College Lucknow, IND",
      degree: "B.S. Information Technology",
      dates: "Aug 2016 – May 2020",
    },
  ],
};
