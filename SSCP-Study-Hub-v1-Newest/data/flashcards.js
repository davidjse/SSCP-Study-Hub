// SSCP Study Hub - Consolidated Flashcard Data
// Merged from d1_cards.data.js and d2_cards.data.js
window.d1Cards = {
  "1.1": [
    {
      front: "Canon 1",
      back: "Protect society, the common good, public trust and the infrastructure."
    },
    {
      front: "Due Care",
      back: "Define the right safeguards to meet objectives."
    },
    {
      front: "Due Diligence", 
      back: "Verify safeguards work as intended over time."
    },
    {
      front: "ISC² 4 Canons",
      back: "1) Protect society & infrastructure\n2) Act honorably\n3) Diligent service to principals\n4) Advance the profession"
    }
  ],
  "1.2": [
    {
      front: "Confidentiality",
      back: "Only authorized entities can access data."
    },
    {
      front: "Integrity", 
      back: "Accuracy, completeness and consistency of data."
    },
    {
      front: "Availability",
      back: "Accessible when needed in the required form."
    },
    {
      front: "Non‑repudiation",
      back: "Digital signatures prevent denial of action."
    }
  ],
  "1.3": [
    {
      front: "Control categories",
      back: "Administrative • Technical • Physical"
    },
    {
      front: "Change control",
      back: "Plan – Review – Approve – Deploy – Record"
    },
    {
      front: "Control Lifecycle",
      back: "Select → Implement → Assess → Monitor → Improve"
    },
    {
      front: "Evidence",
      back: "Screenshots, logs, tickets, configs, interviews"
    }
  ],
  "1.4": [
    {
      front: "Malware types",
      back: "Virus • Worm • Trojan • Ransomware • Spyware"
    },
    {
      front: "IR flow", 
      back: "Detect → Contain → Eradicate → Recover"
    },
    {
      front: "Fileless/LOTL",
      back: "Malicious use of built‑in tools (PS, WMI)"
    },
    {
      front: "IoC",
      back: "Hashes, processes, persistence keys"
    }
  ],
  "1.5": [
    {
      front: "Compliance loop",
      back: "Assess → Implement → Verify → Report → Improve"
    },
    {
      front: "Evidence",
      back: "Logs, screenshots, tickets, configs, interviews"
    },
    {
      front: "Frameworks",
      back: "ISO 27001, NIST 800‑53/CSF, SOC 2"
    },
    {
      front: "POA&M",
      back: "Plan of Actions & Milestones"
    }
  ],
  "1.6": [
    {
      front: "SIEM pipeline",
      back: "Ingest → Normalize → Correlate → Alert → Respond"
    },
    {
      front: "Tuning",
      back: "Reduce false positives, add context, prioritize"
    },
    {
      front: "Telemetry",
      back: "Endpoints, network, identity, cloud"
    },
    {
      front: "NTP",
      back: "Time sync for accurate correlation"
    }
  ],
  "1.7": [
    {
      front: "Hardening",
      back: "Disable defaults, least privilege, secure configs"
    },
    {
      front: "Patching",
      back: "Prioritize by risk; test & deploy quickly"
    },
    {
      front: "Baseline",
      back: "CIS benchmarks + documented exceptions"
    },
    {
      front: "IaC",
      back: "Versioned infrastructure definitions"
    }
  ],
  "1.8": [
    {
      front: "BCP artifacts",
      back: "BIA • RTO/RPO • Runbooks • Test reports"
    },
    {
      front: "Testing ladder",
      back: "Tabletop → Functional → Full‑scale"
    },
    {
      front: "RTO",
      back: "Time to restore service"
    },
    {
      front: "RPO",
      back: "Acceptable data loss"
    }
  ]
};

window.d2Cards = {
  "2.1": [
    {
      front: "CER (biometrics)",
      back: "Crossover Error Rate: point where FAR = FRR. Lower is better."
    },
    {
      front: "Synchronous vs Asynchronous token",
      back: "Sync uses time/event; Async uses challenge–response."
    },
    {
      front: "OAuth2 vs OIDC",
      back: "OAuth2 = authorization; OIDC = authentication layer on OAuth2."
    },
    {
      front: "TOTP validity window",
      back: "Typically ~30 seconds per RFC 6238 implementations."
    }
  ],
  "2.2": [
    {
      front: "Zero Trust principle",
      back: "Never trust, always verify; least privilege; microsegmentation; continuous monitoring."
    },
    {
      front: "DMZ",
      back: "Network segment between internet and intranet for public‑facing services."
    },
    {
      front: "One‑way trust",
      back: "A → B, but B does not trust A."
    }
  ],
  "2.3": [
    {
      front: "IAAA",
      back: "Identification, Authentication, Authorization, Accounting."
    },
    {
      front: "Separation of Duties",
      back: "Split high‑risk actions so one person can't complete all steps."
    },
    {
      front: "JIT Provisioning",
      back: "Create accounts on first access; minimize dormant accounts."
    },
    {
      front: "Deprovisioning",
      back: "Promptly remove access when users leave or change roles."
    }
  ],
  "2.4": [
    {
      front: "Bell‑LaPadula vs Biba",
      back: "BLP protects confidentiality (no write down); Biba protects integrity (no write up)."
    },
    {
      front: "MAC vs DAC",
      back: "MAC = central policy & labels; DAC = owner discretion/ACLs."
    },
    {
      front: "RBAC",
      back: "Roles group permissions; users assigned to roles."
    },
    {
      front: "ABAC",
      back: "Decisions based on user/object/context attributes."
    },
    {
      front: "Reference Monitor properties",
      back: "Complete mediation, tamperproof, verifiable."
    }
  ]
};