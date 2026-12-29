export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  filterGroup: 'RAG & LLMs' | 'Agentic' | 'NLP & DL';
  span: string;
  image: string; // Path relative to public/ folder (e.g. '/images/tubetalk-ai.png')
  description: string;
  tech: string[];
  features: string[];
  implementation: string;
  highlight?: string;
  liveDemo?: string;
  githubUrl: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  type: string;
  duration: string;
  location: string;
  description: string;
  skills: string[];
}

export interface CertificationItem {
  title: string;
  provider: string;
  issued: string;
  credentialId?: string;
  skills: string[];
  accent: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    firstName: 'AMIT',
    lastName: 'KUMAR',
    fullName: 'Amit Kumar',
    initials: 'AK',
    role: 'AI & Data Engineer',
    location: 'Hazaribagh, Jharkhand, India',
    email: 'amitkrrana0010@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/amit-kumar-b46ba0306/',
    githubUrl: 'https://github.com/Amitrana-pixel',
    // Simply replace public/images/profile.jpg to change your photo!
    profileImage: '/images/profile.jpg',
    heroHeadline: 'Building Intelligent Experiences With AI & Data.',
    heroIntro:
      "I'm an AI & Data Engineer focused on Machine Learning, Generative AI, Agentic Systems, RAG, LLMs, and Deep Learning—turning complex AI research into reliable, real-world applications.",
    tagline: 'Turning AI Ideas Into Practical Reality',
    summaryParagraphs: [
      'I am an aspiring Machine Learning and Data Science professional with hands-on experience building and deploying AI and machine learning applications using Python.',
      'My interests and practical experience span Machine Learning, Deep Learning, Natural Language Processing, Generative AI, Retrieval-Augmented Generation, LLM applications, and intelligent Agentic AI systems.',
      'I enjoy transforming complex AI technologies into practical applications and continuously exploring innovative ways to solve real-world problems through Artificial Intelligence and Data Engineering.',
    ],
  },

  // Skills revolving around the 3D animated sphere in Hero
  orbitSkills: [
    { label: 'Machine Learning', color: 'bg-accentPurple', border: 'border-accentPurple/45', position: 'top-2 left-1/2 -translate-x-1/2', delay: '0s' },
    { label: 'Gen AI', color: 'bg-accentCyan', border: 'border-accentCyan/45', position: 'top-[20%] -left-2 sm:-left-4', delay: '0.7s' },
    { label: 'Agentic System', color: 'bg-accentBlue', border: 'border-accentBlue/50', position: 'top-[20%] -right-2 sm:-right-4', delay: '1.4s' },
    { label: 'RAG · Vector DB', color: 'bg-accentPurple', border: 'border-accentPurple/40', position: 'bottom-[22%] -left-2 sm:-left-3', delay: '2.1s' },
    { label: 'LLM · LangChain', color: 'bg-accentCyan', border: 'border-accentCyan/45', position: 'bottom-[22%] -right-2 sm:-right-3', delay: '2.8s' },
    { label: 'Deep Learning', color: 'bg-accentBlue', border: 'border-accentBlue/50', position: 'bottom-2 left-1/2 -translate-x-1/2', delay: '3.5s' },
  ],

  capabilities: [
    {
      icon: 'sparkles',
      title: 'Generative AI Applications',
      accent: 'from-accentPurple/25 to-accentBlue/10',
      iconColor: 'text-accentPurple',
      description: 'Designing practical LLM-powered applications with Mistral AI, Hugging Face, and structured runnable pipelines.',
    },
    {
      icon: 'database',
      title: 'Retrieval-Augmented Generation',
      accent: 'from-accentCyan/20 to-accentBlue/10',
      iconColor: 'text-accentCyan',
      description: 'Building grounded knowledge retrieval workflows using vector embeddings, semantic search, and ChromaDB.',
    },
    {
      icon: 'network',
      title: 'Agentic AI Systems',
      accent: 'from-accentBlue/25 to-accentPurple/10',
      iconColor: 'text-accentBlue',
      description: 'Orchestrating specialized Search, Reader, Writer, and Critic agents to automate end-to-end research workflows.',
    },
    {
      icon: 'message-square-code',
      title: 'Natural Language Processing',
      accent: 'from-accentPurple/20 to-accentCyan/10',
      iconColor: 'text-accentPurple',
      description: 'Developing text classification, tokenization, emotion detection, and sequential LSTM language models.',
    },
    {
      icon: 'brain-circuit',
      title: 'Machine Learning & Data',
      accent: 'from-accentBlue/20 to-accentCyan/15',
      iconColor: 'text-accentCyan',
      description: 'Translating exploratory data analysis and predictive modeling into interactive Streamlit web applications.',
    },
    {
      icon: 'file-search',
      title: 'Intelligent Document Systems',
      accent: 'from-accentCyan/20 to-accentPurple/15',
      iconColor: 'text-accentBlue',
      description: 'Extracting, chunking, and indexing multi-document PDFs and audio/video transcripts for conversational QA.',
    },
  ],

  skills: [
    {
      category: 'Core AI & Agentic',
      icon: 'cpu',
      color: 'text-accentCyan',
      span: 'lg:col-span-2',
      items: ['Machine Learning', 'Deep Learning', 'Gen AI', 'Agentic System', 'RAG', 'LLM', 'NLP', 'Predictive Modeling', 'EDA'],
    },
    {
      category: 'Programming & Data',
      icon: 'code-2',
      color: 'text-accentPurple',
      span: 'lg:col-span-1',
      items: ['Python', 'SQL', 'C++', 'Java', 'SQL Server', 'C'],
    },
    {
      category: 'Frameworks & Libraries',
      icon: 'layers',
      color: 'text-accentBlue',
      span: 'lg:col-span-2',
      items: ['PyTorch', 'TensorFlow', 'Keras', 'Scikit-learn', 'LangChain', 'Hugging Face', 'Sentence Transformers', 'Pandas', 'NumPy'],
    },
    {
      category: 'GenAI & Vector Tools',
      icon: 'boxes',
      color: 'text-accentCyan',
      span: 'lg:col-span-1',
      items: ['Mistral AI', 'OpenAI Whisper', 'Sarvam AI', 'ChromaDB', 'Vector Embeddings'],
    },
    {
      category: 'App & Retrieval Tools',
      icon: 'wrench',
      color: 'text-accentPurple',
      span: 'lg:col-span-3',
      items: ['Streamlit', 'Tavily API', 'BeautifulSoup', 'PyPDF', 'Hugging Face Embeddings'],
    },
  ],

  projects: [
    {
      id: 'tubetalk-ai',
      index: '01',
      title: 'TubeTalk AI',
      category: 'AI-Powered Video Intelligence Platform',
      filterGroup: 'RAG & LLMs',
      span: 'lg:col-span-3',
      image: '/images/tubetalk-ai.png',
      description: 'An AI-powered platform that transforms YouTube videos and local audio/video files into searchable conversational knowledge using a Retrieval-Augmented Generation pipeline.',
      tech: ['Python', 'LangChain', 'Mistral AI', 'ChromaDB', 'Whisper', 'Sarvam AI', 'Sentence Transformers'],
      features: [
        'Automated video and audio transcription pipeline',
        'English transcription using OpenAI Whisper',
        'Hinglish transcription using Sarvam AI',
        'Audio extraction using yt-dlp, FFmpeg, and PyDub',
        'Semantic search using vector embeddings',
        'Context-aware question answering',
        'AI-powered content summarization',
      ],
      implementation: 'Combines multilingual speech-to-text routing with chunked ChromaDB vector indexing and Mistral AI via LangChain for grounded conversational synthesis.',
      githubUrl: 'https://github.com/Amitrana-pixel',
    },
    {
      id: 'researchmind',
      index: '02',
      title: 'ResearchMind',
      category: 'Multi-Agent AI Research System',
      filterGroup: 'Agentic',
      span: 'lg:col-span-3',
      image: '/images/researchmind.png',
      description: 'An automated multi-agent research system that performs end-to-end research using specialized Search, Reader, Writer, and Critic agents.',
      tech: ['Python', 'LangChain', 'Mistral AI', 'LCEL', 'Tavily API', 'BeautifulSoup', 'Requests', 'ReportLab'],
      features: [
        'Multi-agent Search, Reader, Writer, and Critic architecture',
        'Real-time web research via Tavily API',
        'Automated content extraction with BeautifulSoup',
        'Structured research summarization',
        'Automated report content generation',
        'Markdown & PDF report generation (ReportLab)',
      ],
      implementation: 'Orchestrated using LangChain Expression Language (LCEL) runnable pipelines so specialized agents refine and critique findings before exporting the final report.',
      liveDemo: 'https://researchmind-multiagent-amit.streamlit.app',
      githubUrl: 'https://github.com/Amitrana-pixel',
    },
    {
      id: 'studybuddy-assistant',
      index: '03',
      title: 'StudyBuddy Assistant',
      category: 'AI-Powered PDF Chatbot',
      filterGroup: 'RAG & LLMs',
      span: 'lg:col-span-2',
      image: '/images/studybuddy.png',
      description: 'A conversational PDF assistant that allows users to interact with multiple documents using Retrieval-Augmented Generation.',
      tech: ['Python', 'LangChain', 'Mistral AI', 'ChromaDB', 'PyPDF'],
      features: [
        'Multi-document conversations',
        'Conversational question answering',
        'Semantic search & vector embeddings',
        'Document processing with PyPDF',
        'Source chunk retrieval',
      ],
      implementation: 'Processes uploaded PDFs into overlapping text chunks indexed in ChromaDB, pairing semantic retrieval with Mistral AI for grounded answers.',
      liveDemo: 'https://studybuddy-assist-amit.streamlit.app',
      githubUrl: 'https://github.com/Amitrana-pixel',
    },
    {
      id: 'next-word-prediction',
      index: '04',
      title: 'Next Word Prediction',
      category: 'LSTM-Based NLP Model',
      filterGroup: 'NLP & DL',
      span: 'lg:col-span-2',
      image: '/images/next-word.png',
      description: 'An LSTM-based next-word prediction system using NLP preprocessing, tokenization, and sequence padding.',
      tech: ['Python', 'TensorFlow', 'Keras', 'NLP'],
      features: [
        'Sequential language modeling',
        'LSTM neural networks',
        'Text preprocessing & tokenization',
        'Predictive text generation',
      ],
      implementation: 'Transforms text corpora into padded sequences to train an LSTM network achieving approximately 73% validation accuracy.',
      highlight: '~73% Val Accuracy',
      liveDemo: 'https://huggingface.co/spaces/amitkrrana/Next-word-Prediction',
      githubUrl: 'https://github.com/Amitrana-pixel',
    },
    {
      id: 'emotion-detection-app',
      index: '05',
      title: 'Emotion Detection App',
      category: 'NLP-Based ML Application',
      filterGroup: 'NLP & DL',
      span: 'lg:col-span-2',
      image: '/images/emotion-detector.png',
      description: 'An NLP-based text emotion detection application that performs real-time predictions through an interactive Streamlit interface.',
      tech: ['Python', 'Scikit-learn', 'Streamlit'],
      features: [
        'Text-based emotion classification',
        'Machine learning inference pipeline',
        'Interactive Streamlit interface',
        'Real-time predictions',
      ],
      implementation: 'Pairs NLP vectorization with a Scikit-learn classification pipeline wrapped in a responsive Streamlit app.',
      liveDemo: 'https://emotion-detector-amit.streamlit.app',
      githubUrl: 'https://github.com/Amitrana-pixel',
    },
  ] as Project[],

  experience: [
    {
      role: 'Artificial Intelligence Intern',
      organization: 'InAmigos Foundation (IAF)',
      type: 'Internship',
      duration: 'Dec 2026 · 1 mo',
      location: 'India · Remote',
      description: 'Working as an AI Intern to build and think for better AI solutions.',
      skills: ['Artificial Intelligence (AI)'],
    },
    {
      role: 'Data Science Intern',
      organization: 'CodSoft',
      type: 'Internship',
      duration: 'Jul 2026 · 1 mo',
      location: 'Remote',
      description: 'Completed a virtual Data Science internship focused on practical data science and machine learning algorithm tasks and projects.',
      skills: ['Data Science', 'Machine Learning Algorithms'],
    },
  ] as ExperienceItem[],

  education: [
    {
      degree: 'Bachelor of Computer Applications — Computer & Information Technology',
      institution: 'AISECT University, Hazaribag (Jharkhand)',
      duration: 'Sep 2024 – Jul 2027',
      coursework: ['Data Structures and Algorithms', 'Object-Oriented Programming', 'Database Management Systems'],
    },
  ],

  certifications: [
    { title: 'AI/ML for Geodata Analysis', provider: 'ISRO — Indian Space Research Organisation', issued: 'Issued Sep 2026', credentialId: 'CKVBB3DGpx', skills: ['Remote Sensing'], accent: 'text-accentCyan border-accentCyan/35 bg-accentCyan/10' },
    { title: 'ISRO Bharatiya Antariksh Hackathon 2026', provider: 'ISRO — Indian Space Research Organization', issued: 'Issued Aug 2026', credentialId: '2026H2S06BAH-P34107', skills: [], accent: 'text-accentPurple border-accentPurple/35 bg-accentPurple/10' },
    { title: 'Agentic AI Foundations Associate', provider: 'Oracle', issued: 'Issued Aug 2026', credentialId: '103514620AAI26OFA', skills: ['Agentic Workflows'], accent: 'text-rose-400 border-rose-400/35 bg-rose-500/10' },
    { title: 'Agentic AI', provider: 'GeeksforGeeks', issued: 'Issued Jul 2026', skills: [], accent: 'text-emerald-400 border-emerald-400/35 bg-emerald-500/10' },
    { title: 'Deloitte Australia — Data Analytics Job Simulation', provider: 'Forage', issued: 'Issued Jul 2026', credentialId: 'mz7tRZi3i8uEugyDp', skills: ['Data Analytics'], accent: 'text-accentBlue border-accentBlue/35 bg-accentBlue/10' },
    { title: 'Data Science & ML', provider: 'GeeksforGeeks', issued: 'Issued Apr 2026', skills: ['Machine Learning', 'Deep Learning'], accent: 'text-emerald-400 border-emerald-400/35 bg-emerald-500/10' },
    { title: 'Career Essentials in Generative AI', provider: 'Microsoft & LinkedIn', issued: 'Issued Feb 2026', skills: ['Responsible AI', 'Generative AI'], accent: 'text-accentCyan border-accentCyan/35 bg-accentCyan/10' },
    { title: 'Generative AI Studio', provider: 'Simplilearn', issued: 'Issued Dec 2025', skills: ['AI Productivity', 'Microsoft Copilot'], accent: 'text-accentPurple border-accentPurple/35 bg-accentPurple/10' },
  ] as CertificationItem[],
};
