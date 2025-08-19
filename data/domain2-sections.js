// Domain 2 - Consolidated Sections Data
if (!window.SSCP_SECTIONS) window.SSCP_SECTIONS = {};
window.SSCP_SECTIONS['domain2'] = {
  "2.1": {
    "id": "2.1",
    "title": "Implement & Maintain Authentication Methods",
    "description": "Single/multifactor auth, tokens, biometrics, SSO (Kerberos/ADFS/OIDC), device auth and federation.",
    "topics": [
      "Single-factor vs MFA; knowledge/possession/biometric",
      "Tokens: TOTP/HOTP, async challenge-response, connected vs contactless",
      "SSO & federated identity: Kerberos, SAML, OAuth2/OIDC, ADFS",
      "Biometric accuracy: FAR, FRR, CER; liveness",
      "Device authentication: certs/PKI, MAC limits, TPM attestation"
    ],
    "images": [
      "assets/images/domain2/fig2_1.png",
      "assets/images/domain2/fig2_2.png",
      "assets/images/domain2/fig2_3.png",
      "assets/images/domain2/fig2_4.png"
    ],
    "concepts": [
      {
        "title": "Concept data",
        "definition": "Will be parsed in detail"
      }
    ]
  },
  "2.2": {
    "id": "2.2",
    "title": "Understand & Support Internetwork Trust Architectures",
    "description": "Trust relationships, zero trust mindset, and perimeter designs (internet/intranet/extranet/DMZ).",
    "topics": [
      "One-way, two-way, transitive trust",
      "Zero Trust: verify explicitly, least privilege, microsegmentation",
      "Internet vs Intranet vs Extranet vs DMZ",
      "Third‑party connections: APIs, extensions, middleware"
    ],
    "images": [
      "assets/images/domain2/fig2_5.png"
    ],
    "concepts": [
      {
        "title": "Concept data",
        "definition": "Will be parsed in detail"
      }
    ]
  },
  "2.3": {
    "id": "2.3",
    "title": "Support / Implement the Identity Management Life Cycle",
    "description": "IAAA, proofing, provisioning/deprovisioning, monitoring/maintenance, entitlements, IAM & IDaaS.",
    "topics": [
      "Authorization vs authentication; least privilege & need‑to‑know",
      "Proofing and identity assurance levels (IAL1—IAL3)",
      "Provisioning models: manual, self‑service, JIT, automated",
      "Deprovisioning & access reviews; logging & audits",
      "IAM vs credentials; common vulnerabilities & IDaaS"
    ],
    "images": [
      "assets/images/domain2/fig2_6.png"
    ],
    "concepts": [
      {
        "title": "Concept data",
        "definition": "Will be parsed in detail"
      }
    ]
  },
  "2.4": {
    "id": "2.4",
    "title": "Understand & Administer Access Controls",
    "description": "Access control fundamentals, TCB/Reference Monitor/Security Kernel, models: MAC, DAC, RBAC, RuBAC, ABAC, risk‑based.",
    "topics": [
      "Subjects, objects, rules; owners & ACLs",
      "TCB, Reference Monitor (complete mediation, tamperproof, verifiable), Security Kernel",
      "Bell‑LaPadula (confidentiality) vs Biba (integrity)",
      "MAC vs DAC; RBAC, RuBAC, ABAC; PAM; risk‑based access"
    ],
    "images": [
      "assets/images/domain2/fig2_7.png",
      "assets/images/domain2/fig2_8.png",
      "assets/images/domain2/fig2_9.png"
    ],
    "concepts": [
      {
        "title": "Concept data",
        "definition": "Will be parsed in detail"
      }
    ]
  }
};
console.log('✅ Loaded', Object.keys(window.SSCP_SECTIONS['domain2']).length, 'sections for domain 2');
