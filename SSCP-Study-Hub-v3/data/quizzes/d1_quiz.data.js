window.d1Quiz = {
  "1.1": [
    {
      "question": "Which of the following is NOT an ISC² Code of Ethics canon?",
      "options": [
        "Protect society, the common good, public trust, and the infrastructure",
        "Act honorably, honestly, justly, responsibly, and legally",
        "Provide diligent and competent service to principals",
        "Advance corporate interests above those of the client"
      ],
      "correct": 3,
      "explanation": "The fourth canon is 'Advance and protect the profession', not corporate interests."
    },
    {
      "question": "Due care vs due diligence BEST maps to which pairing?",
      "options": [
        "Doing the right thing vs verifying it's done right",
        "Verification vs action",
        "Policy vs law",
        "Availability vs integrity"
      ],
      "correct": 0,
      "explanation": "Due care = action; due diligence = verification/oversight."
    }
  ],
  "1.2": [
    {
      "question": "PRIMARY goal of confidentiality is to…",
      "options": [
        "Ensure systems are usable",
        "Prevent unauthorized disclosure",
        "Guarantee data accuracy",
        "Meet legal requirements"
      ],
      "correct": 1,
      "explanation": "Confidentiality protects information from improper disclosure."
    },
    {
      "question": "Which control is MOST associated with integrity?",
      "options": [
        "Firewall",
        "Digital signatures",
        "VPN",
        "NAT"
      ],
      "correct": 1,
      "explanation": "Digital signatures verify integrity and authenticity."
    }
  ],
  "1.3": [
    {
      "question": "Which option lists the THREE main categories of security controls?",
      "options": [
        "Administrative, Technical, Physical",
        "Detective, Preventive, Corrective",
        "Manual, Automatic, Hybrid",
        "Managerial, Operational, Strategic"
      ],
      "correct": 0,
      "explanation": "Common taxonomy groups controls into administrative, technical, and physical."
    },
    {
      "question": "What is the BEST evidence that access reviews actually occurred?",
      "options": [
        "Policy document exists",
        "Meeting invite was sent",
        "Signed review report with sampled approvals",
        "Ticket created but left open"
      ],
      "correct": 2,
      "explanation": "Evidence should show who reviewed what, when, and the outcome."
    },
    {
      "question": "Which step comes FIRST in a control lifecycle?",
      "options": [
        "Monitor metrics",
        "Select based on risk and requirements",
        "Assess effectiveness",
        "Improve and tune"
      ],
      "correct": 1,
      "explanation": "Selection is based on risk, laws and business requirements before implementation."
    }
  ],
  "1.4": [
    {
      "question": "Which is a common sign of beaconing to C2?",
      "options": [
        "Large inbound file transfers",
        "Periodic DNS queries to random subdomains",
        "High CPU on a server",
        "Increased Wi‑Fi interference"
      ],
      "correct": 1,
      "explanation": "DNS beaconing often uses algorithmic/random subdomains."
    },
    {
      "question": "Fileless attacks typically rely on…",
      "options": [
        "Unsigned drivers only",
        "Boot sector modification",
        "Living‑off‑the‑land techniques like PowerShell",
        "UEFI implants"
      ],
      "correct": 2,
      "explanation": "LOTL leverages built‑in tools like PowerShell, WMI."
    },
    {
      "question": "Which analysis verifies runtime behavior?",
      "options": [
        "Static",
        "Dynamic (sandbox)",
        "Heuristic hashing",
        "Code signing"
      ],
      "correct": 1,
      "explanation": "Dynamic analysis runs the sample and observes behavior."
    }
  ],
  "1.5": [
    {
      "question": "Which is an INDUSTRY mandate rather than a general framework?",
      "options": [
        "NIST 800‑53",
        "ISO/IEC 27001",
        "PCI DSS",
        "SOC 2"
      ],
      "correct": 2,
      "explanation": "PCI DSS is specific to cardholder data environments."
    },
    {
      "question": "A POA&M is used to…",
      "options": [
        "Document policies",
        "Track remediation of gaps",
        "Version control configs",
        "Encrypt audit logs"
      ],
      "correct": 1,
      "explanation": "Plan of Actions and Milestones tracks remediation work."
    }
  ],
  "1.6": [
    {
      "question": "Which practice reduces alert fatigue MOST effectively?",
      "options": [
        "Lower all severities",
        "Disable noisy rules",
        "Deduplicate and enrich alerts",
        "Shorten retention"
      ],
      "correct": 2,
      "explanation": "Enrichment and deduplication help analysts decide quickly."
    },
    {
      "question": "Which prerequisite is CRITICAL for log correlation across systems?",
      "options": [
        "Larger disks",
        "NTP time sync",
        "High‑contrast theme",
        "IPv6"
      ],
      "correct": 1,
      "explanation": "Time synchronization allows accurate correlation."
    }
  ],
  "1.7": [
    {
      "question": "Which sequence fits a safe patch process?",
      "options": [
        "Deploy to prod directly",
        "Pilot → schedule → deploy → rollback plan",
        "Rollback plan → deploy → pilot",
        "Schedule → rollback → deploy → ignore results"
      ],
      "correct": 1,
      "explanation": "Pilot groups & rollback plans reduce risk."
    },
    {
      "question": "Which statement about secure baselines is TRUE?",
      "options": [
        "Baselines remove the need for monitoring",
        "Baselines are static once created",
        "Baselines should be version‑controlled and exceptioned",
        "Baselines replace incident response"
      ],
      "correct": 2,
      "explanation": "Track baselines in version control and record exceptions."
    }
  ],
  "1.8": [
    {
      "question": "RTO and RPO refer to…",
      "options": [
        "Availability zones",
        "Recovery time and data loss tolerance",
        "Backup file types",
        "SOC shift rotations"
      ],
      "correct": 1,
      "explanation": "RTO=target time to restore, RPO=acceptable data loss window."
    },
    {
      "question": "Which test provides the HIGHEST confidence?",
      "options": [
        "Tabletop",
        "Documentation review",
        "Full interruption test",
        "Stakeholder survey"
      ],
      "correct": 2,
      "explanation": "Full interruption exercises validate end‑to‑end recovery."
    }
  ]
};