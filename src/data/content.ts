export const content = {
  devops: {
    name: "Alex Mercer",
    role: "DevOps Engineer",
    tagline: "Automating reliability. Shipping with confidence.",
    description:
      "I design and operate cloud infrastructure that scales — from CI/CD pipelines to Kubernetes clusters. Calm systems, fast deploys, observable everything.",
    nav: ["System", "About", "Pipelines", "Stack", "Timeline", "Contact"],
    cta: "View Pipelines",
    metrics: [
      { label: "Uptime", value: "99.98%" },
      { label: "Deploys / wk", value: "142" },
      { label: "MTTR", value: "4m" },
      { label: "Clusters", value: "27" },
    ],
    sectionTitles: {
      about: "// About the Operator",
      projects: "Pipelines & Deployments",
      skills: "Tech Stack",
      experience: "Career Timeline",
      contact: "Open a Channel",
    },
    projects: [
      {
        title: "Multi-Region GitOps Platform",
        tag: "Kubernetes · ArgoCD · Terraform",
        desc: "Self-service deployment platform serving 80+ services across 3 AWS regions with full GitOps reconciliation.",
        stat: "↓ 62% deploy time",
      },
      {
        title: "Observability Pipeline",
        tag: "OpenTelemetry · Grafana · Loki",
        desc: "Unified metrics, logs and traces for 200+ microservices with sub-second alert routing.",
        stat: "1.2B events/day",
      },
      {
        title: "Zero-Downtime Migration",
        tag: "AWS · RDS · Blue/Green",
        desc: "Migrated legacy monolith to containerized services without a single production incident.",
        stat: "0 customer impact",
      },
    ],
    skills: [
      { group: "Cloud", items: ["AWS", "GCP", "Cloudflare"] },
      { group: "Containers", items: ["Kubernetes", "Docker", "Helm", "ArgoCD"] },
      { group: "IaC", items: ["Terraform", "Pulumi", "Ansible"] },
      { group: "Observability", items: ["Prometheus", "Grafana", "OpenTelemetry", "Loki"] },
      { group: "CI/CD", items: ["GitHub Actions", "GitLab CI", "Jenkins"] },
      { group: "Languages", items: ["Go", "Python", "Bash"] },
    ],
    experience: [
      { year: "2024 — Now", title: "Staff DevOps Engineer", org: "Northwind Cloud" },
      { year: "2021 — 2024", title: "Senior SRE", org: "Helios Systems" },
      { year: "2018 — 2021", title: "Platform Engineer", org: "Vector Labs" },
      { year: "2016 — 2018", title: "Backend Engineer", org: "Initech" },
    ],
  },
  security: {
    name: "Alex Mercer",
    role: "Security Engineer",
    tagline: "Defense in depth. Visibility at every layer.",
    description:
      "I hunt threats, harden systems, and run incident response for high-value targets. Detection engineering, red/blue, and zero-trust by default.",
    nav: ["Console", "Profile", "Operations", "Arsenal", "Incidents", "Contact"],
    cta: "Review Operations",
    metrics: [
      { label: "Threats Blocked", value: "12.4K" },
      { label: "MTTD", value: "38s" },
      { label: "Incidents Closed", value: "318" },
      { label: "CVEs Reported", value: "11" },
    ],
    sectionTitles: {
      about: "[ Operator Profile ]",
      projects: "Operations & Engagements",
      skills: "Tool Arsenal",
      experience: "Incident Timeline",
      contact: "Establish Secure Channel",
    },
    projects: [
      {
        title: "EDR Detection Engineering",
        tag: "Sigma · Sysmon · ATT&CK",
        desc: "Authored 140+ detection rules mapped to MITRE ATT&CK, reducing dwell time across the fleet.",
        stat: "↓ 71% dwell time",
      },
      {
        title: "Red Team Engagement Suite",
        tag: "C2 · Pentest · Adversary Emulation",
        desc: "Internal purple-team platform simulating real-world TTPs to validate detection coverage.",
        stat: "94% coverage",
      },
      {
        title: "Zero-Trust Network Rollout",
        tag: "WireGuard · IAM · mTLS",
        desc: "Replaced flat VPN with identity-aware access for 1,200 endpoints across 6 offices.",
        stat: "0 lateral incidents",
      },
    ],
    skills: [
      { group: "Offensive", items: ["Burp Suite", "Metasploit", "Nmap", "BloodHound"] },
      { group: "Defensive", items: ["Wazuh", "Suricata", "CrowdStrike", "Splunk"] },
      { group: "Cloud Sec", items: ["AWS GuardDuty", "Prowler", "ScoutSuite"] },
      { group: "Forensics", items: ["Volatility", "Autopsy", "YARA"] },
      { group: "Identity", items: ["Okta", "Keycloak", "OPA"] },
      { group: "Languages", items: ["Python", "Rust", "PowerShell"] },
    ],
    experience: [
      { year: "2024 — Now", title: "Principal Security Engineer", org: "Northwind Cloud" },
      { year: "2021 — 2024", title: "Detection Engineer", org: "Sentinel Group" },
      { year: "2018 — 2021", title: "Pentester", org: "Black Vector" },
      { year: "2016 — 2018", title: "SOC Analyst II", org: "Initech CSIRT" },
    ],
  },
} as const;

export type ModeContent = (typeof content)["devops"];
