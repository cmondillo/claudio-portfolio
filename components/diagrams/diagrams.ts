import type { DiagramRow } from "./ArchDiagram";

export const diagrams: Record<string, { title: string; rows: DiagramRow[] }> = {
  "epcis-platform": {
    title: "EPCIS Microservices Architecture",
    rows: [
      {
        nodes: [
          { id: "ext", label: "External Systems", sublabel: "ERP / WMS / TMS", color: "zinc" },
        ],
      },
      {
        nodes: [
          { id: "capture", label: "Capture Service", sublabel: "HTTP REST", color: "blue" },
          { id: "query-http", label: "Query Service", sublabel: "HTTP + SOAP", color: "blue" },
          { id: "callback", label: "Callback Service", sublabel: "Push Notifications", color: "indigo" },
        ],
      },
      {
        nodes: [
          { id: "db", label: "SQL Server", sublabel: "EF Core Multi-Context", color: "zinc" },
        ],
      },
      {
        nodes: [
          { id: "cockpit", label: "EPCIS Cockpit", sublabel: "Multi-tenant Dashboard", color: "green" },
          { id: "sysinfo", label: "System Monitor", sublabel: "Windows Event Logs", color: "violet" },
        ],
      },
    ],
  },

  "retail-integration-hub": {
    title: "Enterprise Integration Hub Architecture",
    rows: [
      {
        nodes: [
          { id: "azure-la", label: "Azure Logic Apps", sublabel: "Cloud Ingress", color: "blue" },
          { id: "sftp", label: "SFTP / FTP", sublabel: "Partner Connectivity", color: "zinc" },
        ],
      },
      {
        nodes: [
          { id: "servicebus", label: "Azure Service Bus", sublabel: "Message Broker", color: "indigo" },
        ],
      },
      {
        nodes: [
          { id: "biztalk", label: "BizTalk Server", sublabel: "Routing + Transform", color: "blue" },
        ],
      },
      {
        nodes: [
          { id: "sql-routing", label: "SQL Routing Tables", sublabel: "DB-driven rules", color: "zinc" },
        ],
      },
      {
        nodes: [
          { id: "sap", label: "SAP ERP", sublabel: "Materials / Orders", color: "amber" },
          { id: "erp1", label: "ERP System A", sublabel: "CIQ", color: "violet" },
          { id: "erp2", label: "ERP System B", sublabel: "DFO", color: "violet" },
        ],
      },
    ],
  },

  "azure-hybrid-integration": {
    title: "Azure Hybrid Integration Architecture",
    rows: [
      {
        nodes: [
          { id: "onprem", label: "On-Premises", sublabel: "Legacy Systems", color: "zinc" },
          { id: "cloud", label: "Cloud Services", sublabel: "SaaS / APIs", color: "zinc" },
        ],
      },
      {
        nodes: [
          { id: "apim", label: "API Management", sublabel: "Gateway / Auth", color: "blue" },
        ],
      },
      {
        nodes: [
          { id: "sb", label: "Azure Service Bus", sublabel: "Reliable Messaging", color: "indigo" },
        ],
      },
      {
        nodes: [
          { id: "la", label: "Logic Apps", sublabel: "Orchestration", color: "blue" },
          { id: "fn", label: "Azure Functions", sublabel: "Transformations", color: "violet" },
        ],
      },
      {
        nodes: [
          { id: "ai", label: "App Insights", sublabel: "Monitoring", color: "green" },
        ],
      },
    ],
  },

  "erp-cicd-pipeline": {
    title: "ERP CI/CD Pipeline Architecture",
    rows: [
      {
        nodes: [
          { id: "dev", label: "Developer", sublabel: "Code Push", color: "zinc" },
        ],
      },
      {
        nodes: [
          { id: "repo", label: "Azure Repos", sublabel: "Source Control", color: "blue" },
        ],
      },
      {
        nodes: [
          { id: "build", label: "Build Pipeline", sublabel: "Compile + Test", color: "indigo" },
          { id: "kv", label: "Key Vault", sublabel: "Secrets", color: "amber" },
        ],
      },
      {
        nodes: [
          { id: "release", label: "Release Pipeline", sublabel: "Variable Groups", color: "violet" },
        ],
      },
      {
        nodes: [
          { id: "dg", label: "Deployment Groups", sublabel: "Target Agents", color: "blue" },
        ],
      },
      {
        nodes: [
          { id: "nav", label: "Dynamics NAV", sublabel: "ERP Production", color: "green" },
        ],
      },
    ],
  },

  "ai-document-agent": {
    title: "AI Document Processing Pipeline",
    rows: [
      {
        nodes: [
          { id: "input", label: "Document Input", sublabel: "PDF / DOCX / XML", color: "zinc" },
        ],
      },
      {
        nodes: [
          { id: "class", label: "Classification", sublabel: "Document Type", color: "blue" },
        ],
      },
      {
        nodes: [
          { id: "llm", label: "LLM Engine", sublabel: "Structured Extraction", color: "indigo" },
        ],
      },
      {
        nodes: [
          { id: "val", label: "Validation Layer", sublabel: "Schema + Rules", color: "violet" },
          { id: "audit", label: "Audit Log", sublabel: "Full Traceability", color: "amber" },
        ],
      },
      {
        nodes: [
          { id: "output", label: "Structured Output", sublabel: "JSON / API / DB", color: "green" },
        ],
      },
    ],
  },

  "smart-contract-platform": {
    title: "Smart Contract Development & Deployment",
    rows: [
      {
        nodes: [
          { id: "solidity", label: "Solidity", sublabel: "OpenZeppelin base", color: "blue" },
        ],
      },
      {
        nodes: [
          { id: "audit", label: "Security Audit", sublabel: "Reentrancy / Access", color: "amber" },
          { id: "tests", label: "Foundry Tests", sublabel: "100% coverage", color: "violet" },
        ],
      },
      {
        nodes: [
          { id: "deploy", label: "forge deploy", sublabel: "Mainnet / L2", color: "indigo" },
        ],
      },
      {
        nodes: [
          { id: "verify", label: "Contract Verify", sublabel: "Etherscan / Abscan", color: "blue" },
        ],
      },
      {
        nodes: [
          { id: "eth", label: "Ethereum", sublabel: "Mainnet", color: "zinc" },
          { id: "base", label: "Base", sublabel: "L2", color: "zinc" },
          { id: "abstract", label: "Abstract", sublabel: "ZK Stack", color: "zinc" },
        ],
      },
    ],
  },
};
