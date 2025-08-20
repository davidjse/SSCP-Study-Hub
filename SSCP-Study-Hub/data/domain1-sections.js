// Domain 1 - Consolidated Sections Data
if (!window.SSCP_SECTIONS) window.SSCP_SECTIONS = {};
window.SSCP_SECTIONS['domain1'] = {
  "1.1": {
    "id": "1.1",
    "title": "Comply with Codes of Ethics",
    "description": "Professional ethics & responsibilities; ISC² Code of Ethics; organizational frameworks",
    "topics": [
      "ISC² Code of Ethics (4 Canons)",
      "Organizational Code of Ethics",
      "Due Care vs Due Diligence",
      "Professional Ethics & Responsibilities"
    ],
    "images": [
      "assets/images/domain1/ethics_framework.png",
      "assets/images/domain1/canons_diagram.png"
    ],
    "concepts": [
      {
        "title": "Concept data",
        "definition": "Will be parsed in detail"
      }
    ]
  },
  "1.2": {
    "id": "1.2",
    "title": "Understand Security Concepts",
    "description": "CIA triad, accountability, non‑repudiation, least privilege, separation of duties",
    "topics": [
      "CIA Triad (Confidentiality, Integrity, Availability)",
      "Accountability & Non‑repudiation",
      "Least Privilege & Separation of Duties",
      "Privacy & Safety Concepts",
      "Defense in Depth"
    ],
    "images": [
      "assets/images/domain1/cia_triad.png",
      "assets/images/domain1/least_privilege.png"
    ],
    "concepts": [
      {
        "title": "Concept data",
        "definition": "Will be parsed in detail"
      }
    ]
  },
  "1.3": {
    "id": "1.3",
    "title": "Document and Operate Security Controls",
    "description": "Implementation and management of security controls — high‑level processes and evidence",
    "topics": [
      "Administrative Controls",
      "Technical Controls",
      "Physical Controls",
      "Control Documentation",
      "Control Assessment"
    ],
    "images": [
      "assets/images/domain1/control_types.png",
      "assets/images/domain1/defense_in_depth.png"
    ],
    "concepts": [
      {
        "title": "Concept data",
        "definition": "Will be parsed in detail"
      }
    ]
  },
  "1.4": {
    "id": "1.4",
    "title": "Identify and Analyze Malicious Code and Activity",
    "description": "Threat detection and malware analysis fundamentals",
    "topics": [
      "Malware Types",
      "Attack Vectors",
      "Analysis Techniques",
      "Mitigation Strategies",
      "Indicators of Compromise"
    ],
    "images": [
      "assets/images/domain1/malware_types.png",
      "assets/images/domain1/analysis_workflow.png"
    ],
    "concepts": [
      {
        "title": "Concept data",
        "definition": "Will be parsed in detail"
      }
    ]
  },
  "1.5": {
    "id": "1.5",
    "title": "Implement and Assess Compliance",
    "description": "Governance, risk & compliance activities and verification",
    "topics": [
      "Compliance Frameworks",
      "Assessment Methods",
      "Reporting Requirements",
      "Continuous Monitoring",
      "Risk Management"
    ],
    "images": [
      "assets/images/domain1/compliance_cycle.png"
    ],
    "concepts": [
      {
        "title": "Concept data",
        "definition": "Will be parsed in detail"
      }
    ]
  },
  "1.6": {
    "id": "1.6",
    "title": "Operate and Maintain Monitoring Systems",
    "description": "Operating SIEM/log pipelines and maintaining signal quality",
    "topics": [
      "SIEM Systems",
      "Log Management",
      "Alerting & Response",
      "System Maintenance",
      "Threat Detection"
    ],
    "images": [
      "assets/images/domain1/siem_architecture.png"
    ],
    "concepts": [
      {
        "title": "Concept data",
        "definition": "Will be parsed in detail"
      }
    ]
  },
  "1.7": {
    "id": "1.7",
    "title": "Operate and Maintain Preventive Measures",
    "description": "Hardening, patching, and configuration at scale",
    "topics": [
      "Preventive Controls",
      "System Hardening",
      "Patch Management",
      "Configuration Management",
      "Baseline Security"
    ],
    "images": [
      "assets/images/domain1/hardening_process.png"
    ],
    "concepts": [
      {
        "title": "Concept data",
        "definition": "Will be parsed in detail"
      }
    ]
  },
  "1.8": {
    "id": "1.8",
    "title": "Participate in Business Continuity Planning",
    "description": "BCP/DR principles to keep critical services available",
    "topics": [
      "BCP Development",
      "Risk Assessment",
      "Recovery Planning",
      "Testing & Maintenance",
      "Business Impact Analysis"
    ],
    "images": [
      "assets/images/domain1/bcp_cycle.png"
    ],
    "concepts": [
      {
        "title": "Concept data",
        "definition": "Will be parsed in detail"
      }
    ]
  }
};
console.log('✅ Loaded', Object.keys(window.SSCP_SECTIONS['domain1']).length, 'sections for domain 1');
