// Domain 2 - Section 2.1 (Script Version)
if (!window.SSCP_SECTIONS) window.SSCP_SECTIONS = {};
if (!window.SSCP_SECTIONS['domain2']) window.SSCP_SECTIONS['domain2'] = {};

window.SSCP_SECTIONS['domain2']['2.1'] = {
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
};

console.log('✅ Loaded section 2.1 for domain 2');
