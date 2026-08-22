import { Project } from './types';

export const STUDIO_INFO = {
  name: "IFY LAB",
  logoUrl: "https://raw.githubusercontent.com/Ifeanyichukwu-N/Lab/refs/heads/main/public/Logolab.png",
  title: "Creative Technology & Innovation Studio",
  bio: "IFY LAB is a creative technology and innovation studio focused on building intelligent decentralized infrastructure, digital product engineering, and high-performance web systems. The studio operates at the nexus of artificial intelligence, scalable distributed software, and community-centric digital ecosystems.",
  signatureQuote: "Empowering decentralized users through intelligent infrastructure, robust digital architecture, and precise engineering execution.",
  location: "Lagos, Nigeria",
  leadershipPillars: [
    {
      title: "Intelligent Automation",
      description: "Leveraging state-of-the-art AI systems and agent models to abstract complexity and deliver actionable multi-chain analytics.",
      metric: "01"
    },
    {
      title: "Community-Driven Synergy",
      description: "Cultivating organic, highly engaged global ecosystems that blend unique digital narratives with durable product utilities.",
      metric: "02"
    },
    {
      title: "Distributed Systems Architecture",
      description: "Pioneering seamless analytical pipelines and resilient software layers across modern distributed protocols.",
      metric: "03"
    }
  ]
};

export const PROJECTS: Project[] = [
  {
    id: "data-intel",
    name: "Intelligent Data Engine",
    website: "https://ifylab.xyz",
    logoUrl: "",
    description: "An intelligent multi-chain analytics and automated intelligence framework that delivers real-time market data, contract telemetry, and security insights across distributed blockchain architectures.",
    tags: ["AI Analytics", "Multi-Chain", "Distributed Systems", "Infrastructure"],
    metrics: [
      { label: "Platform Focus", value: "Multi-Chain AI Intelligence" },
      { label: "Target Domain", value: "Real-time Telemetry & Data Forensics" },
      { label: "Core Security", value: "Automated Audits & Threat Scanning" }
    ],
    fullDetails: [
      "Real-time telemetry and state tracking across distributed networks.",
      "Automated security scanning and threat level detection pipelines.",
      "AI-driven discovery engine mapping high-volume on-chain activity."
    ]
  },
  {
    id: "product-lab",
    name: "Decentralized Product Lab",
    website: "https://ifylab.xyz",
    logoUrl: "",
    description: "A high-performance product and community development sandbox exploring digital brand narratives, interactive interfaces, and scalable on-chain utilities.",
    tags: ["Product Engineering", "Community", "Scalable Systems", "Digital Narrative"],
    metrics: [
      { label: "Ecosystem", value: "Distributed Networks & Modern Web" },
      { label: "Core Focus", value: "User Experience & Scalability" },
      { label: "Community", value: "Hyper-Engaged Organic Growth" }
    ],
    fullDetails: [
      "Built on top of high-speed, low-cost decentralized architecture.",
      "Centered on organic brand development and high-retention digital storytelling.",
      "Staged roadmaps targeting immersive interactive initiatives and long-term utility pipelines."
    ]
  }
];
