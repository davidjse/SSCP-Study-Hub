
// Simple quiz bank per section (two Qs each)
window.D1_QUIZ = {
  "1.1": [
    {
      q: "Which statement BEST captures due care vs due diligence?",
      options: [
        "Due care checks that controls keep working; due diligence selects controls.",
        "Due care selects and implements safeguards; due diligence verifies they work.",
        "Both terms mean the same thing in most standards.",
        "Due diligence means ignoring low‑risk issues."
      ],
      a: 1,
      e: "Due care = doing the right things. Due diligence = checking they keep working."
    },
    {
      q: "The FIRST priority from the ISC² Code of Ethics is to protect:",
      options: [
        "Company revenue",
        "Individual careers",
        "Society, the common good and public trust",
        "Only customer data"
      ],
      a: 2,
      e: "Canon 1 puts society, the common good, public trust and infrastructure first."
    }
  ],
  "1.2": [
    {
      q: "Which control MOST directly supports confidentiality?",
      options: ["Hashing", "Access control lists", "Backups", "Time synchronization"],
      a: 1,
      e: "ACLs limit access to authorized subjects."
    },
    {
      q: "Separation of duties primarily reduces:",
      options: ["System latency", "Human error and fraud", "Hardware cost", "Encryption need"],
      a: 1,
      e: "Splitting critical tasks across roles reduces opportunity for fraud/error."
    }
  ],
  "1.3": [
    {
      q: "Which is an ADMINISTRATIVE control?",
      options: ["Firewall", "Security policy", "Disk encryption", "Biometric lock"],
      a: 1,
      e: "Policies, standards and procedures are administrative controls."
    },
    {
      q: "Best practice when operating controls is to:",
      options: ["Avoid documenting to stay agile", "Bypass change control for urgent fixes", "Keep baselines and approvals with rollback plans", "Rely on memory for configuration"],
      a: 2,
      e: "Document baselines/approvals and use formal change control."
    }
  ],
  "1.4": [
    {
      q: "FIRST step after confirming ransomware on a workstation:",
      options: ["Pay ransom", "Isolate the host from the network", "Wipe immediately", "Disable backups"],
      a: 1,
      e: "Containment – isolate host and preserve evidence."
    },
    {
      q: "A beacon to an unknown domain every 60 seconds suggests:",
      options: ["Legitimate OS update", "Command‑and‑control traffic", "DNS caching", "NTP sync"],
      a: 1,
      e: "Regular outbound beacons are common C2 behavior."
    }
  ],
  "1.5": [
    {
      q: "Control mappings help organizations to:",
      options: ["Avoid all audits", "Reconcile similar requirements across frameworks", "Replace policies entirely", "Eliminate testing"],
      a: 1,
      e: "Mappings reduce duplication by showing equivalence across standards."
    },
    {
      q: "Which is objective evidence?",
      options: ["Anecdote from an engineer", "Signed change record", "Team belief", "Roadmap slide"],
      a: 1,
      e: "Evidence is documented artifacts like tickets, logs, configs, screenshots."
    }
  ],
  "1.6": [
    {
      q: "A healthy SIEM pipeline typically follows which order?",
      options: ["Alert→Collect→Normalize→Enrich", "Collect→Normalize→Enrich→Correlate→Alert", "Enrich→Alert→Collect", "Correlate→Collect→Alert"],
      a: 1,
      e: "Collect, normalize, enrich, correlate, then alert."
    },
    {
      q: "Good rule tuning aims to:",
      options: ["Increase all alerts", "Suppress noise while keeping true positives", "Disable correlation", "Turn off enrichment"],
      a: 1,
      e: "Reduce false positives without losing detection value."
    }
  ],
  "1.7": [
    {
      q: "Baseline hardening typically uses:",
      options: ["Random settings per server", "CIS Benchmarks and secure configuration", "Only perimeter firewalls", "Ad‑hoc changes"],
      a: 1,
      e: "Use published baselines like CIS to standardize secure configs."
    },
    {
      q: "Patch SLAs are usually driven by:",
      options: ["Aesthetics", "Criticality/risk of assets and vulnerabilities", "Team size", "Vendor popularity"],
      a: 1,
      e: "Risk‑based: higher criticality → tighter SLAs."
    }
  ],
  "1.8": [
    {
      q: "RTO is BEST described as:",
      options: ["Max tolerable data loss", "Target time to restore a process/service", "Time to detect incidents", "Backup frequency"],
      a: 1,
      e: "RTO = time objective to restore operations; RPO = data loss tolerance."
    },
    {
      q: "An effective continuity program MUST include:",
      options: ["Annual tabletop/exercises and lessons learned", "Unannounced failovers only", "No updates to plans", "Single cold site for all workloads"],
      a: 0,
      e: "Exercise and iterate; update plans based on findings."
    }
  ]
};
