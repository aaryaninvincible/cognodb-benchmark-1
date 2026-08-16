// Comprehensive Dataset for TalentGraph Org Intelligence

export const METRICS = {
  peopleCount: 18,
  teamsCount: 6,
  skillsCount: 24,
  projectsCount: 8,
  relationshipsCount: 134
};

export const TEAMS = [
  "Platform Engineering",
  "Mobile",
  "Data & ML",
  "Security",
  "Frontend UX",
  "DevOps & Cloud"
];

export const SKILLS_LIST = [
  "Node.js", "Cypher", "React", "TypeScript", "Python", "TensorFlow", 
  "GraphQL", "Kubernetes", "Docker", "Go", "PostgreSQL", "Redis", 
  "Swift", "Kotlin", "Kafka", "AWS", "Security Audit", "TailwindCSS",
  "Elasticsearch", "gRPC", "Rust", "CI/CD", "Neo4j", "CognoDB"
];

export const PEOPLE_DIRECTORY = [
  {
    id: "p1",
    name: "Aanya Mehta",
    role: "Staff Backend Engineer",
    team: "Platform Engineering",
    initials: "AM",
    bio: "Lead architect focusing on high-throughput graph database engines, distributed caching, and microservice resilience.",
    skills: [
      { name: "Node.js", level: 5 },
      { name: "Cypher", level: 5 },
      { name: "CognoDB", level: 5 },
      { name: "Go", level: 4 },
      { name: "Redis", level: 4 }
    ],
    projects: [
      { id: "proj1", title: "Atlas Graph Explorer", role: "Lead Architect" },
      { id: "proj4", title: "Harbor Reliability", role: "Tech Reviewer" }
    ],
    collaborators: ["Ben Thompson", "Elena Petrova", "Sara Okafor"]
  },
  {
    id: "p2",
    name: "Arin Kapoor",
    role: "React Native Engineer",
    team: "Mobile",
    initials: "AK",
    bio: "Specializes in cross-platform mobile apps, offline-first sync engines, and UI performance tuning.",
    skills: [
      { name: "React", level: 5 },
      { name: "TypeScript", level: 5 },
      { name: "Swift", level: 4 },
      { name: "Kotlin", level: 3 }
    ],
    projects: [
      { id: "proj2", title: "Beacon Mobile", role: "Lead Developer" }
    ],
    collaborators: ["Camila Silva", "Marcus Vance"]
  },
  {
    id: "p3",
    name: "Ben Thompson",
    role: "Backend Engineer",
    team: "Platform Engineering",
    initials: "BT",
    bio: "Builds high-performance gRPC microservices and handles CognoDB schema migrations.",
    skills: [
      { name: "Node.js", level: 4 },
      { name: "TypeScript", level: 4 },
      { name: "Cypher", level: 3 },
      { name: "PostgreSQL", level: 4 }
    ],
    projects: [
      { id: "proj1", title: "Atlas Graph Explorer", role: "Backend Contributor" }
    ],
    collaborators: ["Aanya Mehta", "Jin Park"]
  },
  {
    id: "p4",
    name: "Camila Silva",
    role: "iOS Engineer",
    team: "Mobile",
    initials: "CS",
    bio: "Expert in native iOS development, Combine framework, and local graph caching.",
    skills: [
      { name: "Swift", level: 5 },
      { name: "React", level: 3 },
      { name: "GraphQL", level: 4 }
    ],
    projects: [
      { id: "proj2", title: "Beacon Mobile", role: "iOS Specialist" }
    ],
    collaborators: ["Arin Kapoor"]
  },
  {
    id: "p5",
    name: "Elena Petrova",
    role: "Principal Data Scientist",
    team: "Data & ML",
    initials: "EP",
    bio: "Pioneers graph neural networks, recommendation engines, and natural language query generation.",
    skills: [
      { name: "Python", level: 5 },
      { name: "TensorFlow", level: 5 },
      { name: "Cypher", level: 4 },
      { name: "Kafka", level: 4 }
    ],
    projects: [
      { id: "proj3", title: "Compass Recommendations", role: "ML Lead" }
    ],
    collaborators: ["Aanya Mehta", "Devon Zhang"]
  },
  {
    id: "p6",
    name: "Fatima Rahman",
    role: "Security Engineer",
    team: "Security",
    initials: "FR",
    bio: "Focuses on zero-trust authentication, zero-knowledge proofs, and automated vulnerability scanning.",
    skills: [
      { name: "Security Audit", level: 5 },
      { name: "Go", level: 4 },
      { name: "Kubernetes", level: 4 }
    ],
    projects: [
      { id: "proj5", title: "Keystone Identity", role: "Security Auditor" }
    ],
    collaborators: ["Sara Okafor", "Jin Park"]
  },
  {
    id: "p7",
    name: "Jin Park",
    role: "DevOps Engineer",
    team: "DevOps & Cloud",
    initials: "JP",
    bio: "Automates Kubernetes infrastructure, CI/CD pipelines, and multi-region failover for CognoDB nodes.",
    skills: [
      { name: "Kubernetes", level: 5 },
      { name: "Docker", level: 5 },
      { name: "AWS", level: 5 },
      { name: "CI/CD", level: 5 }
    ],
    projects: [
      { id: "proj4", title: "Harbor Reliability", role: "Infrastructure Lead" }
    ],
    collaborators: ["Sara Okafor", "Fatima Rahman"]
  },
  {
    id: "p8",
    name: "Sara Okafor",
    role: "Infrastructure Lead",
    team: "DevOps & Cloud",
    initials: "SO",
    bio: "Oversees site reliability engineering, telemetry monitoring, and CognoDB cluster scaling.",
    skills: [
      { name: "Kubernetes", level: 5 },
      { name: "AWS", level: 5 },
      { name: "Go", level: 4 },
      { name: "Elasticsearch", level: 4 }
    ],
    projects: [
      { id: "proj4", title: "Harbor Reliability", role: "SRE Lead" }
    ],
    collaborators: ["Aanya Mehta", "Jin Park"]
  }
];

export const PROJECTS_DIRECTORY = [
  {
    id: "proj1",
    title: "Atlas Graph Explorer",
    team: "Platform Engineering",
    status: "planning",
    description: "Next-gen web explorer for real-time visualization of CognoDB organizational graphs and node traversals.",
    requiredSkills: ["Node.js", "Cypher", "React", "CognoDB", "TypeScript"],
    teamMembers: [
      { name: "Aanya Mehta", role: "Lead Architect" },
      { name: "Ben Thompson", role: "Backend Contributor" }
    ],
    skillGaps: {
      mustHave: ["TypeScript"],
      niceToHave: ["GraphQL"]
    },
    cypherQuery: `MATCH (p:Project {title: "Atlas Graph Explorer"})-[:REQUIRES_SKILL]->(s:Skill)\nWHERE NOT EXISTS {\n  MATCH (m:Person)-[:WORKS_ON]->(p)\n  WHERE (m)-[:HAS_SKILL]->(s)\n}\nRETURN s.name AS missing_skill;`
  },
  {
    id: "proj2",
    title: "Beacon Mobile",
    team: "Mobile",
    status: "active",
    description: "Cross-platform mobile application giving field teams offline graph inspection capabilities.",
    requiredSkills: ["React", "TypeScript", "Swift", "Kotlin"],
    teamMembers: [
      { name: "Arin Kapoor", role: "Lead Developer" },
      { name: "Camila Silva", role: "iOS Specialist" }
    ],
    skillGaps: {
      mustHave: [],
      niceToHave: ["CI/CD"]
    },
    cypherQuery: `MATCH (p:Project {title: "Beacon Mobile"})-[:REQUIRES_SKILL]->(s:Skill)\nRETURN s.name, count(s) AS total_coverage;`
  },
  {
    id: "proj3",
    title: "Compass Recommendations",
    team: "Data & ML",
    status: "planning",
    description: "AI-driven recommendation engine suggesting cross-functional project pairings based on skill graphs.",
    requiredSkills: ["Python", "TensorFlow", "Cypher", "Kafka"],
    teamMembers: [
      { name: "Elena Petrova", role: "ML Lead" }
    ],
    skillGaps: {
      mustHave: ["Kafka"],
      niceToHave: ["Rust"]
    },
    cypherQuery: `MATCH (p:Project {title: "Compass Recommendations"})-[:REQUIRES_SKILL]->(s:Skill)\nWHERE NOT (p)<-[:WORKS_ON]-(:Person)-[:HAS_SKILL]->(s)\nRETURN s.name AS critical_gap;`
  },
  {
    id: "proj4",
    title: "Harbor Reliability",
    team: "Platform Engineering",
    status: "active",
    description: "Multi-region replication and automated failover service for CognoDB cloud enterprise nodes.",
    requiredSkills: ["Kubernetes", "AWS", "Go", "Docker"],
    teamMembers: [
      { name: "Sara Okafor", role: "SRE Lead" },
      { name: "Jin Park", role: "Infrastructure Lead" }
    ],
    skillGaps: {
      mustHave: [],
      niceToHave: ["Security Audit"]
    },
    cypherQuery: `MATCH (p:Project {title: "Harbor Reliability"})<-[:WORKS_ON]-(m:Person)-[:HAS_SKILL]->(s:Skill)\nRETURN m.name, s.name;`
  },
  {
    id: "proj5",
    title: "Keystone Identity",
    team: "Security",
    status: "active",
    description: "Zero-trust IAM and RBAC role graph management for enterprise database access.",
    requiredSkills: ["Security Audit", "Go", "Kubernetes"],
    teamMembers: [
      { name: "Fatima Rahman", role: "Security Auditor" }
    ],
    skillGaps: {
      mustHave: [],
      niceToHave: ["Cypher"]
    },
    cypherQuery: `MATCH (p:Project {title: "Keystone Identity"})-[:REQUIRES_SKILL]->(s:Skill)\nRETURN p, s;`
  }
];

export const BRIDGES_DATA = [
  {
    person: "Aanya Mehta",
    role: "Staff Backend Engineer",
    team: "Platform Engineering",
    bridges: ["Data & ML", "DevOps & Cloud"],
    sharedProjects: ["Atlas Graph Explorer", "Harbor Reliability"]
  },
  {
    person: "Sara Okafor",
    role: "Infrastructure Lead",
    team: "DevOps & Cloud",
    bridges: ["Platform Engineering", "Security"],
    sharedProjects: ["Harbor Reliability", "Keystone Identity"]
  },
  {
    person: "Elena Petrova",
    role: "Principal Data Scientist",
    team: "Data & ML",
    bridges: ["Platform Engineering", "Frontend UX"],
    sharedProjects: ["Compass Recommendations", "Atlas Graph Explorer"]
  }
];
