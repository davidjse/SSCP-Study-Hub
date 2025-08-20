/**
 * SSCP Study Hub - Flashcard Data
 * Migrated and optimized from original structure
 */

// Domain 1 Flashcards
window.d1Cards = {
    "1.1": [
        {
            front: "ISC² Canon 1",
            back: "Protect society, the common good, public trust and the infrastructure."
        },
        {
            front: "ISC² Canon 2", 
            back: "Act honorably, honestly, justly, responsibly, and legally."
        },
        {
            front: "ISC² Canon 3",
            back: "Provide diligent and competent service to principals."
        },
        {
            front: "ISC² Canon 4",
            back: "Advance and protect the profession."
        },
        {
            front: "Due Care",
            back: "Taking reasonable action to implement appropriate safeguards to meet security objectives."
        },
        {
            front: "Due Diligence", 
            back: "Verifying that safeguards work as intended over time through ongoing monitoring and assessment."
        },
        {
            front: "Which canon takes precedence?",
            back: "Canon 1 - Society and public safety come before all other considerations."
        },
        {
            front: "Professional Ethics Key Principle",
            back: "When in doubt, prioritize public safety and welfare over personal or organizational interests."
        }
    ],
    
    "1.2": [
        {
            front: "Confidentiality",
            back: "Only authorized entities can access data and information."
        },
        {
            front: "Integrity", 
            back: "Accuracy, completeness and consistency of data over its entire lifecycle."
        },
        {
            front: "Availability",
            back: "Information and systems are accessible when needed by authorized users."
        },
        {
            front: "Non‑repudiation",
            back: "Proof of origin and delivery - parties cannot deny their actions or transactions."
        },
        {
            front: "Least Privilege",
            back: "Users have only the minimum access rights needed to perform their job functions."
        },
        {
            front: "Separation of Duties",
            back: "Critical tasks are divided among multiple people to prevent fraud and errors."
        },
        {
            front: "Defense in Depth",
            back: "Multiple layers of security controls protect against various threats and attack vectors."
        },
        {
            front: "Need-to-Know",
            back: "Access to information is granted only when necessary for legitimate business purposes."
        }
    ],
    
    "1.3": [
        {
            front: "Three Control Categories",
            back: "Administrative • Technical • Physical"
        },
        {
            front: "Administrative Controls",
            back: "Policies, procedures, training, background checks, and documentation."
        },
        {
            front: "Technical Controls", 
            back: "Firewalls, encryption, access controls, antivirus, and monitoring systems."
        },
        {
            front: "Physical Controls",
            back: "Guards, locks, badges, CCTV, environmental controls, and facility security."
        },
        {
            front: "Control Lifecycle",
            back: "Select → Implement → Assess → Monitor → Improve"
        },
        {
            front: "Change Control Process",
            back: "Plan → Review → Approve → Deploy → Record → Verify"
        },
        {
            front: "Evidence Types",
            back: "Screenshots, logs, tickets, configurations, interviews, and test results."
        },
        {
            front: "Documentation Rule",
            back: "If it isn't documented with evidence, it didn't happen."
        }
    ],
    
    "1.4": [
        {
            front: "Common Malware Types",
            back: "Virus • Worm • Trojan • Ransomware • Spyware • Adware"
        },
        {
            front: "Incident Response Flow", 
            back: "Prepare → Detect → Contain → Eradicate → Recover → Lessons Learned"
        },
        {
            front: "Fileless/LOTL Attacks",
            back: "Malicious use of built‑in tools like PowerShell, WMI, and legitimate system utilities."
        },
        {
            front: "Indicators of Compromise (IoC)",
            back: "File hashes, suspicious processes, unusual network connections, persistence mechanisms."
        },
        {
            front: "Static Analysis",
            back: "Examining malware without executing it - hashes, strings, metadata, signatures."
        },
        {
            front: "Dynamic Analysis",
            back: "Running malware in a sandbox to observe behavior, network activity, and system changes."
        },
        {
            front: "Command and Control (C2)",
            back: "Infrastructure used by attackers to communicate with and control compromised systems."
        },
        {
            front: "DNS Beaconing",
            back: "Periodic DNS queries to random subdomains to establish communication with C2 servers."
        }
    ],
    
    "1.5": [
        {
            front: "Compliance Lifecycle",
            back: "Assess → Implement → Verify → Report → Improve"
        },
        {
            front: "Evidence Collection",
            back: "Screenshots, logs, tickets, configurations, interviews, and documented procedures."
        },
        {
            front: "Common Frameworks",
            back: "ISO 27001, NIST 800‑53/CSF, SOC 2, PCI DSS, HIPAA"
        },
        {
            front: "POA&M",
            back: "Plan of Actions & Milestones - tracks remediation of identified security gaps."
        },
        {
            front: "Internal vs External Audit",
            back: "Internal = self-assessment; External = independent third-party verification."
        },
        {
            front: "Gap Assessment",
            back: "Comparison of current state against required standards to identify deficiencies."
        },
        {
            front: "Risk Register",
            back: "Document tracking identified risks, mitigation strategies, and acceptance decisions."
        },
        {
            front: "Continuous Monitoring",
            back: "Ongoing assessment of security controls effectiveness through metrics and KPIs."
        }
    ],
    
    "1.6": [
        {
            front: "SIEM Pipeline",
            back: "Ingest → Normalize → Correlate → Alert → Respond"
        },
        {
            front: "Log Sources",
            back: "Endpoints, network devices, identity systems, cloud services, applications."
        },
        {
            front: "Normalization Purpose",
            back: "Convert logs from different sources into standard format for correlation."
        },
        {
            front: "Alert Tuning",
            back: "Reduce false positives, add context, improve prioritization and response times."
        },
        {
            front: "Time Synchronization",
            back: "NTP ensures accurate timestamps across systems for proper event correlation."
        },
        {
            front: "Log Retention",
            back: "Store logs according to compliance requirements and business needs for analysis."
        },
        {
            front: "Enrichment",
            back: "Adding context like IP reputation, asset info, and threat intelligence to alerts."
        },
        {
            front: "MTTA/MTTR",
            back: "Mean Time to Acknowledge / Mean Time to Resolution - key SOC performance metrics."
        }
    ],
    
    "1.7": [
        {
            front: "System Hardening",
            back: "Disable defaults, remove unused services, apply least privilege, secure configurations."
        },
        {
            front: "Patch Management",
            back: "Identify → Prioritize by risk → Test → Deploy → Verify → Document"
        },
        {
            front: "Secure Baseline",
            back: "CIS benchmarks and security standards with documented approved exceptions."
        },
        {
            front: "Infrastructure as Code (IaC)",
            back: "Version-controlled infrastructure definitions enabling consistent, repeatable deployments."
        },
        {
            front: "Configuration Drift",
            back: "When systems deviate from approved baselines - detect and remediate automatically."
        },
        {
            front: "Change Control",
            back: "Formal process requiring approval, testing, and documentation for system changes."
        },
        {
            front: "Vulnerability Prioritization",
            back: "Risk-based approach considering exploitability, business impact, and exposure."
        },
        {
            front: "Golden Image",
            back: "Pre-hardened system template with security controls built-in from deployment."
        }
    ],
    
    "1.8": [
        {
            front: "RTO",
            back: "Recovery Time Objective - target time to restore service after disruption."
        },
        {
            front: "RPO",
            back: "Recovery Point Objective - maximum acceptable data loss measured in time."
        },
        {
            front: "BCP Testing Levels",
            back: "Tabletop → Functional → Full‑scale interruption"
        },
        {
            front: "BIA Purpose",
            back: "Business Impact Analysis - identify critical processes and establish RTO/RPO requirements."
        },
        {
            front: "3‑2‑1 Backup Rule",
            back: "3 copies of data, 2 different media types, 1 stored offsite."
        },
        {
            front: "Hot/Warm/Cold Sites",
            back: "Hot = immediate; Warm = hours to days; Cold = days to weeks recovery time."
        },
        {
            front: "Immutable Backups",
            back: "Write-once, read-many storage that prevents ransomware from destroying recovery data."
        },
        {
            front: "Continuity Planning",
            back: "Plans must be current, tested regularly, and updated based on lessons learned."
        }
    ]
};

// Domain 2 Flashcards  
window.d2Cards = {
    "2.1": [
        {
            front: "Authentication Factors",
            back: "Something you know, have, are (+ where you are, how you behave)."
        },
        {
            front: "MFA Principle",
            back: "Mix different factor types, not multiple of the same type."
        },
        {
            front: "TOTP vs HOTP",
            back: "TOTP = time-based codes; HOTP = event counter-based codes."
        },
        {
            front: "Synchronous vs Asynchronous Tokens",
            back: "Sync uses time/event counters; Async uses challenge—response."
        },
        {
            front: "CER (Biometrics)",
            back: "Crossover Error Rate: point where FAR = FRR. Lower CER = better accuracy."
        },
        {
            front: "OAuth2 vs OIDC",
            back: "OAuth2 = authorization framework; OIDC = authentication layer on OAuth2."
        },
        {
            front: "Kerberos Focus",
            back: "Strong authentication using tickets; services handle their own authorization."
        },
        {
            front: "SAML Purpose",
            back: "XML-based standard for exchanging authentication and authorization data between parties."
        },
        {
            front: "TPM Functions",
            back: "Secure key storage, hardware RNG, secure boot, cryptographic operations."
        },
        {
            front: "Biometric Liveness",
            back: "Detecting whether biometric sample comes from live person vs fake/spoofed source."
        }
    ],
    
    "2.2": [
        {
            front: "Zero Trust Principle",
            back: "Never trust, always verify; least privilege; microsegmentation; continuous monitoring."
        },
        {
            front: "DMZ Purpose",
            back: "Buffer network between internet and intranet for public‑facing services."
        },
        {
            front: "Trust Relationship Types",
            back: "One‑way: A trusts B; Two‑way: mutual trust; Transitive: A→B→C chains."
        },
        {
            front: "Zero Trust Pillars",
            back: "Verify explicitly, least privilege access, assume breach mentality."
        },
        {
            front: "Microsegmentation",
            back: "Fine-grained network segmentation to limit lateral movement and contain breaches."
        },
        {
            front: "Perimeter Security Evolution",
            back: "Traditional perimeter → DMZ → Zero Trust (verify everything, trust nothing)."
        },
        {
            front: "Extranet",
            back: "Private network that allows controlled access to external partners and vendors."
        },
        {
            front: "Network Trust Zones",
            back: "Internet (untrusted) → DMZ (controlled) → Intranet (trusted) → Secure (highly trusted)."
        }
    ],
    
    "2.3": [
        {
            front: "IAAA Lifecycle",
            back: "Identification → Authentication → Authorization → Accounting."
        },
        {
            front: "Identity vs Authentication",
            back: "Identity = claiming who you are; Authentication = proving who you are."
        },
        {
            front: "Authorization vs Authentication",
            back: "Authentication = verify identity; Authorization = grant permissions based on identity."
        },
        {
            front: "Separation of Duties",
            back: "Split high‑risk actions so one person can't complete all steps alone."
        },
        {
            front: "JIT Provisioning",
            back: "Just-in-Time: create accounts on first access; minimize dormant accounts."
        },
        {
            front: "Deprovisioning",
            back: "Promptly remove access when users leave or change roles to reduce risk."
        },
        {
            front: "Identity Proofing Levels",
            back: "IAL1 = self-asserted; IAL2 = verified ID; IAL3 = in-person + biometric."
        },
        {
            front: "Access Review Process",
            back: "Regular verification that users have appropriate access for current roles."
        },
        {
            front: "Privileged Access",
            back: "Administrative rights requiring extra controls: approval, monitoring, time limits."
        },
        {
            front: "Account Lifecycle",
            back: "Request → Approve → Provision → Maintain → Review → Deprovision."
        }
    ],
    
    "2.4": [
        {
            front: "MAC vs DAC",
            back: "MAC = central policy with labels; DAC = owner discretion/ACLs."
        },
        {
            front: "RBAC",
            back: "Role-Based: permissions assigned to roles; users assigned to roles."
        },
        {
            front: "ABAC",
            back: "Attribute-Based: decisions based on user/object/environment attributes evaluated dynamically."
        },
        {
            front: "Bell‑LaPadula vs Biba",
            back: "BLP protects confidentiality (no write down); Biba protects integrity (no write up)."
        },
        {
            front: "Reference Monitor Properties",
            back: "Complete mediation, tamperproof, verifiable - every access checked and logged."
        },
        {
            front: "Security Kernel",
            back: "Core OS component that enforces security policies for all system access."
        },
        {
            front: "Subjects vs Objects",
            back: "Subjects = active entities (users, processes); Objects = passive resources (files, data)."
        },
        {
            front: "Access Control Matrix",
            back: "Table showing subjects, objects, and permitted actions/operations."
        },
        {
            front: "Capability vs ACL",
            back: "Capability = ticket listing rights; ACL = list of who can access object."
        },
        {
            front: "Risk-Based Access",
            back: "Dynamic access decisions based on risk assessment of user, device, location, behavior."
        }
    ]
};