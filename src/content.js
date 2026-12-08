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
      "Hospital floor plans turned into a live, routable map for robots and people.",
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
    video: { webm: "/video/spatial.webm", mp4: "/video/spatial.mp4", poster: "/img/life/spatial-poster.webp" },
    caption: "The live 3D wayfinding map, routing between hospital rooms",
  },
  {
    id: "agenticros",
    featured: true,
    kicker: "Robotics · LLM agents",
    title: "AgenticROS",
    summary:
      "Control ROS 2 robots in plain language from Claude, Gemini, or OpenClaw.",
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
    body: "Spatial platform, autonomy, and robots for hospital logistics.",
  },
  {
    period: "2025 – Now",
    org: "Hardware startup",
    role: "Lead AI Engineer",
    body: "AI engineering, from model development to deployment.",
  },
  {
    period: "2024",
    org: "Canadian Red Cross",
    role: "Database Specialist",
    body: "Data infrastructure for humanitarian operations.",
  },
  {
    period: "2022 – 2024",
    org: "Cognizant",
    role: "Machine Learning Researcher",
    body: "Applied ML research across 13+ domains.",
  },
  {
    period: "2018 – 2021",
    org: "The FMN Group",
    role: "MLOps Engineer",
    body: "Production ML. Forecasting cut inventory costs 12%.",
  },
];

export const EDUCATION = {
  school: "Northeastern University",
  degree: "Master's, Applied Machine Intelligence",
};

export const STACK = [
  { cat: "Robotics", items: ["ROS 2", "Unitree", "AgiBot", "SLAM", "Reinforcement learning", "MPC", "Zenoh"] },
  { cat: "NVIDIA & edge", items: ["Jetson", "Isaac ROS", "Isaac Sim", "Cosmos", "TensorRT", "CUDA"] },
  { cat: "AI", items: ["PyTorch", "Hugging Face", "VLMs", "RAG", "MCP", "FAISS"] },
  { cat: "Software & data", items: ["Python", "C++", "FastAPI", "Docker", "Kafka", "Redis", "SQL", "Spark"] },
  { cat: "Hardware", items: ["Embedded C++", "PCB design", "LiDAR & IMU calibration"] },
];

/** Dated field notes, newest first, drawn from LinkedIn posts. */
export const NOTES = [
  { date: "Oct 2026", slug: "physical-ai-workshop-microbot", title: "VASI Microbot at the Vancouver Physical AI Workshop", img: "/img/microbot-workshop.webp" },
  { date: "May 2026", slug: "classical-navigation-to-reinforcement-learning", title: "From classical navigation to reinforcement learning", img: "/img/life/whiteboard.webp" },
  { date: "Apr 2026", slug: "cosmos-reason-jetson-orin-nano", title: "Cosmos Reason 2B on an 8 GB Jetson", img: "/img/life/vlm-jetson.webp" },
  { date: "Mar 2026", slug: "vancouver-ai-meetup-agenticros", title: "Live robot demo opening BC + AI Meetup #27", img: "/img/agenticros-talk.webp" },
];

export const MISSION = {
  statement: "Making indoor spaces understandable to AI.",
  body: "Hospitals are some of the hardest buildings on earth for a machine to work in. I'm building the spatial intelligence that lets autonomous systems understand them, navigate them, and work alongside the people inside, starting with hospital logistics at VASI.",
  stages: [
    {
      num: "01",
      title: "Map",
      img: "/img/life/floorplan-sketch.webp",
      body: "Turn a building's floor plans into a live, routable model: every room, corridor, lift, door, and access rule.",
      proof: { label: "VASI spatial platform", href: "#vasi" },
    },
    {
      num: "02",
      title: "Understand",
      img: "/img/life/bim-levels.webp",
      body: "Give machines reasoning about the space: vision-language models on edge hardware and policies learned through reinforcement learning.",
      proof: { label: "Field notes", href: "#notes" },
    },
    {
      num: "03",
      title: "Act",
      img: "/img/life/wayfinding-kiosk.webp",
      body: "Robots and agents that move through the building, take requests in plain language, and report what they see.",
      proof: { label: "AgenticROS & Microbot", href: "#agenticros" },
    },
  ],
};

/** Web3Forms access key, injected at build time: .env.local locally, the WEBFORM repo secret in CI. */
export const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY?.trim();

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
  { layer: "Spatial", icon: "map", img: "/img/life/floorplan-graph.webp", call: "One shared building map, not a map per robot", href: "#vasi" },
  { layer: "Perception", icon: "eye", img: "/img/life/microbot-camera.webp", call: "AI runs on the robot, not the cloud", href: "/notes/cosmos-reason-jetson-orin-nano/" },
  { layer: "Autonomy", icon: "route", img: "/img/life/isaac-sim.webp", call: "Learned policies over hand-tuned navigation", href: "/notes/classical-navigation-to-reinforcement-learning/" },
  { layer: "Agents", icon: "bot", img: "/img/life/stage-mic.webp", call: "Any AI agent can drive any ROS 2 robot", href: "#agenticros" },
  { layer: "Hardware", icon: "cpu", img: "/img/life/vasi-robot.webp", call: "A small testbed robot: ideas tested in hours", href: "#microbot" },
];

/** Candid photos under the About intro, so visitors see the person before reaching out. */
export const LIFE = [
  { src: "/img/life/workshop-microbot.webp", caption: "Demoing the VASI Microbot · Physical AI Workshop, Oct 2026" },
  { src: "/img/life/bcai-stage.webp", caption: "Opening BC + AI Meetup #27 · Mar 2026" },
  { src: "/img/life/graduation.webp", caption: "Master's, Applied Machine Intelligence · Northeastern" },
];
