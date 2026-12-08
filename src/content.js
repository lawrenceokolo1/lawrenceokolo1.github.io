export const LINKS = {
  github: "https://github.com/lawrenceokolo1",
  linkedin: "https://www.linkedin.com/in/lawrence-okolo",
  huggingface: "https://huggingface.co/Lawrence-okolo",
  email: "okololawrence48@yahoo.com",
  vasiEmail: "lawrence@vasi.ca",
};

export const NAV = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Notes", href: "/#notes" },
  { label: "Experience", href: "/#experience" },
];

/** Quick facts in the homepage About strip. */
export const ABOUT_FACTS = [
  { k: "Now", v: "Robotics & AI engineering, VASI Systems · Lead AI Engineer, hardware startup" },
  { k: "Focus", v: "Robotics, spatial AI, edge AI on NVIDIA Jetson, AI agents for ROS 2" },
  { k: "Education", v: "Master's, Applied Machine Intelligence, Northeastern University" },
  { k: "Healthcare", v: "PHSA LearningHub: privacy & cybersecurity, OH&S, partner engagement" },
];

/**
 * Featured projects, most interesting first. `visual` picks the card art:
 * an image path, or a named SVG motif drawn in Visual.jsx.
 */
export const PROJECTS = [
  {
    id: "vasi",
    featured: true,
    kicker: "Robotics · Spatial AI",
    title: "VASI spatial platform",
    summary:
      "Turns hospital floor plans into a live model of the building, every room, corridor, lift, and door, so autonomous robots and people can navigate it. The foundation for VASI's hospital robots.",
    points: [
      "Floor plans to a routable building model, no manual scanning",
      "One map shared by robots, wayfinding, and building insight",
      "Running live in the browser today",
    ],
    stack: ["TypeScript", "Spatial graphs", "Routing", "Robotics"],
    links: [
      { label: "Open the live map", href: "https://spatial.vasi.ca/jj" },
      { label: "vasi.ca", href: "https://vasi.ca" },
    ],
    visual: "/img/vasi-map.webp",
  },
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
    id: "microbot",
    line: "Small autonomous robot designed, wired, and programmed in the VASI lab.",
    kicker: "Robotics · Hardware",
    title: "VASI Microbot",
    summary:
      "A small-scale robot that represents what VASI is building: designed, wired, and programmed in our Vancouver lab as part of our work in autonomous robotics and spatial intelligence.",
    points: [
      "Built end to end in-house: hardware, wiring, and software",
      "Demoed at the Vancouver Physical AI Workshop hosted by Voxel51",
      "A testbed for the autonomy behind VASI's hospital logistics robots",
    ],
    stack: ["Robotics", "Embedded", "Autonomy"],
    links: [
      { label: "vasi.ca", href: "https://vasi.ca" },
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
    org: "VASI Systems",
    role: "Robotics & AI Engineering",
    body: "Own VASI's technical strategy and architecture end to end: the spatial platform, perception and autonomy, the agent and language layers, and the robot hardware. Set the direction to move autonomy from a classical navigation stack to reinforcement learning, and to run vision-language models on the robot rather than in the cloud. Still hands-on across Unitree and AgiBot quadrupeds and our own custom robots, including the VASI Microbot built in our Vancouver lab.",
  },
  {
    period: "2025 – Now",
    org: "Hardware startup",
    role: "Lead AI Engineer",
    body: "Leading AI engineering across robotics and applied AI, from model development to deployment infrastructure.",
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
  { cat: "Robots & platforms", items: ["Unitree quadrupeds", "AgiBot quadrupeds", "Custom robots (VASI Microbot)", "AMD Ryzen", "ROS 2"] },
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
  statement: "Making indoor spaces understandable to AI.",
  body: "Hospitals are some of the hardest buildings on earth for a machine to work in. I'm building the spatial intelligence that lets autonomous systems understand them, navigate them, and work alongside the people inside, starting with hospital logistics at VASI.",
  stages: [
    {
      num: "01",
      title: "Map",
      body: "Turn a building's floor plans into a live, routable model: every room, corridor, lift, door, and access rule.",
      proof: { label: "VASI spatial platform", href: "#vasi" },
    },
    {
      num: "02",
      title: "Understand",
      body: "Give machines reasoning about the space: vision-language models on edge hardware and policies learned through reinforcement learning.",
      proof: { label: "Field notes", href: "#notes" },
    },
    {
      num: "03",
      title: "Act",
      body: "Robots and agents that move through the building, take requests in plain language, and report what they see.",
      proof: { label: "AgenticROS & Microbot", href: "#agenticros" },
    },
  ],
};

/** Who I want to work with; each card's button preselects it in the partner form. */
export const PARTNERS = [
  {
    who: "Hospitals & health authorities",
    body: "Autonomous logistics and indoor wayfinding for your facility, built on a live map of your building.",
    cta: "Talk about your facility",
  },
  {
    who: "Robotics & hardware companies",
    body: "Bring your robots onto VASI's spatial platform, or connect ROS 2 fleets to AI agents through AgenticROS.",
    cta: "Explore an integration",
  },
  {
    who: "Research & academia",
    body: "Collaborate on reinforcement learning, spatial AI, and vision-language models running on edge hardware.",
    cta: "Propose a collaboration",
  },
  {
    who: "Investors & programs",
    body: "VASI is part of the Google for Startups Cloud Program and NVIDIA Inception. Happy to share where we're headed.",
    cta: "Start a conversation",
  },
  {
    who: "Events & communities",
    body: "Talks and live robot demos on agentic AI, ROS 2, and physical AI, like the BC + AI meetup opener.",
    cta: "Invite me to speak",
  },
];

export const BACKERS = [
  { name: "Google for Startups Cloud Program", src: "/img/backer-google.webp" },
  { name: "NVIDIA Inception Program", src: "/img/backer-nvidia.webp" },
];

/**
 * The VASI stack, layer by layer, with the architectural call made at each layer and why.
 * Rendered as the homepage "Architecture" section.
 */
export const ARCHITECTURE = [
  {
    layer: "Spatial",
    what: "Floor plans become a live, routable graph of every room, corridor, lift, door, and access rule.",
    decision: "One shared building model for robots, wayfinding, and analytics, instead of a separate SLAM map per robot. Mapping a new building becomes a data problem, not a site visit.",
    href: "#vasi",
  },
  {
    layer: "Perception & reasoning",
    what: "Vision-language models that let a robot interpret what it sees in a corridor.",
    decision: "Inference runs on the robot, on NVIDIA Jetson, not in the cloud. Hospital networks often won't let camera frames leave the building, and a robot can't wait on a round trip to decide.",
    href: "/notes/cosmos-reason-jetson-orin-nano/",
  },
  {
    layer: "Autonomy",
    what: "How the robot moves: localization, planning, and control across quadrupeds and custom platforms.",
    decision: "Moving from a hand-tuned classical navigation stack to reinforcement learning, so policies carry over to a new hospital or a new robot body without being rebuilt.",
    href: "/notes/classical-navigation-to-reinforcement-learning/",
  },
  {
    layer: "Agent interface",
    what: "AgenticROS: natural-language control of ROS 2 robots from Claude, Gemini, or OpenClaw.",
    decision: "Agent-agnostic and transport-agnostic (rosbridge, Zenoh, WebRTC) by design, so customers use the AI tools they already trust and the robots they already own. Open source to earn that trust.",
    href: "#agenticros",
  },
  {
    layer: "Hardware & iteration",
    what: "Unitree and AgiBot quadrupeds, plus robots built in-house.",
    decision: "The VASI Microbot is a deliberately small, cheap testbed. New perception models and navigation ideas get tried there in hours, not on a full-size robot in days.",
    href: "#microbot",
  },
];
