
export const projects = [
    {
        id: "confam",
        name: "confam/",
        title: "CONFAM — AI-Assisted Medicine Verification",
        image: "/projects/confam.png",

        description:
            "An independent AI-assisted medicine-package checker that extracts product claims from package photos and compares them against available Nigerian medicine registration records and safety alerts. Built as a solo AI engineering capstone.",

        highlights: [
            "Multi-Image Medicine Package Extraction",
            "Gemini-Powered Structured Extraction",
            "Pydantic Schema Validation",
            "User Review and Deterministic Verification",
            "Live Registry Lookup with Curated Data Fallback",
            "Agent-Based Tool Calling",
            "Source-Aware Evidence Reporting",
            "Telegram Bot Interface",
        ],

        stack: [
            "Python",
            "FastAPI",
            "React",
            "Gemini",
            "Pydantic",
            "SQLite",
            "Telegram Bot API",
        ],

        github: "https://github.com/Achese-creator/Confam",

        demo: "https://confam-vb2a.vercel.app",
    },


    {
        id: "vault-ai",
        name: "vault-ai/",
        title: "Vault AI — Universal Document Agent",
        image: "/projects/vault-ai.png",

        description:
            "A privacy-focused document intelligence application built during the TAG AI Engineering Bootcamp. Users can query documents using locally hosted LLMs, retrieve relevant passages with source citations, and compare information across multiple documents.",

        highlights: [
            "Local LLM Inference with Ollama",
            "Llama 3.2:3b",
            "PDF, PPTX and TXT Support",
            "Source-Grounded Answers",
            "Multi-Document Comparison",
            "Chroma Retrieval with Reranking",
            "React and FastAPI",
            "Team Project — 2nd Place",
        ],

        stack: [
            "Python",
            "FastAPI",
            "React",
            "Ollama",
            "Llama 3.2:3b",
            "Chroma",
        ],

        github:
            "https://github.com/tag-ecosystemai/c1-accelerators-project-1",

        demo: "",
    },

    {
        id: "talentmatch-ai",
        name: "talentmatch-ai/",
        title: "TalentMatch AI — Resume-to-Job Matching",

        image: "/projects/Talentmatch-ai.png",

        description:
            "A team-built recruitment matching platform developed during the TAG AI Engineering Bootcamp. It evaluates resumes against job requirements using weighted criteria, helping recruiters understand how candidate profiles align with a role.",

        highlights: [
            "Skills Match — 40%",
            "Experience Match — 25%",
            "Responsibilities Match — 15%",
            "Education Match — 10%",
            "Preferences Match — 10%",
            "Explainable Matching Criteria",
            "FastAPI Backend",
            "React and TypeScript Frontend",
        ],

        stack: [
            "Python",
            "FastAPI",
            "React",
            "TypeScript",
            "SQLAlchemy",
            "PostgreSQL",
        ],

        github:
            "https://github.com/tag-ecosystemai/c1-accelerators-project-2",

        demo: "",
    },

    {
        id: "sentinel-ai",
        name: "sentinel-ai/",
        title: "SentinelAI — Supply-Chain Intelligence",

        image: "/projects/sentinel-ai.jpg",

        description:
            "A supply-chain disruption intelligence project developed during the TAG AI Engineering Bootcamp. The solution focuses on investigating shipment risks using shipment data and supporting evidence, with an emphasis on explainable findings and a practical SaaS workflow.",

        highlights: [
            "Shipment Risk Investigation",
            "Supply-Chain Disruption Analysis",
            "Shipment CSV and Excel Workflow",
            "Canonical Shipment Data",
            "Evidence-Based Risk Assessment",
            "AI Agent Engineering",
            "FastAPI Backend",
            "Team Accelerators",
        ],

        stack: [
            "Python",
            "FastAPI",
            "Pandas",
            "SQLAlchemy",
            "LLM Agents",
            "RAG",
        ],

        github:
            "https://github.com/tag-ecosystemai/c1-accelerators-project-3",

        demo: "https://sentinelai.wonderfulpebble-77e0325a.uksouth.azurecontainerapps.io/",
    },

    {
        id: "medcare-ai",
        name: "medcare-ai/",
        title: "MedCare AI Assistant — Hospital RAG Chatbot",
        image: "/projects/chatbot.png",
        description:
            "A hospital customer-service chatbot that retrieves relevant information from a hospital knowledge base before generating answers. It uses retrieval-augmented generation to provide source-cited responses.",
        highlights: [
            "Retrieval-Augmented Generation (RAG)",
            "FAISS Semantic Search",
            "Hugging Face Embeddings",
            "Groq Llama 3.1 Integration",
            "Source-Cited Responses",
            "Response-Time Tracking",
            "Streamlit Chat Interface",
        ],
        stack: [
            "Python", "Streamlit", "LangChain", "FAISS",
            "Hugging Face", "Groq",
        ],
        github: "https://github.com/Achese-creator/MedCare-AI-Assistant",
        demo: "https://medcare-ai-assistant-ylywufspltzxzypx7srwkw.streamlit.app/",
    },

    {
        id: "cardiopredict",
        name: "cardiopredict/",
        title: "CardioPredict — Cardiovascular Risk Prediction",
        image: "/projects/cardio.png",
        description:
            "An end-to-end machine learning application that estimates cardiovascular disease risk using a neural network. It includes feature engineering, external dataset validation, model explainability, and PDF report generation.",
        highlights: [
            "TensorFlow and Keras Deep Learning",
            "BMI, Pulse Pressure and MAP Engineering",
            "External SAHeart Dataset Validation",
            "SHAP Model Explainability",
            "Low, Moderate and High Risk Categories",
            "PDF Report Generation",
            "Interactive Streamlit Application",
        ],
        stack: [
            "Python", "TensorFlow", "Keras", "Scikit-learn",
            "Pandas", "NumPy", "SHAP", "Streamlit", "ReportLab",
        ],
        github: "https://github.com/Achese-creator/CardioPredict",
        demo: "https://cardiopredict406.streamlit.app/",
    },

    {
        id: "student-performance",
        name: "student-performance/",
        title: "Student Performance Predictor",
        image: "/projects/student.png",
        description:
            "A machine learning application that predicts students' exam scores from academic, personal, family and school-related factors. It compares regression models and includes Nigerian grading classification.",
        highlights: [
            "Linear Regression and XGBoost Comparison",
            "Final Model Selected by Prediction Error",
            "R² Score: 0.8258",
            "MAE: 0.4103",
            "Nigerian Grading Classification",
            "Interactive Streamlit Application",
        ],
        stack: [
            "Python", "Pandas", "NumPy", "Scikit-learn",
            "XGBoost", "Joblib", "Streamlit",
        ],
        github: "https://github.com/Achese-creator/student-performance-app",
        demo: "https://student-performance-app-aderqkhkf24zujvwk8ckzo.streamlit.app/",
    },

    {
        id: "coastcast",
        name: "coastcast/",
        title: "CoastCast — Travel Weather Assistant",
        image: "/projects/coastcast.png",
        description:
            "A full-stack travel assistant that combines weather forecasts with local food recommendations, travel videos and map integration. It also supports weather-history management and data export.",
        highlights: [
            "Current Weather and 5-Day Forecasts",
            "Local Cuisine Recommendations",
            "YouTube Travel Video Integration",
            "Google Maps Integration",
            "Browser Geolocation",
            "Weather History Management",
            "CSV, PDF and JSON Export",
            "React Frontend and Express Backend",
        ],
        stack: [
            "React", "Vite", "JavaScript", "Node.js", "Express",
            "SQLite", "WeatherAPI", "Google Maps", "TheMealDB",
            "YouTube API",
        ],
        github: "https://github.com/Achese-creator/CoastCast",
        demo: "https://coast-cast.vercel.app",
    },


    {
        id: "learnlite",
        name: "learnlite/",
        title: "LearnLite — AI-Powered Learning Platform",
        image: "/projects/learnlite-placeholder.svg",
        description:
            "A team-built AI learning platform developed for the NextGen AI Hackathon 2026. It transforms lecture materials into summaries, key concepts, flashcards and quizzes, with an AI tutor grounded in uploaded documents.",
        highlights: [
            "PDF and Image-Based Material Extraction",
            "AI-Generated Summaries and Key Concepts",
            "Flashcards and Quiz Generation",
            "Document-Grounded AI Tutor",
            "Source and Page References",
            "Evidence Validation and Grounded Responses",
            "FastAPI AI Service",
        ],
        stack: [
            "Python", "FastAPI", "Groq", "GPT-OSS-20B",
            "Qwen Vision", "PyMuPDF", "Pydantic", "HTTPX", "Pytest",
        ],
        github: "https://github.com/Achese-creator/learnlite-ai",
        demo: "https://learnlite-ai-flax.vercel.app/",
    },

    {
        id: "opportunitykit",
        name: "opportunitykit/",
        title: "OpportunityKit — Opportunity Intelligence",
        image: "/projects/opportunitykit-placeholder.svg",
        description:
            "A solo-built hackathon application that turns lengthy opportunity announcements into concise, shareable briefs. It helps students and early-career applicants check eligibility against stated requirements using source-backed information.",
        highlights: [
            "Announcement-to-Brief Extraction",
            "Source-Quote Verification",
            "Private Eligibility Checks",
            "Shareable Public Opportunity Pages",
            "WhatsApp Sharing Cards",
            "Document Checklists and Preparation Timelines",
            "Organizer Questions for Missing Information",
        ],
        stack: [
            "Bun", "TypeScript", "Santai AI", "SQLite",
        ],
        github: "https://github.com/Achese-creator/OpportunityKit",
        demo: "https://puritan-ellipse-computer-carrot.artifacts.sant.ai",
    },

    {
        id: "datheon-genai",
        name: "datheon-genai/",
        title: "Datheon — Generative AI and LangChain Internship",
        image: "/projects/datheon-placeholder.svg",
        description:
            "A collection of four practical projects completed during the Datheon Python, Generative AI and LangChain Internship, covering structured LLM extraction, document Q&A, tool-using agents and conversational AI.",
        highlights: [
            "Pydantic-Based Resume Extraction",
            "PDF and TXT Document Q&A",
            "ChromaDB Vector Search with FastEmbed",
            "LangChain Multi-Tool AI Agent",
            "Gemini Function Calling",
            "Streamlit Conversational Chatbot",
            "Automated Tests and Demo Modes",
            "Internship Grade: A+ (9.7/10)",
        ],
        stack: [
            "Python", "Pydantic", "LangChain", "Gemini",
            "ChromaDB", "FastEmbed", "Streamlit", "Pytest",
        ],
        github: "https://github.com/Achese-creator/Datheon_Python_-_Generative_AI_-_LangChain_Internship",
        demo: "",
    },


    {
        id: "medical-insurance",
        name: "medical-insurance/",
        title: "Medical Insurance Cost Predictor",
        image: "/projects/medical-insurance-placeholder.svg",
        description:
            "A machine learning application that estimates annual medical insurance costs using personal and health-related factors. The project explores cost drivers through exploratory data analysis, feature engineering and model explainability. It uses international data as a proxy, not Nigerian NHIS data.",
        highlights: [
            "XGBoost Regression",
            "Exploratory Data Analysis",
            "Feature Engineering",
            "SHAP Model Explainability",
            "Smoking, Age and BMI Impact Analysis",
            "Interactive Streamlit Application",
        ],
        stack: [
            "Python", "Pandas", "NumPy", "Matplotlib",
            "Seaborn", "Scikit-learn", "XGBoost",
            "SHAP", "Streamlit", "Joblib",
        ],
        github: "https://github.com/Achese-creator/medical-insurance-cost-predictor",
        demo: "",
    },

];
