export const content = {
  devops: {
    name: "Sujal Maity",

    role: "DevOps & Cloud Enthusiast",

    tagline: "Automating workflows and learning by building real systems",

    description:
      "I build and experiment with cloud infrastructure and CI/CD pipelines using AWS free tier and open-source tools. Focused on understanding how systems scale, deploy, and stay reliable.",

    nav: ["System", "About", "Pipelines", "Stack", "Journey", "Contact"],

    cta: "View Projects",

    metrics: [
      { label: "Projects", value: "5+" },
      { label: "Deployments", value: "10+" },
      { label: "Learning Hours", value: "200+" },
      { label: "Tools Used", value: "8+" },
    ],

    sectionTitles: {
      about: "// About the Operator",
      projects: "Pipelines & Deployments",
      skills: "Tech Stack",
      experience: "Learning Journey",
      contact: "Open a Channel",
    },

    projects: [
      {
        title: "CI/CD Pipeline for Web App",
        tag: "GitHub Actions · Docker",
        desc: "Built an automated pipeline to build and deploy a containerized web application, reducing manual deployment effort and ensuring consistent builds.",
        stat: "Automated Deployments",
      },
      {
        title: "Monitoring Setup",
        tag: "Prometheus · Grafana",
        desc: "Implemented system monitoring and dashboards to track performance and understand application behavior.",
        stat: "Basic Observability",
      },
      {
        title: "AWS Deployment Lab",
        tag: "EC2 · Nginx",
        desc: "Deployed a web application on AWS EC2 and configured a reverse proxy using Nginx, learning networking and server setup.",
        stat: "Cloud Deployment",
      },
    ],

    skills: [
      { group: "Cloud", items: ["AWS (EC2, S3, IAM)"] },
      { group: "Containers", items: ["Docker (Basic)", "Kubernetes"] },
      { group: "CI/CD", items: ["GitHub Actions"] },
      { group: "Monitoring", items: ["Prometheus", "Grafana"] },
      { group: "Languages", items: ["Python", "Bash"] },
    ],

    experience: [
      { year: "2024 — Present", title: "DevOps Learner", org: "Self Projects" },
      { year: "2021 — 2025", title: "Computer Science Student", org: "Uttaranchal University" },
    ],
  },

  security: {
    name: "Sujal Maity",

    role: "Security Enthusiast",

    tagline: "Learning to defend systems by understanding how they break",

    description:
      "Exploring system security through hands-on labs including network scanning, traffic analysis, and firewall configuration. Focused on building a strong foundation in defensive security and monitoring.",

    nav: ["Console", "Profile", "Operations", "Arsenal", "Timeline", "Contact"],

    cta: "Explore Security Labs",

    metrics: [
      { label: "Labs Completed", value: "20+" },
      { label: "Tools Used", value: "10+" },
      { label: "Simulations", value: "30+" },
      { label: "Learning Hours", value: "150+" },
    ],

    sectionTitles: {
      about: "[ Operator Profile ]",
      projects: "Operations & Labs",
      skills: "Tool Arsenal",
      experience: "Learning Timeline",
      contact: "Establish Secure Channel",
    },

    projects: [
      {
        title: "pfSense Firewall Lab",
        tag: "Firewall · NAT · Rules",
        desc: "Configured a virtual firewall using pfSense to control traffic between networks. Implemented NAT, port forwarding, and filtering rules.",
        stat: "Network Control",
      },
      {
        title: "Network Scanning Lab",
        tag: "Nmap · Wireshark",
        desc: "Performed network scans to identify open ports and analyzed packet data to understand traffic behavior.",
        stat: "Traffic Analysis",
      },
      {
        title: "Web App Testing Lab",
        tag: "Burp Suite",
        desc: "Explored basic web vulnerabilities in a controlled lab environment using request interception techniques.",
        stat: "Basic Testing",
      },
    ],

    skills: [
      { group: "Offensive", items: ["Nmap", "Burp Suite"] },
      { group: "Defensive", items: ["pfSense", "Wireshark"] },
      { group: "Cloud Sec", items: ["AWS IAM (Basic)"] },
      { group: "Languages", items: ["Python", "Bash"] },
    ],

    experience: [
      { year: "2024 — Present", title: "Security Learner", org: "Hands-on Labs" },
      { year: "2021 — 2025", title: "Computer Science Student", org: "Uttaranchal University" },
    ],
  },
} as const;

export type ModeContent = (typeof content)["devops"];