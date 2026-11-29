export const LINKS = {
  github: "https://github.com/lawrenceokolo1",
  linkedin: "https://www.linkedin.com/in/lawrence-okolo",
  huggingface: "https://huggingface.co/Lawrence-okolo",
  email: "okololawrence48@yahoo.com",
};

export const NAV = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Notes", href: "/#notes" },
  { label: "Experience", href: "/#experience" },
];

/** Shown in the hero and contact sections. */
export const AVAILABILITY =
  "Available for freelance, contract and consulting work in AI, machine learning, data engineering and robotics.";

/** Quick facts in the homepage About strip. */
export const ABOUT_FACTS = [
  { k: "Now", v: "Lead AI Engineer, HUGE · Robotics R&D, VASI Systems" },
  { k: "Focus", v: "Applied AI, machine learning, data engineering, robotics" },
  { k: "Education", v: "Master's, Applied Machine Intelligence, Northeastern University" },
  { k: "Open to", v: "Freelance, contract and consulting engagements" },
];

/**
 * Featured projects, most interesting first. `visual` picks the card art:
 * an image path, or a named SVG motif drawn in Visual.jsx.
 */
export const PROJECTS = [
  {
    id: "agenticros",
    featured: true,
    kicker: "Robotics · LLM agents",
    title: "AgenticROS",
    summary:
      "An agent-agnostic interface layer that lets you control and query ROS 2 robots in natural language from Claude Code, Claude desktop, Gemini CLI, or OpenClaw.",
    points: [
      "Platform-agnostic core over rosbridge, Zenoh, local, and WebRTC transports",
      "MCP server for Claude, function calling for Gemini, plugin for OpenClaw",
      "ROS 2 workspace with discovery, agent, and follow-me packages",
      "Live demo opening Vancouver AI Meetup #27 (BC + AI) at the H.R. MacMillan Space Centre",
    ],
    stack: ["TypeScript", "ROS 2", "MCP", "Zenoh", "Docker"],
    links: [
      { label: "GitHub", href: "https://github.com/lawrenceokolo1/agenticros" },
      { label: "agenticros.com", href: "https://agenticros.com" },
    ],
    visual: "/img/agenticros-talk.webp",
    photo: true,
    caption: "Presenting the AgenticROS stack · BC + AI, Mar 2026 · Photo: Michelle Diamond",
  },
  {
    id: "vasi",
    featured: true,
    kicker: "Spatial computing · Robotics · at VASI Systems",
    title: "Spatial platform and autonomous robots",
    summary:
      "Work at VASI Systems: a platform that turns building floor plans into a live, routable model of every room, corridor, lift, and door, plus the robots that navigate it.",
    points: [
      "Floor plans to a routable building model, no manual scanning",
      "One map shared by robots, wayfinding, and building insight",
      "VASI Microbot: built in-house end to end, demoed at the Vancouver Physical AI Workshop",
    ],
    stack: ["TypeScript", "Spatial graphs", "Routing", "ROS 2", "Embedded"],
    links: [
      { label: "Open the live map", href: "https://spatial.vasi.ca/jj" },
    ],
    visual: "/img/vasi-map.webp",
  },
  {
    id: "fery",
    line: "Production AI assistant for Canadian ferry schedules, in plain language.",
    kicker: "LLM · Production AI",
    title: "Fery",
    summary:
      "A production AI assistant that answers plain-language questions about Canadian ferry routes and sailings against structured schedule data. No login, no signup wall.",
    points: [
      "Multi-model stack: retrieval, self-evaluation, and response generation",
      "Launched on Quebec, one of Canada's most complex ferry networks",
    ],
    stack: ["TypeScript", "LLMs", "RAG", "Evaluation"],
    links: [
      { label: "fery.ca", href: "https://fery.ca" },
      { label: "How it works", href: "https://vasi.ca/blog/fery-and-the-robot" },
    ],
  },
  {
    id: "vit-faiss",
    line: "Visual product search over ~148k products with ViT + FAISS.",
    kicker: "Computer vision · MLOps",
    title: "Visual product search",
    summary:
      "Multi-category visual product recommendation on the Amazon Berkeley Objects dataset. ViT image embeddings and text embeddings fused at query time, searched with FAISS.",
    points: [
      "Exact search across ~148k products with FAISS IndexFlatIP",
      "Image + text late fusion, alpha tuned with MLflow",
      "Evaluated with Recall@K and mAP; FastAPI service, Docker, unit tests",
    ],
    stack: ["Python", "ViT", "FAISS", "FastAPI", "MLflow", "Docker"],
    links: [
      { label: "Live demo", href: "https://huggingface.co/spaces/Lawrence-okolo/product-recommendation" },
      { label: "GitHub", href: "https://github.com/lawrenceokolo1/vit-faiss-product-recommendation" },
    ],
  },
  {
    id: "vegetation",
    line: "Landsat change detection of vegetation loss, tied to StatCan boundaries.",
    kicker: "Geospatial · Remote sensing",
    title: "Canada vegetation loss",
    summary:
      "A geospatial pipeline that joins Statistics Canada boundaries with Landsat 8 imagery to map vegetation loss across Canada's fire-prone provinces, 2022 to 2025.",
    points: [
      "dNBR change layer from season-matched Landsat composites",
      "Results tied to real jurisdictions: province, division, municipality",
      "Interactive severity maps exported as standalone HTML",
    ],
    stack: ["Python", "Earth Engine", "GeoPandas", "geemap"],
    links: [
      { label: "GitHub", href: "https://github.com/lawrenceokolo1/Canada_Boundary_Vegetation_Loss" },
    ],
  },
  {
    id: "health",
    line: "Deployed home-care scheduler, diabetes risk model, and data profiler.",
    kicker: "Healthcare ML",
    title: "Healthcare ML apps",
    summary:
      "A suite of deployed healthcare tools: a BC home-care appointment scheduler with map views, a diabetes risk predictor, and a 60-second dataset profiler.",
    points: [
      "Patient, provider, and appointment management on SQLite",
      "Probabilistic diabetes risk from glucose, BMI, HbA1c, and symptoms",
      "Deployed on Streamlit Cloud",
    ],
    stack: ["Python", "scikit-learn", "Streamlit", "Folium"],
    links: [
      { label: "Live apps", href: "https://lawrence-project.streamlit.app" },
      { label: "GitHub", href: "https://github.com/lawrenceokolo1/inactive-BC" },
    ],
  },
];

export const EXPERIENCE = [
  {
    period: "2025 – Now",
    org: "HUGE",
    role: "Lead AI Engineer",
    body: "Leading AI engineering across robotics and applied AI, from model development to deployment infrastructure.",
  },
  {
    period: "2025 – Now",
    org: "VASI Systems",
    role: "Robotics R&D",
    body: "Building the spatial platform, robots, and AI stack for indoor autonomous navigation. Leading the move from a classical navigation stack to reinforcement learning across Unitree and AgiBot quadrupeds and custom robots.",
  },
  {
    period: "2024",
    org: "Canadian Red Cross",
    role: "Database Specialist",
    body: "Data infrastructure and quality standards for humanitarian operations across Canada.",
  },
  {
    period: "2022 – 2024",
    org: "Cognizant",
    role: "Machine Learning Researcher",
    body: "Applied ML research across deep learning, statistical modelling, and ML systems design in 13+ technical domains.",
  },
  {
    period: "2018 – 2021",
    org: "The FMN Group",
    role: "MLOps Engineer",
    body: "Built and ran production ML infrastructure for nearly four years. Demand-forecasting models across multiple regions cut inventory costs by 12%.",
  },
];

export const EDUCATION = {
  school: "Northeastern University",
  degree: "Master's, Applied Machine Intelligence",
};

export const STACK = [
  { cat: "Robots & platforms", items: ["Unitree quadrupeds", "AgiBot quadrupeds", "Custom robots", "AMD Ryzen", "ROS 2"] },
  { cat: "NVIDIA", items: ["Jetson platform", "Isaac ROS", "Isaac Sim", "Cosmos", "TensorRT", "CUDA"] },
  { cat: "Robotics software", items: ["SLAM & localization", "Multi-sensor fusion", "Path planning & obstacle avoidance", "Reinforcement learning", "Model predictive control", "Fleet management & task dispatch", "Zenoh"] },
  { cat: "Deployment & field ops", items: ["Robot commissioning", "Sensor calibration (LiDAR, RGB-D, IMU)", "Site mapping", "Routes & safety zones", "Elevator & door integration", "Charging docks", "Runbooks"] },
  { cat: "Hardware", items: ["Embedded firmware (C++)", "PCB design", "Hardware controllers", "Electromechanical systems", "Hardware-software integration"] },
  { cat: "AI & agents", items: ["PyTorch", "Hugging Face", "ViT & CLIP", "VLMs", "RAG", "MCP", "FAISS", "On-device inference"] },
  { cat: "Software & infra", items: ["Python", "C++", "FastAPI", "Docker", "GitHub Actions", "PyTest", "Linux & networking", "Kafka", "Redis", "Prometheus & Grafana", "MLflow"] },
  { cat: "Data & geo", items: ["SQL", "Pandas", "Spark", "Earth Engine", "GeoPandas"] },
];

/** Dated field notes, newest first, drawn from LinkedIn posts. */
export const NOTES = [
  {
    date: "Oct 2026",
    slug: "physical-ai-workshop-microbot",
    title: "Took the VASI Microbot to the Vancouver Physical AI Workshop",
    body: "Demoed our in-house robot at the workshop hosted by Voxel51: a small machine standing in for a much bigger system.",
  },
  {
    date: "May 2026",
    slug: "classical-navigation-to-reinforcement-learning",
    title: "Moved VASI's autonomy from classical navigation to reinforcement learning",
    body: "Stepping back from the navigation stack that got us here, and investing in RL training, policy evaluation, and production integration.",
  },
  {
    date: "Apr 2026",
    slug: "cosmos-reason-jetson-orin-nano",
    title: "Ran NVIDIA Cosmos Reason 2B on an 8 GB Jetson Orin Nano Super",
    body: "Got a vision-language reasoning model launching cleanly on a memory-constrained edge device by stopping the desktop, disabling swap, and flushing the OS cache first.",
  },
  {
    date: "Mar 2026",
    slug: "vancouver-ai-meetup-agenticros",
    title: "Opened Vancouver AI Meetup #27 with a live robot demo",
    body: "On stage at the H.R. MacMillan Space Centre for BC + AI, showing OpenClaw agents controlling a real autonomous robot through AgenticROS.",
  },
];

export const MISSION = {
  statement: "Building intelligent systems across software, data, and the physical world.",
  body: "I work across the full path from data to deployed system: the pipelines that feed models, the models themselves, and the software and robots that put them to work.",
  stages: [
    {
      num: "01",
      title: "AI & LLM systems",
      body: "Retrieval-augmented generation, agentic workflows, and production LLM applications with evaluation built in.",
      proof: { label: "AgenticROS & Fery", href: "#agenticros" },
    },
    {
      num: "02",
      title: "Machine learning & data",
      body: "Recommendation, forecasting, and computer vision models, and the data infrastructure and MLOps that keep them reliable.",
      proof: { label: "Visual product search", href: "#vit-faiss" },
    },
    {
      num: "03",
      title: "Robotics & physical AI",
      body: "Spatial mapping, autonomous navigation, reinforcement learning, and vision-language models on edge hardware.",
      proof: { label: "Spatial platform & robots", href: "#vasi" },
    },
  ],
};

const mail = (subject) => `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}`;

/** Engagements I take on; each opens an email with the subject filled in. */
export const SERVICES = [
  {
    who: "AI & LLM applications",
    body: "RAG systems, AI agents, and LLM features built for production, with retrieval, evaluation, and monitoring.",
    cta: "Discuss an AI project",
    href: mail("AI / LLM project"),
  },
  {
    who: "Machine learning models",
    body: "Recommendation, prediction, and computer vision models, from prototype to a deployed, tested service.",
    cta: "Discuss an ML project",
    href: mail("Machine learning project"),
  },
  {
    who: "Data engineering",
    body: "Data pipelines, data quality, and the infrastructure that analytics and ML depend on.",
    cta: "Discuss a data project",
    href: mail("Data engineering project"),
  },
  {
    who: "Robotics & autonomy",
    body: "ROS 2 integration, navigation, edge AI on NVIDIA Jetson, and connecting robots to AI agents.",
    cta: "Discuss a robotics project",
    href: mail("Robotics project"),
  },
  {
    who: "Consulting & contract roles",
    body: "Technical advice, architecture reviews, and short- or long-term contract engineering.",
    cta: "Start a conversation",
    href: mail("Contract / consulting engagement"),
  },
];
