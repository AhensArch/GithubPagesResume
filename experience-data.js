// Experience content consumed by script.js to build the timeline and its details dialog.
// Replace the sample company names, roles, dates, summaries, locations, and highlights before publishing.
window.portfolioExperience = [
  {
    company: 'Worldline',
    role: 'Site Reliability Engineer',
    Domain : 'Cards & Payments',
    dates: '02/2024 — 02/2026',
    location: 'Pune, India',
    summary: 'Site reliability engineering for mission-critical card and payments platforms, covering AKS operations, observability, incident response, and release validation.',
    highlights: [
      'Built LibreChat AI document-search workflows across bank manuals, reducing transaction incident triage from 2–3+ hours to 30 minutes.',
      'Monitored Bancontact, Visa, and Mastercard transaction pipelines with Prometheus and Grafana to detect latency and error spikes before SLA impact.',
      'Managed Azure Kubernetes Service (AKS) and Docker workloads, diagnosing runtime logs and resolving 80% of container failures at L1.',
      'Triaged PagerDuty alerts for HP NonStop Pathway failures and ISO 8583 ServiceNow tickets, reducing repeat-failure escalations by 30%.',
      'Validated Azure DevOps CI/CD deployments across Dev, Test, and Production environments.'
    ]
  },
  {
    company: 'Amdocs (AT&T)',
    role: 'Cloud Operations Engineer',
    Domain : 'Telecom',
    dates: '08/2020 — 11/2023',
    location: 'Pune, India',
    summary: 'Cloud engineering and reliability operations for telecom platforms, with a focus on Azure automation, infrastructure as code, uptime governance, and release coordination.',
    highlights: [
      'Sustained 99.95% service availability by monitoring Azure resources, managing SLAs/SLOs/SLIs, leading RCAs, and writing recovery runbooks.',
      'Provisioned repeatable Azure environments with Terraform and Azure Pipelines and maintained Packer-built RHEL 8.8 golden images across 20+ applications using Ansible.',
      'Identified idle VMs and right-sized compute instances through Astra, reducing cloud infrastructure spend by 18%.',
      'Executed zero-downtime OS upgrades and replaced manual host verification checklists with Shell scripts, cutting verification time from 30 minutes to 5 minutes.',
      'Managed production change requests and release-readiness sign-offs across development and operations teams.'
    ]
  },
  {
    company: 'IndiaTechSoft',
    role: 'Cloud Intern',
    Domain : 'EdTech',
    dates: '12/2019 — 05/2020',
    location: 'Pune, India',
    summary: 'Azure operations and support for edtech development environments, including monitoring, anomaly escalation, and team documentation.',
    highlights: [
      'Tracked disk utilization, system logs, and uptime across Azure development environments and escalated service anomalies proactively.',
      'Authored standardized local setup and Azure troubleshooting guides adopted by the team to accelerate new-hire ramp-up.'
    ]
  }
];
