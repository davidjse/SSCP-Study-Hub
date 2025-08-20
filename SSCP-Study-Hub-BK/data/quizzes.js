/**
 * SSCP Study Hub - Quiz Data
 * Migrated and optimized from original structure
 */

// Domain 1 Quiz Data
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
            explanation: "The fourth canon is 'Advance and protect the profession', not corporate interests. The ISC² Code of Ethics prioritizes professional integrity over corporate gains."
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
            explanation: "Due care refers to taking appropriate action and implementing reasonable safeguards. Due diligence refers to verifying that those safeguards work effectively over time."
        },
        {
            question: "According to the ISC² Code of Ethics, which canon takes precedence when there's a conflict?",
            options: [
                "Provide diligent service to principals",
                "Act honorably and legally",
                "Protect society and the common good",
                "Advance the profession"
            ],
            correct: 2,
            explanation: "Canon 1 - protecting society, the common good, and public trust - takes precedence over all other canons when conflicts arise."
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
            explanation: "Confidentiality protects information from improper disclosure to unauthorized parties. It ensures only authorized individuals can access sensitive information."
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
            explanation: "Digital signatures verify both integrity (data hasn't been modified) and authenticity (confirms the sender's identity)."
        },
        {
            question: "In the CIA triad, availability means:",
            options: [
                "Data is always 100% accessible",
                "Data is accessible when needed according to business requirements",
                "Data is available to everyone",
                "Data is stored in multiple locations"
            ],
            correct: 1,
            explanation: "Availability ensures data and systems are accessible when needed, but this doesn't require 100% uptime - it must meet business SLA requirements."
        },
        {
            question: "Which principle ensures users have only the minimum access needed?",
            options: [
                "Separation of duties",
                "Defense in depth",
                "Least privilege",
                "Non-repudiation"
            ],
            correct: 2,
            explanation: "Least privilege ensures users have only the minimum access rights necessary to perform their job functions, reducing the attack surface."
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
            explanation: "Security controls are commonly categorized into Administrative (policies, procedures), Technical (firewalls, encryption), and Physical (locks, guards) controls."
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
            explanation: "Proper evidence shows who reviewed what, when, and the outcome. A signed report with sample approvals demonstrates the review was actually performed."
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
            explanation: "Selection comes first - controls must be chosen based on risk assessment, legal requirements, and business needs before implementation."
        },
        {
            question: "Defense in depth refers to:",
            options: [
                "Using the strongest possible single control",
                "Multiple layers of complementary security controls",
                "Defending only the network perimeter",
                "Focusing on physical security measures"
            ],
            correct: 1,
            explanation: "Defense in depth uses multiple layers of different types of controls to provide comprehensive protection with no single point of failure."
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
            explanation: "DNS beaconing often uses algorithmic or random subdomains to establish regular communication with command and control servers."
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
            explanation: "Living-off-the-land (LOTL) techniques leverage legitimate built-in tools like PowerShell, WMI, and other system utilities to avoid detection."
        },
        {
            question: "Which analysis verifies runtime behavior?",
            options: [
                "Static analysis",
                "Dynamic (sandbox) analysis",
                "Heuristic hashing",
                "Code signing verification"
            ],
            correct: 1,
            explanation: "Dynamic analysis runs the sample in a controlled environment (sandbox) and observes its actual behavior, network connections, and system changes."
        },
        {
            question: "Indicators of Compromise (IoCs) include all EXCEPT:",
            options: [
                "Suspicious file hashes",
                "Unusual network connections",
                "Software license violations",
                "Registry persistence keys"
            ],
            correct: 2,
            explanation: "IoCs are evidence of potential intrusion or malicious activity. Software license violations are compliance issues, not security compromises."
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
            explanation: "PCI DSS is specific to organizations that handle credit card data. The others are general security frameworks applicable across industries."
        },
        {
            question: "A POA&M is used to…",
            options: [
                "Document policies",
                "Track remediation of gaps",
                "Version control configurations",
                "Encrypt audit logs"
            ],
            correct: 1,
            explanation: "Plan of Actions and Milestones (POA&M) documents track the remediation of identified security control gaps with timelines and responsible parties."
        },
        {
            question: "Which compliance activity provides the MOST reliable assurance?",
            options: [
                "Self-assessment questionnaires",
                "Policy documentation review",
                "Independent third-party audit",
                "Management attestation"
            ],
            correct: 2,
            explanation: "Independent third-party audits provide objective verification of controls through testing and evidence examination, offering the highest assurance level."
        }
    ],
    
    "1.6": [
        {
            question: "Which practice reduces alert fatigue MOST effectively?",
            options: [
                "Lower all severities",
                "Disable noisy rules",
                "Deduplicate and enrich alerts",
                "Shorten retention periods"
            ],
            correct: 2,
            explanation: "Deduplication removes duplicate alerts and enrichment adds context (IP reputation, asset information) helping analysts quickly prioritize and decide on responses."
        },
        {
            question: "Which prerequisite is CRITICAL for log correlation across systems?",
            options: [
                "Larger storage disks",
                "NTP time synchronization",
                "High‑contrast display theme",
                "IPv6 addressing"
            ],
            correct: 1,
            explanation: "Network Time Protocol (NTP) synchronization ensures all systems have accurate, consistent timestamps enabling proper event correlation across different log sources."
        },
        {
            question: "In SIEM operations, what does 'normalization' accomplish?",
            options: [
                "Reduces log volume",
                "Standardizes data formats for correlation",
                "Encrypts sensitive data",
                "Compresses log files"
            ],
            correct: 1,
            explanation: "Normalization converts logs from different sources into a standard format, enabling effective correlation and analysis across diverse systems."
        }
    ],
    
    "1.7": [
        {
            question: "Which sequence fits a safe patch process?",
            options: [
                "Deploy to production directly",
                "Pilot → schedule → deploy → rollback plan",
                "Rollback plan → deploy → pilot",
                "Schedule → rollback → deploy → ignore results"
            ],
            correct: 1,
            explanation: "Safe patching uses pilot groups for testing, schedules maintenance windows, deploys systematically, and maintains rollback plans for quick recovery if issues arise."
        },
        {
            question: "Which statement about secure baselines is TRUE?",
            options: [
                "Baselines remove the need for monitoring",
                "Baselines are static once created",
                "Baselines should be version‑controlled and documented with exceptions",
                "Baselines replace incident response procedures"
            ],
            correct: 2,
            explanation: "Secure baselines should be managed in version control systems with proper documentation of any approved exceptions to maintain consistency and accountability."
        },
        {
            question: "What is the primary benefit of Infrastructure as Code (IaC)?",
            options: [
                "Eliminates all security vulnerabilities",
                "Provides consistent, repeatable deployments",
                "Automatically patches all systems",
                "Replaces the need for access controls"
            ],
            correct: 1,
            explanation: "IaC ensures consistent, repeatable infrastructure deployments through code, reducing configuration drift and human errors while enabling version control."
        }
    ],
    
    "1.8": [
        {
            question: "RTO and RPO refer to…",
            options: [
                "Availability zones in cloud infrastructure",
                "Recovery time and data loss tolerance objectives",
                "Backup file types and formats",
                "SOC shift rotation schedules"
            ],
            correct: 1,
            explanation: "Recovery Time Objective (RTO) is the target time to restore operations; Recovery Point Objective (RPO) is the acceptable amount of data loss measured in time."
        },
        {
            question: "Which test provides the HIGHEST confidence in BCP effectiveness?",
            options: [
                "Tabletop exercise",
                "Documentation review",
                "Full interruption test",
                "Stakeholder survey"
            ],
            correct: 2,
            explanation: "Full interruption tests validate end-to-end recovery capabilities under real conditions, providing the highest confidence but also carrying the highest risk."
        },
        {
            question: "In Business Impact Analysis (BIA), what is the PRIMARY purpose?",
            options: [
                "Calculate insurance premiums",
                "Identify critical processes and acceptable downtime",
                "Document all business processes",
                "Determine staff training requirements"
            ],
            correct: 1,
            explanation: "BIA identifies critical business processes, determines their dependencies, and establishes RTO/RPO requirements to prioritize recovery efforts and resource allocation."
        },
        {
            question: "The 3-2-1 backup rule recommends:",
            options: [
                "3 backups, 2 different media types, 1 offsite",
                "3 different backup software, 2 administrators, 1 test per year",
                "3 backup sites, 2 recovery teams, 1 communication plan",
                "3 months retention, 2 verification methods, 1 encryption key"
            ],
            correct: 0,
            explanation: "The 3-2-1 rule recommends maintaining 3 copies of important data, stored on 2 different media types, with 1 copy stored offsite for disaster recovery."
        }
    ]
};

// Domain 2 Quiz Data
window.d2Quiz = {
    "2.1": [
        {
            question: "What distinguishes synchronous from asynchronous tokens?",
            options: [
                "Async tokens hide a static password; sync tokens never use time",
                "Synchronous tokens use a timer or event counter; asynchronous use challenge—response",
                "Synchronous tokens are contactless; asynchronous are connected only",
                "Async tokens require hardware; sync tokens are software-only"
            ],
            correct: 1,
            explanation: "Synchronous tokens generate codes based on time (TOTP) or event counters (HOTP). Asynchronous tokens respond to specific challenges from the authentication server."
        },
        {
            question: "Kerberos focuses on all EXCEPT which capability?",
            options: [
                "Encryption of communications",
                "Authentication of users",
                "Authorization decisions",
                "Ticket-based access"
            ],
            correct: 2,
            explanation: "Kerberos provides strong authentication and encrypted communication through tickets, but authorization decisions are handled by individual services, not Kerberos itself."
        },
        {
            question: "Which is NOT a function of a TPM?",
            options: [
                "Secure Boot assistance",
                "Full-disk encryption key protection",
                "Secure networking protocol stack",
                "Hardware random number generation"
            ],
            correct: 2,
            explanation: "TPMs provide hardware security functions like secure boot, key storage, and random number generation, but don't implement networking protocol stacks."
        },
        {
            question: "In biometric systems, what does CER (Crossover Error Rate) represent?",
            options: [
                "The maximum acceptable error rate",
                "The point where FAR equals FRR",
                "The cost of implementing the system",
                "The time required for authentication"
            ],
            correct: 1,
            explanation: "CER is the point where False Acceptance Rate (FAR) equals False Rejection Rate (FRR). A lower CER indicates better biometric system accuracy."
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
            explanation: "SAML defines Identity Provider (IdP), Service Provider (SP), and Principal/User roles. 'Trust Authority' is not a standard SAML role."
        }
    ],
    
    "2.2": [
        {
            question: "Which trust model does NOT rely on implicit or transitive trust?",
            options: [
                "One‑way trust relationship",
                "Two‑way trust relationship",
                "Transitive trust relationship",
                "Zero Trust architecture"
            ],
            correct: 3,
            explanation: "Zero Trust requires explicit verification for every access request, eliminating implicit trust assumptions that exist in traditional trust relationships."
        },
        {
            question: "Which network architecture places public‑facing services in a buffer zone?",
            options: [
                "Intranet",
                "Extranet", 
                "DMZ (Demilitarized Zone)",
                "Internet"
            ],
            correct: 2,
            explanation: "A DMZ creates a buffer network segment between the internet and internal network, hosting public-facing services with controlled access to internal resources."
        },
        {
            question: "In Zero Trust architecture, which principle is MOST fundamental?",
            options: [
                "Trust but verify",
                "Never trust, always verify",
                "Trust internal networks by default",
                "Verify once, trust always"
            ],
            correct: 1,
            explanation: "Zero Trust's core principle is 'never trust, always verify' - every access request must be authenticated, authorized, and validated regardless of location."
        }
    ],
    
    "2.3": [
        {
            question: "What is the PRIMARY function of authentication in the IAAA model?",
            options: [
                "Assign permissions to users",
                "Verify claimed identity",
                "Encrypt sensitive data",
                "Audit user activities"
            ],
            correct: 1,
            explanation: "Authentication verifies that users are who they claim to be. Authorization assigns permissions, while accounting tracks activities."
        },
        {
            question: "What is the PRIMARY goal of deprovisioning?",
            options: [
                "Grant new access permissions",
                "Verify user identity information",
                "Revoke access and disable accounts when no longer needed",
                "Audit user activity logs"
            ],
            correct: 2,
            explanation: "Deprovisioning promptly removes access rights and disables accounts when users leave or change roles, reducing security risks from orphaned accounts."
        },
        {
            question: "Just-in-Time (JIT) provisioning provides which PRIMARY benefit?",
            options: [
                "Faster user onboarding",
                "Reduced administrative overhead",
                "Minimized attack surface from dormant accounts",
                "Improved user experience"
            ],
            correct: 2,
            explanation: "JIT provisioning creates accounts only when needed and for the duration needed, minimizing the attack surface by eliminating dormant or unused accounts."
        },
        {
            question: "In separation of duties, what is the PRIMARY risk being mitigated?",
            options: [
                "System performance degradation",
                "Unauthorized actions by a single individual",
                "Increased operational costs",
                "Complex approval processes"
            ],
            correct: 1,
            explanation: "Separation of duties prevents any single person from completing high-risk transactions alone, reducing fraud and unauthorized activities."
        }
    ],
    
    "2.4": [
        {
            question: "What characterizes Mandatory Access Control (MAC)?",
            options: [
                "Resource owners grant access at their discretion",
                "Central policy with security labels enforced by the system",
                "Permissions based solely on job roles",
                "Users can override security policies when needed"
            ],
            correct: 1,
            explanation: "MAC enforces centrally defined security policies using labels and classifications. Users and resource owners cannot override these mandatory policies."
        },
        {
            question: "Which BEST describes Discretionary Access Control (DAC)?",
            options: [
                "Central administrator assigns access based on security labels",
                "Resource owners decide who can access their resources",
                "All permissions are determined by predefined roles",
                "System automatically evaluates access based on attributes"
            ],
            correct: 1,
            explanation: "In DAC, resource owners have discretion to grant or revoke access to their resources, typically through access control lists (ACLs)."
        },
        {
            question: "Which BEST characterizes Role-Based Access Control (RBAC)?",
            options: [
                "Individual user‑by‑user permission assignments",
                "Access based on predefined rules only",
                "Permissions assigned through roles based on job functions",
                "Mandatory security labels determine access"
            ],
            correct: 2,
            explanation: "RBAC assigns permissions to roles based on job functions, then assigns users to appropriate roles, simplifying access management."
        },
        {
            question: "Which BEST defines Attribute-Based Access Control (ABAC)?",
            options: [
                "Access based solely on user roles",
                "Access based on organizational hierarchy",
                "Access based on user‑assigned permissions",
                "Access decisions based on user, object, and environmental attributes"
            ],
            correct: 3,
            explanation: "ABAC evaluates multiple attributes (user attributes, resource attributes, environmental context) dynamically to make fine-grained access decisions."
        },
        {
            question: "The Bell-LaPadula model primarily protects:",
            options: [
                "Data integrity",
                "Data confidentiality", 
                "System availability",
                "User authentication"
            ],
            correct: 1,
            explanation: "Bell-LaPadula focuses on confidentiality through 'no read up' and 'no write down' rules, preventing information from flowing to unauthorized lower levels."
        },
        {
            question: "The Biba model primarily protects:",
            options: [
                "Data confidentiality",
                "Data integrity",
                "System performance", 
                "Network availability"
            ],
            correct: 1,
            explanation: "Biba protects integrity through 'no write up' and 'no read down' rules, preventing lower integrity subjects from corrupting higher integrity objects."
        }
    ]
};