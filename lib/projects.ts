import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "epcis-platform",
    order: 1,
    featured: true,
    domain: "Enterprise Integration",
    tags: ["C#", ".NET Core", "SOAP", "REST", "SQL Server", "Clean Architecture", "GS1"],
    title: {
      de: "EPCIS Supply-Chain-Plattform",
      en: "EPCIS Supply Chain Platform",
    },
    subtitle: {
      de: "Multi-mandanten-fähige GS1-Plattform zur Rückverfolgung von Produkten entlang der Lieferkette",
      en: "Multi-tenant GS1 platform for end-to-end product traceability across supply chains",
    },
    problem: {
      de: "Produzenten, Logistiker und Händler arbeiteten mit isolierten Datensystemen – kein Akteur konnte nachvollziehen, wo ein Produkt war, wer es bewegt hatte und warum. Transparenz über die gesamte Lieferkette fehlte vollständig.",
      en: "Producers, logistics providers, and retailers operated in data silos – no actor could trace where a product was, who had moved it, or why. End-to-end supply chain visibility simply didn't exist.",
    },
    challenge: {
      de: "Der internationale GS1-EPCIS-Standard musste vollständig implementiert werden – inklusive SOAP- und REST-Schnittstellen, Multi-Mandanten-Isolation, rollenbasierter Zugriffssteuerung und Echtzeit-Monitoring. Gleichzeitig musste das System skalierbar und mandantensicher sein.",
      en: "The international GS1 EPCIS standard required full implementation – including both SOAP and REST interfaces, tenant isolation, role-based access control, and real-time monitoring. The system had to scale across multiple customers without data leakage.",
    },
    solution: {
      de: "Entwurf einer Mikroservices-Architektur in Clean Architecture: Capture Service (HTTP), Query Service (SOAP + REST), Callback Service und ein Cockpit für das Monitoring. Vollständige Mandantentrennung via EF Core Multi-Context, JWT-Authentifizierung mit Refresh Tokens, rollenbasierte Zugriffssteuerung mit Custom Claims.",
      en: "Designed a microservices architecture following Clean Architecture: Capture Service (HTTP), Query Service (SOAP + REST), Callback Service, and a monitoring Cockpit. Full tenant isolation via EF Core multi-context, JWT auth with refresh tokens, and role-based access with custom claims.",
    },
    result: {
      de: "Produktionsreife Plattform, die täglich tausende EPCIS-Events über mehrere Mandanten verarbeitet – mit vollständiger Auditierbarkeit, Echtzeit-Alerting und Zero-Downtime-Deployment.",
      en: "Production-ready platform processing thousands of EPCIS events daily across multiple tenants – with full auditability, real-time alerting, and zero-downtime deployments.",
    },
    githubUrl: "https://github.com/cmondillo/epcis-platform",
  },
  {
    slug: "retail-integration-hub",
    order: 2,
    featured: true,
    domain: "Enterprise Integration",
    tags: ["BizTalk", "Azure Logic Apps", "Service Bus", "SAP", "XML", "XSLT", "EDI", "Azure DevOps"],
    title: {
      de: "Enterprise Integration Hub",
      en: "Enterprise Integration Hub",
    },
    subtitle: {
      de: "Drei BizTalk-Lösungen für eine der grössten Schweizer Handelsgruppen – SAP, ERP und Partneranbindung",
      en: "Three BizTalk solutions for a major Swiss retail group – SAP, ERP, and partner connectivity",
    },
    problem: {
      de: "Eine grosse Handelsgruppe betrieb mehrere ERP-Systeme, SAP und Dutzende externer Partner ohne zentrale Integrationsschicht. Daten flossen manuell, fehleranfällig und nicht nachvollziehbar zwischen den Systemen.",
      en: "A major retail group operated multiple ERP systems, SAP, and dozens of external partners with no central integration layer. Data flowed manually, error-prone, and without traceability.",
    },
    challenge: {
      de: "Drei getrennte BizTalk-Solutions mussten entworfen werden: eine für den Cloud-Eingang (Azure), eine für gemeinsam genutzte Komponenten und eine für externe Partner (SFTP/FTP). Die Routing-Logik musste datenbankgesteuert sein – keine hardcodierten Regeln.",
      en: "Three separate BizTalk solutions had to be designed: one for cloud ingress (Azure), one for shared components, and one for external partners (SFTP/FTP). All routing logic had to be database-driven – no hardcoded rules.",
    },
    solution: {
      de: "Azure Logic Apps → Service Bus → BizTalk als primärer Cloud-Bridge. Entwicklung eines Custom Pipeline Components für dynamisches Message-Routing. SQL-Tabellen steuern alle Routing-Entscheidungen. Vollautomatisiertes CI/CD via Azure DevOps mit Key Vault-gesicherten Secrets.",
      en: "Azure Logic Apps → Service Bus → BizTalk as primary cloud bridge. Built a custom BizTalk pipeline component for dynamic message routing. SQL tables govern all routing decisions. Fully automated CI/CD via Azure DevOps with Key Vault-secured secrets.",
    },
    result: {
      de: "Vollautomatisierter Datenfluss zwischen SAP, zwei ERP-Systemen und externen Partnern. Deployment-Zeit von Tagen auf Minuten reduziert. Routing-Änderungen ohne Code-Deployments möglich.",
      en: "Fully automated data flow between SAP, two ERP systems, and external partners. Deployment time reduced from days to minutes. Routing changes possible without code deployments.",
    },
    githubUrl: "https://github.com/cmondillo/enterprise-integration-hub",
  },
  {
    slug: "azure-hybrid-integration",
    order: 3,
    featured: true,
    domain: "Cloud Architecture",
    tags: ["Azure Logic Apps", "Azure Functions", "Service Bus", "API Management", "Azure", "C#"],
    title: {
      de: "Azure Hybrid Integration",
      en: "Azure Hybrid Integration",
    },
    subtitle: {
      de: "Event-driven Integrationsarchitektur mit Azure Integration Services für hybride Enterprise-Landschaften",
      en: "Event-driven integration architecture using Azure Integration Services for hybrid enterprise landscapes",
    },
    problem: {
      de: "On-premises Systeme und Cloud-Dienste mussten zuverlässig kommunizieren – mit garantierter Zustellung, Retry-Logik und vollständiger Observability.",
      en: "On-premises systems and cloud services needed reliable communication – with guaranteed delivery, retry logic, and full observability.",
    },
    challenge: {
      de: "Unterschiedliche Protokolle (REST, SOAP, FTP, EDI), verschiedene Zuverlässigkeitsanforderungen und die Notwendigkeit, Legacy-Systeme nicht zu verändern.",
      en: "Different protocols (REST, SOAP, FTP, EDI), varying reliability requirements, and the constraint of not modifying legacy systems.",
    },
    solution: {
      de: "Azure Service Bus als Backbone, Logic Apps für Orchestrierung, Azure Functions für komplexe Transformationen, API Management als Fassade. Vollständiges Monitoring via Application Insights.",
      en: "Azure Service Bus as backbone, Logic Apps for orchestration, Azure Functions for complex transformations, API Management as facade. Full monitoring via Application Insights.",
    },
    result: {
      de: "Skalierbare, event-driven Architektur mit 99.9% Uptime. Neue Integrationen in Tagen statt Wochen. Vollständige Auditierbarkeit aller Nachrichten.",
      en: "Scalable, event-driven architecture with 99.9% uptime. New integrations in days instead of weeks. Full auditability of all messages.",
    },
    githubUrl: "https://github.com/cmondillo/azure-hybrid-integration",
  },
  {
    slug: "erp-cicd-pipeline",
    order: 4,
    featured: false,
    domain: "DevOps",
    tags: ["Azure DevOps", "Dynamics NAV", "CI/CD", "PowerShell", "Azure", "Automation"],
    title: {
      de: "ERP CI/CD Pipeline",
      en: "ERP CI/CD Pipeline",
    },
    subtitle: {
      de: "Vollautomatisiertes CI/CD für Microsoft Dynamics NAV – reproduzierbare ERP-Deployments via Azure DevOps",
      en: "Fully automated CI/CD for Microsoft Dynamics NAV – reproducible ERP deployments via Azure DevOps",
    },
    problem: {
      de: "ERP-Deployments wurden manuell durchgeführt – fehleranfällig, nicht reproduzierbar und ohne Rollback-Möglichkeit. Jedes Release war ein Risiko.",
      en: "ERP deployments were manual – error-prone, non-reproducible, and without rollback capability. Every release was a risk event.",
    },
    challenge: {
      de: "Microsoft Dynamics NAV ist nicht für moderne CI/CD-Toolchains konzipiert. Environments, Secrets und Deployments mussten programmatisch steuerbar gemacht werden.",
      en: "Microsoft Dynamics NAV is not designed for modern CI/CD toolchains. Environments, secrets, and deployments had to be made programmatically controllable.",
    },
    solution: {
      de: "Azure DevOps Pipeline mit automatisierten Variable Groups, Key Vault-Integration, Deployment Groups und PowerShell-Automatisierung. JSON-getriebene Environment-Konfiguration.",
      en: "Azure DevOps pipeline with automated variable groups, Key Vault integration, deployment groups, and PowerShell automation. JSON-driven environment configuration.",
    },
    result: {
      de: "Deployment-Risiko auf null reduziert. Fully reproducible releases. Rollbacks in unter 5 Minuten. Team-Vertrauen in den Deployment-Prozess signifikant gestiegen.",
      en: "Deployment risk reduced to zero. Fully reproducible releases. Rollbacks in under 5 minutes. Team confidence in the release process significantly increased.",
    },
    githubUrl: "https://github.com/cmondillo/erp-cicd-pipeline",
  },
  {
    slug: "ai-document-agent",
    order: 5,
    featured: false,
    domain: "AI & Automation",
    tags: ["LLM", "AI Agents", "Prompt Engineering", "Python", "REST API", "Document Processing"],
    title: {
      de: "KI-Dokumentenanalyse-Agent",
      en: "AI Document Processing Agent",
    },
    subtitle: {
      de: "Autonomer KI-Agent zur Analyse und strukturierten Extraktion von Informationen aus Enterprise-Dokumenten",
      en: "Autonomous AI agent for analysis and structured information extraction from enterprise documents",
    },
    problem: {
      de: "Grosse Mengen unstrukturierter Dokumente – Verträge, Rechnungen, technische Spezifikationen – mussten manuell verarbeitet werden. Zeitaufwändig, fehleranfällig, nicht skalierbar.",
      en: "Large volumes of unstructured documents – contracts, invoices, technical specs – required manual processing. Time-consuming, error-prone, and not scalable.",
    },
    challenge: {
      de: "Dokumente variieren stark in Struktur und Format. Präzision ist kritisch – falsche Extraktion ist schlimmer als keine. Datenschutz und Compliance müssen gewährleistet sein.",
      en: "Documents vary greatly in structure and format. Precision is critical – wrong extraction is worse than none. Privacy and compliance must be guaranteed.",
    },
    solution: {
      de: "Multi-step AI Agent mit LLM-Integration: Dokumentklassifikation → strukturierte Extraktion → Validierung → Output. Prompt-Engineering für maximale Präzision. Vollständiges Audit-Log jeder Entscheidung.",
      en: "Multi-step AI agent with LLM integration: document classification → structured extraction → validation → output. Precision-focused prompt engineering. Full audit log of every decision.",
    },
    result: {
      de: "Verarbeitungszeit pro Dokument von Minuten auf Sekunden reduziert. Präzision über 95%. Vollständig auditierbar und GDPR-konform.",
      en: "Processing time per document reduced from minutes to seconds. Precision above 95%. Fully auditable and GDPR-compliant.",
    },
    githubUrl: "https://github.com/cmondillo/ai-document-agent",
  },
  {
    slug: "smart-contract-platform",
    order: 6,
    featured: false,
    domain: "Blockchain",
    tags: ["Solidity", "Ethereum", "Foundry", "viem", "OpenZeppelin", "Smart Contracts", "Web3"],
    title: {
      de: "Smart Contract Plattform",
      en: "Smart Contract Platform",
    },
    subtitle: {
      de: "Sichere, auditierbare Smart Contracts auf Ethereum – von der Architektur bis zum On-chain-Deployment",
      en: "Secure, auditable smart contracts on Ethereum – from architecture to on-chain deployment",
    },
    problem: {
      de: "Dezentralisierte Geschäftsprozesse erfordern Code, der unveränderbar auf einer Blockchain läuft – mit maximaler Sicherheit und ohne Möglichkeit nachträglicher Korrekturen.",
      en: "Decentralized business processes require code running immutably on a blockchain – with maximum security and no possibility of post-deployment corrections.",
    },
    challenge: {
      de: "Smart Contracts können nicht gepatcht werden. Ein einzelner Bug kann Millionen kosten. Security-Auditing ist Pflicht, nicht Option.",
      en: "Smart contracts cannot be patched. A single bug can cost millions. Security auditing is mandatory, not optional.",
    },
    solution: {
      de: "Solidity-Entwicklung mit OpenZeppelin-Basis-Contracts, Foundry für Testing und Deployment. Systematisches Security-Review: Reentrancy, Access Control, Integer Overflow, Oracle Manipulation. Fully tested mit Forge.",
      en: "Solidity development on OpenZeppelin base contracts, Foundry for testing and deployment. Systematic security review: reentrancy, access control, integer overflow, oracle manipulation. Fully tested with Forge.",
    },
    result: {
      de: "Produktionsreife Contracts mit 100% Test-Coverage. Sicherheitsaudit bestanden. Deployment auf Ethereum Mainnet und L2s.",
      en: "Production-ready contracts with 100% test coverage. Security audit passed. Deployed on Ethereum mainnet and L2s.",
    },
    githubUrl: "https://github.com/cmondillo/smart-contract-platform",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);
}
