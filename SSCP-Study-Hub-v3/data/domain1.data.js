// Domain 1 data (UI v14 style) — DO NOT change layout, only this data file for new content.
window.sscpData = {
  "domain1": {
    "id": "domain1",
    "title": "Domain 1: Security Concepts & Practices",
    "subtitle": "Foundation of Information Security",
    "color": "#4f46e5",
    "sections": [
      {
        "id": "1.1",
        "title": "Comply with Codes of Ethics",
        "description": "Professional ethics & responsibilities; ISC² Code of Ethics; organizational frameworks",
        "topics": [
          "ISC² Code of Ethics (4 Canons)",
          "Organizational Code of Ethics",
          "Due Care vs Due Diligence",
          "Professional Ethics & Responsibilities"
        ],
        "concepts": [
          {
            "title": "ISC² Code of Ethics – Preamble",
            "definition": "Emphasizes safety and welfare of society, the common good, and duties to principals and each other.",
            "details": [
              "Protect systems people depend on for safety and welfare",
              "Serve the common good and maintain public trust",
              "Act in duty to principals and to fellow professionals",
              "Adhere and be seen to adhere to highest standards"
            ],
            "example": "Prioritize public safety when a security failure could cause harm.",
            "memory_tip": "5 S’s: Safety • Society • Service • Standards • Set example"
          },
          {
            "title": "ISC² – 4 Canons",
            "definition": "Four principles guiding ethical behavior for cybersecurity professionals.",
            "details": [
              "1) Protect society, the common good, public trust, and the infrastructure",
              "2) Act honorably, honestly, justly, responsibly, and legally",
              "3) Provide diligent and competent service to principals",
              "4) Advance and protect the profession"
            ],
            "memory_tip": "Remember “SHAH”: Society • Honorably • All principals • Help profession"
          }
        ],
        "quiz": [],
        "flashcards": []
      },
      {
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
        "concepts": [
          {
            "title": "CIA – Confidentiality",
            "definition": "Authorized access while preventing improper disclosure; linked to least privilege.",
            "details": [
              "Protect PII/PHI and other sensitive data",
              "Permit access only on a need‑to‑know basis",
              "Techniques: access controls, encryption"
            ]
          },
          {
            "title": "CIA – Integrity",
            "definition": "Accuracy and completeness of information across systems and over time.",
            "details": [
              "Prevent unauthorized alteration",
              "Controls: hashing, digital signatures, change control",
              "Internal consistency across systems"
            ]
          },
          {
            "title": "CIA – Availability",
            "definition": "Ensure systems/data are accessible to authorized users when needed.",
            "details": [
              "Does not require 100% uptime—meets business SLAs",
              "Controls: redundancy, backups, BCP/DR, scaling"
            ]
          }
        ],
        "quiz": [],
        "flashcards": []
      },
      {
        "id": "1.3",
        "title": "Document and Operate Security Controls",
        "description": "Implementation and management of security controls – high‑level processes and evidence",
        "topics": [
          "Administrative Controls",
          "Technical Controls",
          "Physical Controls",
          "Control Documentation"
        ],
        "concepts": [
          {
            "title": "Categories of Controls",
            "definition": "Three broad classes used together for layered defense.",
            "details": [
              "Administrative: Policies, standards, training, background checks",
              "Technical: Firewalls, IAM, EDR, hardening, encryption",
              "Physical: Guards, locks, CCTV, environmental controls"
            ],
            "example": "A new SOC playbook (administrative) requires MFA (technical) and badge access (physical) to server rooms.",
            "memory_tip": "ATP: Admin • Technical • Physical"
          },
          {
            "title": "Control Lifecycle",
            "definition": "Select → Implement → Assess → Monitor → Improve.",
            "details": [
              "Select controls based on risk and requirements (laws, frameworks)",
              "Implement with change control and baselines",
              "Assess via testing/audit; record POA&M for gaps",
              "Monitor metrics; perform continuous improvement"
            ],
            "example": "Quarterly access reviews detect excessive privileges and trigger remediation.",
            "memory_tip": "SIMAI: Select • Implement • Measure/Assess • Improve"
          },
          {
            "title": "Evidence & Documentation",
            "definition": "Proof that controls exist and are effective.",
            "details": [
              "SOPs & runbooks, configuration standards, diagrams",
              "Tickets, change logs, approval records",
              "Screenshots, logs, exports showing results",
              "Retention schedules and version control"
            ],
            "example": "For SOX, change tickets + deployment logs evidence segregation of duties.",
            "memory_tip": "If it isn’t documented, it didn’t happen."
          }
        ],
        "quiz": [],
        "flashcards": []
      },
      {
        "id": "1.4",
        "title": "Identify and Analyze Malicious Code and Activity",
        "description": "Threat detection and malware analysis fundamentals",
        "topics": [
          "Malware Types",
          "Attack Vectors",
          "Analysis Techniques",
          "Mitigation Strategies"
        ],
        "concepts": [
          {
            "title": "Malware Landscape",
            "definition": "Common categories and what they do.",
            "details": [
              "Virus/Worm/Trojan • Ransomware • Spyware/Adware",
              "Fileless attacks and living‑off‑the‑land (LOTL)",
              "Botnets and command‑and‑control (C2)"
            ],
            "example": "Phishing drops a loader that fetches ransomware from a C2.",
            "memory_tip": "V/W/T + R + LOTL + C2"
          },
          {
            "title": "Indicators of Compromise (IoC)",
            "definition": "Evidence that may indicate intrusion.",
            "details": [
              "File hashes, suspicious processes/services",
              "Unusual outbound connections, DNS beacons",
              "Persistence: scheduled tasks, Run keys, startup folders",
              "Lateral movement: SMB/WMI/PSExec artifacts"
            ],
            "example": "Blue team finds periodic DNS queries to random subdomains (beaconing).",
            "memory_tip": "Think F‑N‑P‑L: Files • Network • Persistence • Lateral"
          },
          {
            "title": "Analysis Techniques",
            "definition": "Ways to study and confirm malicious activity.",
            "details": [
              "Static analysis (hash/signature, strings, metadata)",
              "Dynamic/sandbox analysis (behavior, mutexes, network)",
              "Memory forensics and timeline analysis",
              "YARA/Sigma rules for detection"
            ],
            "example": "Run sample in a sandbox: creates mutex, modifies registry, calls external IPs.",
            "memory_tip": "Start static → confirm dynamic → document IoC"
          }
        ],
        "quiz": [],
        "flashcards": []
      },
      {
        "id": "1.5",
        "title": "Implement and Assess Compliance",
        "description": "Governance, risk & compliance activities and verification",
        "topics": [
          "Compliance Frameworks",
          "Assessment Methods",
          "Reporting Requirements",
          "Continuous Monitoring"
        ],
        "concepts": [
          {
            "title": "Frameworks & Requirements",
            "definition": "Know what to comply with and why.",
            "details": [
              "ISO/IEC 27001/27002, NIST 800‑53/CSF, SOC 2",
              "Industry mandates: PCI DSS, HIPAA, GDPR, SOX",
              "Contractual controls and customer security addenda"
            ],
            "example": "A SaaS handling card data maps controls to PCI DSS and SOC 2.",
            "memory_tip": "Map → Implement → Prove"
          },
          {
            "title": "Assessments & Audits",
            "definition": "Ways to verify controls exist and work.",
            "details": [
              "Internal audit, external audit, gap assessments",
              "Interviews, walkthroughs, sampling, re‑performance",
              "Evidence collection and chain of custody"
            ],
            "example": "Auditor samples 25 users to verify MFA enrollment in the IdP.",
            "memory_tip": "Trust comes from evidence."
          },
          {
            "title": "Reporting & Continuous Monitoring",
            "definition": "Keep posture visible and improving.",
            "details": [
              "Risk register, exceptions, waivers with expiration",
              "POA&M tracking for remediation",
              "Dashboards/KPIs for control effectiveness"
            ],
            "example": "Weekly dashboard shows % endpoints encrypted; red if < 98%.",
            "memory_tip": "You can’t improve what you don’t measure."
          }
        ],
        "quiz": [],
        "flashcards": []
      },
      {
        "id": "1.6",
        "title": "Operate and Maintain Monitoring Systems",
        "description": "Operating SIEM/log pipelines and maintaining signal quality",
        "topics": [
          "SIEM Systems",
          "Log Management",
          "Alerting & Response",
          "System Maintenance"
        ],
        "concepts": [
          {
            "title": "SIEM & Telemetry",
            "definition": "Collect, normalize, correlate, and retain.",
            "details": [
              "Data sources: endpoints, network, identity, cloud",
              "Parsing/normalization and time sync (NTP)",
              "Correlation rules & detection engineering",
              "Retention and legal holds"
            ],
            "example": "Adding Okta logs enables detections for MFA bypass attempts.",
            "memory_tip": "Right data + right schema = right detections"
          },
          {
            "title": "Alerting & Triage",
            "definition": "Reduce noise, speed response.",
            "details": [
              "Severity rules, deduplication, suppression windows",
              "Playbooks: enrich (WHOIS, VirusTotal), escalate or close",
              "MTTA/MTTR tracking and feedback loop"
            ],
            "example": "Enrichment adds geoIP and asset owner to speed triage.",
            "memory_tip": "Detect → Enrich → Decide"
          },
          {
            "title": "Maintenance & Tuning",
            "definition": "Keep the system healthy.",
            "details": [
              "Parser updates and rule tuning",
              "Scaling storage/ingest; backlog monitoring",
              "Access reviews for SOC tools"
            ],
            "example": "Post‑incident, tune rules to cut false positives by 40%.",
            "memory_tip": "Tune little, tune often."
          }
        ],
        "quiz": [],
        "flashcards": []
      },
      {
        "id": "1.7",
        "title": "Operate and Maintain Preventive Measures",
        "description": "Hardening, patching, and configuration at scale",
        "topics": [
          "Preventive Controls",
          "System Hardening",
          "Patch Management",
          "Configuration Management"
        ],
        "concepts": [
          {
            "title": "Hardening & Baselines",
            "definition": "Reduce attack surface from day one.",
            "details": [
              "Secure baselines (CIS/Benchmarks) with exceptions",
              "Disable unused services & default accounts",
              "Least privilege and application control"
            ],
            "example": "Golden image ships with PowerShell Constrained Language Mode.",
            "memory_tip": "Baseline before build."
          },
          {
            "title": "Patch & Vulnerability",
            "definition": "Find and fix weaknesses quickly.",
            "details": [
              "Automated discovery and risk‑based prioritization",
              "Pilot groups, maintenance windows, rollback plans",
              "Measure patch SLA compliance"
            ],
            "example": "Emergency patch for critical OpenSSL CVE within 48 hours.",
            "memory_tip": "Prioritize by exploitability, not just CVSS."
          },
          {
            "title": "Configuration Management",
            "definition": "Know and control what runs where.",
            "details": [
              "IaC and version control for repeatability",
              "Change control and approvals (SoD)",
              "Drift detection and auto‑remediation"
            ],
            "example": "Terraform PR requires peer review before applying to prod.",
            "memory_tip": "If it drifts, you fix it or it fixes itself."
          }
        ],
        "quiz": [],
        "flashcards": []
      },
      {
        "id": "1.8",
        "title": "Participate in Business Continuity Planning",
        "description": "BCP/DR principles to keep critical services available",
        "topics": [
          "BCP Development",
          "Risk Assessment",
          "Recovery Planning",
          "Testing & Maintenance"
        ],
        "concepts": [
          {
            "title": "BIA & Priorities",
            "definition": "Understand what matters most.",
            "details": [
              "Identify critical processes, RTO/RPO targets",
              "Upstream/downstream dependencies",
              "Minimal acceptable service levels"
            ],
            "example": "Payments platform sets RTO=2h, RPO=15min for settlement.",
            "memory_tip": "If everything is priority 1, nothing is."
          },
          {
            "title": "Recovery Strategies",
            "definition": "Design for disruption.",
            "details": [
              "Hot/warm/cold sites, multi‑region cloud",
              "Backups: 3‑2‑1 rule with immutability",
              "Failover runbooks and people rotations"
            ],
            "example": "Immutable backups stop ransomware from destroying recovery path.",
            "memory_tip": "Practice failover like you mean it."
          },
          {
            "title": "Exercises & Maintenance",
            "definition": "Keep plans real and current.",
            "details": [
              "Tabletop, technical, and full interruption tests",
              "After‑action reviews and plan updates",
              "Contact trees and vendor contracts refreshed"
            ],
            "example": "Quarterly tabletop reveals gaps in comms and ownership.",
            "memory_tip": "Plans expire unless exercised."
          }
        ],
        "quiz": [],
        "flashcards": []
      }
    ]
  }
};