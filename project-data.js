// Project content consumed by script.js on both the homepage and the full Projects page.
// Add or edit objects here; each object supplies a category, title, description, technology tags, and optional links.
// Replace any # link placeholders with working documentation or source URLs before publishing.
window.portfolioProjects = [
  {
    category: 'Cloud & DevOps',
    title: 'Recover an Azure Container App Outage',
    description: 'Diagnose and recover an Azure Container Apps ingress outage.',
    technologies: ['Azure CLI', 'Docker', 'Azure Portal'],
    documentationUrl: 'https://nextwork.ai/sparkling_orange_playful_grapefruit/docs/8fce6c1c-bf35-44dd-ae7e-27040acc3c20',
    sourceUrl: 'https://github.com/AhensArch/Recover-an-Azure-Container-App-Outage'
  },
  {
    category: 'Azure & Cloud',
    title: 'Azure Agent creation - self-hosted',
    description: 'Terraform project to provision an Ubuntu VM on Azure and configure it as a self-hosted Azure DevOps agent, with cloud-init, build tools, and boot diagnostics. Designed for sandbox environments.',
    technologies: ['Terraform', 'Azure CLI', 'Azure DevOps', 'Cloud-init','shell scripting','vulnerability scanning'],
    documentationUrl: 'https://github.com/AhensArch/azure-agent-creation---self-hosted/blob/main/README.md',
    sourceUrl: 'https://github.com/AhensArch/azure-agent-creation---self-hosted'
  },
  {
    category: 'Web Development, Azure app service and observability',
    title: 'Web app deployment with Azure App Service and Application Insights',
    description: 'A simple web application deployed to Azure App Service with Application Insights enabled for observability. This project demonstrates how to deploy a web app and monitor its performance and usage.',
    technologies: ['Azure App Service', 'Application Insights', 'JavaScript', 'HTML/CSS'],
    documentationUrl: 'https://github.com/AhensArch/portfolio-azure/blob/main/webapp-deploy-steps.md',
    sourceUrl: 'https://github.com/AhensArch/portfolio-azure'
  },
  {
    category: 'Identity Governance and Cost Management',
    title: 'Azure-Identity-Governance-and-Cost-Management-services',
    description: 'All four hands-on labs below use 100% Always-Free Azure Identity, Governance, and Cost Management services—meaning you can execute them on your Pay-As-You-Go (Azure Plan) subscription with $0 cost.',
    technologies: ['Microsoft Entra ID', 'Azure RBAC', 'Azure Cost Management', 'Azure Policy', 'Managed Identities'],
    documentationUrl: 'https://github.com/AhensArch/Azure-Identity-Governance-and-Cost-Management-services/blob/main/README.md',
    sourceUrl: 'https://github.com/AhensArch/Azure-Identity-Governance-and-Cost-Management-services'
  }
];
