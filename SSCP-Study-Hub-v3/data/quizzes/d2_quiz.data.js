window.d2Quiz = {
  "2.1": [
    {
      "question": "What distinguishes synchronous from asynchronous tokens?",
      "options": [
        "Async tokens hide a static password; sync tokens never use time",
        "Synchronous tokens use a timer or event counter; asynchronous use challenge–response",
        "Synchronous tokens are contactless; asynchronous are connected only",
        "Async tokens require hardware; sync tokens are software-only"
      ],
      "correct": 1,
      "explanation": "Synchronous = time/event (e.g., TOTP/HOTP); Asynchronous = challenge–response."
    },
    {
      "question": "Kerberos focuses on all EXCEPT which capability?",
      "options": [
        "Encryption",
        "Authentication",
        "Authorization",
        "Random number generation"
      ],
      "correct": 2,
      "explanation": "Kerberos provides strong authentication; authorization is handled by services."
    },
    {
      "question": "Which is NOT a function of a TPM?",
      "options": [
        "Secure Boot assistance",
        "Full-disk encryption key protection",
        "Secure networking stack",
        "Hardware random number generation"
      ],
      "correct": 2,
      "explanation": "TPMs don’t provide network stack security; they anchor crypto/keys and measurements."
    },
    {
      "question": "Which is NOT a standard SAML role?",
      "options": [
        "Identity Provider (IdP)",
        "Service Provider (SP)",
        "User/Principal",
        "Trust Authority (TA)"
      ],
      "correct": 3,
      "explanation": "SAML defines IdP, SP, and Principal; 'Trust Authority' isn’t a standard role."
    }
  ],
  "2.2": [
    {
      "question": "Which trust model does NOT rely on implicit or transitive trust?",
      "options": [
        "One‑way trust",
        "Two‑way trust",
        "Transitive trust",
        "Zero Trust"
      ],
      "correct": 3,
      "explanation": "Zero Trust requires explicit verification every time."
    },
    {
      "question": "Which architecture places public‑facing services in a buffer network?",
      "options": [
        "Intranet",
        "Extranet",
        "DMZ",
        "Internet"
      ],
      "correct": 2,
      "explanation": "A DMZ segments external services away from the internal network."
    }
  ],
  "2.3": [
    {
      "question": "What is the PRIMARY function of authentication in IAM?",
      "options": [
        "Assign permissions",
        "Verify identity",
        "Encrypt data",
        "Audit activities"
      ],
      "correct": 1,
      "explanation": "Authentication verifies identity; authorization assigns permissions."
    },
    {
      "question": "What is the PRIMARY goal of deprovisioning?",
      "options": [
        "Grant new access",
        "Verify identity info",
        "Revoke access and disable accounts",
        "Audit user activity"
      ],
      "correct": 2,
      "explanation": "Deprovisioning promptly removes access when it’s no longer needed."
    }
  ],
  "2.4": [
    {
      "question": "What characterizes Mandatory Access Control (MAC)?",
      "options": [
        "Owners grant access at discretion",
        "Central policy with security labels enforced by system",
        "Permissions based on job roles only",
        "Users can override policy"
      ],
      "correct": 1,
      "explanation": "MAC enforces centrally defined policy using labels; users/owners can’t override."
    },
    {
      "question": "Which BEST describes DAC?",
      "options": [
        "Central admin assigns based on labels",
        "Owners decide who can access their resources",
        "Roles drive all permissions",
        "Rules evaluate context attributes"
      ],
      "correct": 1,
      "explanation": "Discretionary Access Control lets resource owners grant/revoke access."
    },
    {
      "question": "Which BEST characterizes RBAC?",
      "options": [
        "User‑by‑user permissions",
        "Predefined rules only",
        "Permissions based on roles/responsibilities",
        "Mandatory labels"
      ],
      "correct": 2,
      "explanation": "RBAC maps users to roles; roles hold permissions."
    },
    {
      "question": "Which BEST defines ABAC?",
      "options": [
        "Role‑only decisions",
        "Hierarchy‑only decisions",
        "User‑assigned permissions",
        "Evaluate user/object/environment attributes"
      ],
      "correct": 3,
      "explanation": "ABAC evaluates many attributes dynamically at decision time."
    }
  ]
};