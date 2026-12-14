/* EDIT THIS FILE to update your website. Keep descriptions factual and add links only when public. */
const portfolioContent = {
  photo: "assets/myphoto.jpg", // Example: "assets/kruthi.jpg"
  projects: [
    { title: "Hierarchical Multi-Agent AI System for Support Ticket Triage", type: "AI · NLP · MULTI-AGENT SYSTEMS", description: "Built a system to classify and route enterprise support requests using transformer-based NLP and multiple specialised agents. The project worked with 50,000+ records and reported 87% precision, 82% recall, and 35% faster routing, with human review for uncertain cases.", tools: "Python · Transformers · NLP · Multi-agent workflows", links: [] },
    { title: "Cloud-Based AI Assistant for GitHub Automation", type: "CLOUD · AI APPLICATION", description: "Designed a conversational AI assistant for GitHub issue management, pull-request reviews, repository analysis and CI/CD workflows. The architecture connected GitHub APIs with AWS serverless services and contextual project memory.", tools: "Python · AWS Lambda · API Gateway · DynamoDB · S3 · MCP", links: [] },
    { title: "Stack Overflow Expert Recommender System at Scale", type: "BIG DATA · EXPERT RECOMMENDATION", description: "Built a distributed big data pipeline (ETL, 4 feature stores) with Spark and HDFS over 33.6M records (97 Parquet shards, 5.59 GB). Trained a Random Forest on a time-based 80/20 split; reached 0.7754 ROC-AUC and 0.6605 AUC-PR on 6.98M held-out events, beating logistic regression.", tools: "PySpark · Apache Spark · Hadoop HDFS · BigQuery SQL · Parque", links: [] },
    { title: "Image-Goal Navigation", type: "REINFORCEMENT LEARNING · COMPUTER VISION", description: "Explored camera-based navigation policies that use RGB observations and visual goals. The research focus was on learning goal-directed behaviour from image observations in an offline reinforcement-learning setting.", tools: "Computer Vision · Reinforcement Learning", links: [] }
  ],
  experience: [
    { date: "APRIL – MAY 2026", role: "Summer Intern — Data Analytics & Product Development", organisation: "RTIH Tirupati", description: "Researched India's startup-incubator ecosystem by collecting, cleaning and analysing DPIIT and incubator data from government REST APIs. Built data-visualisation dashboards for the Hub Analytics platform and supported product documentation and recruitment operations." },
    { date: "JUNE – JULY 2025", role: "AI & ML Intern", organisation: "IBM & Edunet Foundation · AICTE Programme", description: "Worked on machine-learning models using Python and scikit-learn, including data preprocessing, feature engineering, model evaluation and experimentation." }
  ],
  skills: ["Python", "SQL", "C", "Machine Learning", "LLMs", "AI Agents", "RAG", "NLP", "PyTorch", "scikit-learn", "React", "TypeScript", "REST APIs", "Git", "Tree based Models", "Random Forest", "Data Analysis"],
  achievements: [
    { label: "GATE · 2026", title: "GATE DA — AIR 5262", detail: "Score: 422" },
    { label: "HACKATHON · 2025", title: "First Place · SocioHack", detail: "ICSRF ’25 · Team Astrix" },
    { label: "HACKATHON · 2024", title: "Top 10 Finalist", detail: "Confluence · PES University" }
  ],
  certificate: {
    image: "assets/hackathon_certificate.jpg",
    alt: "ICSRF 2025 first-place certificate awarded to Kruthi B, Team Astrix"
  },
  gallery: [
    { title: "A photo of me", note: "Add a favourite portrait", image: "assets/myartt.jpeg" },
    { title: "A creative corner", note: "Photography, design, or anything you make", image: "assets/myart.jpeg" },
    { title: "Little moments", note: "A few snapshots from everyday life", image: "assets/gokul.jpeg" }
  ],
  links: {
    email: "bekruthi999@gmail.com", // Add your email address
    linkedin: "https://www.linkedin.com/in/kruthi-bandaru-7b837433a/", // Add your LinkedIn profile URL
    github: "https://github.com/bkruthi", // Add your GitHub profile URL,
    resume: "https://drive.google.com/file/d/1qlAzHdIUd28-wuTaBWTnVWKWCd_dRrkQ/view?usp=drive_link"
  }
};
