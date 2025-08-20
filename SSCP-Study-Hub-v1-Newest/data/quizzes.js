// SSCP Study Hub - Consolidated Quiz Data
// Fixed structure to match original code expectations  
window.d1Quiz = {
  "1.1": [
    {
      question: "Which of the following is NOT an ISC² Code of Ethics canon?",
      options: [
        "Protect society, the common good, public trust, and the infrastructure",
        "Act honorably, honestly, justly, responsibly, and legally",
        "Provide diligent and competent service to principals",
        "Advance corporate interests above those of the client"
      ],
      correct: 3,
      explanation: "The fourth canon is 'Advance and protect the profession', not corporate interests."
    },
    {
      question: "Due care vs due diligence BEST maps to which pairing?",
      options: [
        "Doing the right thing vs verifying it's done right",
        "Verification vs action",
        "Policy vs law",
        "Availability vs integrity"
      ],
      correct: 0,
      explanation: "Due care = action; due diligence = verification/oversight."
    }
  ],
  "1.2": [
    {
      question: "PRIMARY goal of confidentiality is to…",
      options: [
        "Ensure systems are usable",
        "Prevent unauthorized disclosure",
        "Guarantee data accuracy",
        "Meet legal requirements"
      ],
      correct: 1,
      explanation: "Confidentiality protects information from improper disclosure."
    },
    {
      question: "Which control is MOST associated with integrity?",
      options: [
        "Firewall",
        "Digital signatures",
        "VPN",
        "NAT"
      ],
      correct: 1,
      explanation: "Digital signatures verify integrity and authenticity."
    }
  ],
  "1.3": [
    {
      question: "Which option lists the THREE main categories of security controls?",
      options: [
        "Administrative, Technical, Physical",
        "Detective, Preventive, Corrective",
        "Manual, Automatic, Hybrid",
        "Managerial, Operational, Strategic"
      ],
      correct: 0,
      explanation: "Common taxonomy groups controls into administrative, technical, and physical."
    },
    {
      question: "What is the BEST evidence that access reviews actually occurred?",
      options: [
        "Policy document exists",
        "Meeting invite was sent",
        "Signed review report with sampled approvals",
        "Ticket created but left open"
      ],
      correct: 2,
      explanation: "Evidence should show who reviewed what, when, and the outcome."
    },
    {
      question: "Which step comes FIRST in a control lifecycle?",
      options: [
        "Monitor metrics",
        "Select based on risk and requirements",
        "Assess effectiveness",
        "Improve and tune"
      ],
      correct: 1,
      explanation: "Selection is based on risk, laws and business requirements before implementation."
    }
  ],
  "1.4": [
    {
      question: "Which is a common sign of beaconing to C2?",
      options: [
        "Large inbound file transfers",
        "Periodic DNS queries to random subdomains",
        "High CPU on a server",
        "Increased Wi‑Fi interference"
      ],
      correct: 1,
      explanation: "DNS beaconing often uses algorithmic/random subdomains."
    },
    {
      question: "Fileless attacks typically rely on…",
      options: [
        "Unsigned drivers only",
        "Boot sector modification",
        "Living‑off‑the‑land techniques like PowerShell",
        "UEFI implants"
      ],
      correct: 2,
      explanation: "LOTL leverages built‑in tools like PowerShell, WMI."
    },
    {
      question: "Which analysis verifies runtime behavior?",
      options: [
        "Static",
        "Dynamic (sandbox)",
        "Heuristic hashing",
        "Code signing"
      ],
      correct: 1,
      explanation: "Dynamic analysis runs the sample and observes behavior."
    }
  ],
  "1.5": [
    {
      question: "Which is an INDUSTRY mandate rather than a general framework?",
      options: [
        "NIST 800‑53",
        "ISO/IEC 27001",
        "PCI DSS",
        "SOC 2"
      ],
      correct: 2,
      explanation: "PCI DSS is specific to cardholder data environments."
    },
    {
      question: "A POA&M is used to…",
      options: [
        "Document policies",
        "Track remediation of gaps",
        "Version control configs",
        "Encrypt audit logs"
      ],
      correct: 1,
      explanation: "Plan of Actions and Milestones tracks remediation work."
    }
  ],
  "1.6": [
    {
      question: "Which practice reduces alert fatigue MOST effectively?",
      options: [
        "Lower all severities",
        "Disable noisy rules",
        "Deduplicate and enrich alerts",
        "Shorten retention"
      ],
      correct: 2,
      explanation: "Enrichment and deduplication help analysts decide quickly."
    },
    {
      question: "Which prerequisite is CRITICAL for log correlation across systems?",
      options: [
        "Larger disks",
        "NTP time sync",
        "High‑contrast theme",
        "IPv6"
      ],
      correct: 1,
      explanation: "Time synchronization allows accurate correlation."
    }
  ],
  "1.7": [
    {
      question: "Which sequence fits a safe patch process?",
      options: [
        "Deploy to prod directly",
        "Pilot → schedule → deploy → rollback plan",
        "Rollback plan → deploy → pilot",
        "Schedule → rollback → deploy → ignore results"
      ],
      correct: 1,
      explanation: "Pilot groups & rollback plans reduce risk."
    },
    {
      question: "Which statement about secure baselines is TRUE?",
      options: [
        "Baselines remove the need for monitoring",
        "Baselines are static once created",
        "Baselines should be version‑controlled and exceptioned",
        "Baselines replace incident response"
      ],
      correct: 2,
      explanation: "Track baselines in version control and record exceptions."
    }
  ],
  "1.8": [
    {
      question: "RTO and RPO refer to…",
      options: [
        "Availability zones",
        "Recovery time and data loss tolerance",
        "Backup file types",
        "SOC shift rotations"
      ],
      correct: 1,
      explanation: "RTO=target time to restore, RPO=acceptable data loss window."
    },
    {
      question: "Which test provides the HIGHEST confidence?",
      options: [
        "Tabletop",
        "Documentation review",
        "Full interruption test",
        "Stakeholder survey"
      ],
      correct: 2,
      explanation: "Full interruption exercises validate end‑to‑end recovery."
    }
  ]
};

window.d2Quiz = {
  "2.1": [
    {
      question: "What distinguishes synchronous from asynchronous tokens?",
      options: [
        "Async tokens hide a static password; sync tokens never use time",
        "Synchronous tokens use a timer or event counter; asynchronous use challenge–response",
        "Synchronous tokens are contactless; asynchronous are connected only",
        "Async tokens require hardware; sync tokens are software-only"
      ],
      correct: 1,
      explanation: "Synchronous = time/event (e.g., TOTP/HOTP); Asynchronous = challenge–response."
    },
    {
      question: "Kerberos focuses on all EXCEPT which capability?",
      options: [
        "Encryption",
        "Authentication",
        "Authorization",
        "Random number generation"
      ],
      correct: 2,
      explanation: "Kerberos provides strong authentication; authorization is handled by services."
    },
    {
      question: "Which is NOT a function of a TPM?",
      options: [
        "Secure Boot assistance",
        "Full-disk encryption key protection",
        "Secure networking stack",
        "Hardware random number generation"
      ],
      correct: 2,
      explanation: "TPMs don't provide network stack security; they anchor crypto/keys and measurements."
    },
    {
      question: "Which is NOT a standard SAML role?",
      options: [
        "Identity Provider (IdP)",
        "Service Provider (SP)",
        "User/Principal",
        "Trust Authority (TA)"
      ],
      correct: 3,
      explanation: "SAML defines IdP, SP, and Principal; 'Trust Authority' isn't a standard role."
    }
  ],
  "2.2": [
    {
      question: "Which trust model does NOT rely on implicit or transitive trust?",
      options: [
        "One‑way trust",
        "Two‑way trust",
        "Transitive trust",
        "Zero Trust"
      ],
      correct: 3,
      explanation: "Zero Trust requires explicit verification every time."
    },
    {
      question: "Which architecture places public‑facing services in a buffer network?",
      options: [
        "Intranet",
        "Extranet", 
        "DMZ",
        "Internet"
      ],
      correct: 2,
      explanation: "A DMZ segments external services away from the internal network."
    }
  ],
  "2.3": [
    {
      question: "What is the PRIMARY function of authentication in IAM?",
      options: [
        "Assign permissions",
        "Verify identity",
        "Encrypt data",
        "Audit activities"
      ],
      correct: 1,
      explanation: "Authentication verifies identity; authorization assigns permissions."
    },
    {
      question: "What is the PRIMARY goal of deprovisioning?",
      options: [
        "Grant new access",
        "Verify identity info",
        "Revoke access and disable accounts",
        "Audit user activity"
      ],
      correct: 2,
      explanation: "Deprovisioning promptly removes access when it's no longer needed."
    }
  ],
  "2.4": [
    {
      question: "What characterizes Mandatory Access Control (MAC)?",
      options: [
        "Owners grant access at discretion",
        "Central policy with security labels enforced by system",
        "Permissions based on job roles only",
        "Users can override policy"
      ],
      correct: 1,
      explanation: "MAC enforces centrally defined policy using labels; users/owners can't override."
    },
    {
      question: "Which BEST describes DAC?",
      options: [
        "Central admin assigns based on labels",
        "Owners decide who can access their resources",
        "Roles drive all permissions",
        "Rules evaluate context attributes"
      ],
      correct: 1,
      explanation: "Discretionary Access Control lets resource owners grant/revoke access."
    },
    {
      question: "Which BEST characterizes RBAC?",
      options: [
        "User‑by‑user permissions",
        "Predefined rules only",
        "Permissions based on roles/responsibilities",
        "Mandatory labels"
      ],
      correct: 2,
      explanation: "RBAC maps users to roles; roles hold permissions."
    },
    {
      question: "Which BEST defines ABAC?",
      options: [
        "Role‑only decisions",
        "Hierarchy‑only decisions",
        "User‑assigned permissions",
        "Evaluate user/object/environment attributes"
      ],
      correct: 3,
      explanation: "ABAC evaluates many attributes dynamically at decision time."
    }
  ]
};