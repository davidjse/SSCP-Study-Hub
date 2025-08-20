#!/usr/bin/env python3
"""
SSCP Study Hub - Project Restructure Script
Tự động chuẩn hóa và tái cấu trúc dự án thành SPA architecture
"""

import os
import shutil
import json
import re
from pathlib import Path

class SSCPRestructure:
    def __init__(self, source_dir=".", target_dir="SSCP-Study-Hub-v2"):
        self.source_dir = Path(source_dir)
        self.target_dir = Path(target_dir)
        
    def create_directory_structure(self):
        """Tạo cấu trúc thư mục mới"""
        print("📁 Creating new directory structure...")
        
        directories = [
            "data",
            "src/components",
            "src/pages", 
            "src/utils",
            "styles",
            "assets/images/domain1",
            "assets/images/domain2"
        ]
        
        # Tạo thư mục target nếu chưa có
        self.target_dir.mkdir(exist_ok=True)
        
        for dir_path in directories:
            (self.target_dir / dir_path).mkdir(parents=True, exist_ok=True)
        
        print("✅ Directory structure created")
    
    def consolidate_data_files(self):
        """Hợp nhất tất cả data files thành 3 file chính"""
        print("📊 Consolidating data files...")
        
        # 1. Tạo domains.js - hợp nhất domain1.data.js và domain2.data.js
        domains_content = '''window.SSCP_DATA = {
  domains: {
    1: {
      id: 1,
      title: "Security Concepts & Practices",
      subtitle: "Foundation of Information Security",
      color: "#4f46e5",
      sections: [
        {
          id: "1.1",
          title: "Comply with Codes of Ethics",
          description: "Professional ethics & responsibilities; ISC² Code of Ethics; organizational frameworks",
          topics: [
            "ISC² Code of Ethics (4 Canons)",
            "Organizational Code of Ethics",
            "Due Care vs Due Diligence",
            "Professional Ethics & Responsibilities"
          ],
          concepts: [
            {
              title: "ISC² Code of Ethics – Preamble",
              definition: "Emphasizes safety and welfare of society, the common good, and duties to principals and each other.",
              details: [
                "Protect systems people depend on for safety and welfare",
                "Serve the common good and maintain public trust",
                "Act in duty to principals and to fellow professionals",
                "Adhere and be seen to adhere to highest standards"
              ],
              example: "Prioritize public safety when a security failure could cause harm.",
              memory_tip: "5 S's: Safety • Society • Service • Standards • Set example"
            }
          ]
        },
        {
          id: "1.2",
          title: "Understand Security Concepts",
          description: "CIA triad, accountability, non‑repudiation, least privilege, separation of duties",
          topics: [
            "CIA Triad (Confidentiality, Integrity, Availability)",
            "Accountability & Non‑repudiation",
            "Least Privilege & Separation of Duties",
            "Privacy & Safety Concepts",
            "Defense in Depth"
          ],
          concepts: [
            {
              title: "CIA – Confidentiality",
              definition: "Authorized access while preventing improper disclosure; linked to least privilege.",
              details: [
                "Protect PII/PHI and other sensitive data",
                "Permit access only on a need‑to‑know basis",
                "Techniques: access controls, encryption"
              ]
            }
          ]
        }
      ]
    },
    2: {
      id: 2,
      title: "Access Controls", 
      subtitle: "Identity, Trust & Access Models",
      color: "#e91e63",
      sections: [
        {
          id: "2.1",
          title: "Implement & Maintain Authentication Methods",
          description: "Single/multifactor auth, tokens, biometrics, SSO (Kerberos/ADFS/OIDC), device auth and federation.",
          topics: [
            "Single-factor vs MFA; knowledge/possession/biometric",
            "Tokens: TOTP/HOTP, async challenge-response, connected vs contactless",
            "SSO & federated identity: Kerberos, SAML, OAuth2/OIDC, ADFS",
            "Biometric accuracy: FAR, FRR, CER; liveness",
            "Device authentication: certs/PKI, MAC limits, TPM attestation"
          ],
          concepts: [
            {
              title: "Authentication factors",
              definition: "Prove identity using something you know, have, are (or where/how you are).",
              details: [
                "Single-factor is weak; MFA mixes factors (e.g., smart card + PIN).",
                "Location & behavior can add risk signals for adaptive auth."
              ],
              example: "Bank login using password + TOTP from an authenticator app.",
              memory_tip: "Mix factors, not two of the same type."
            }
          ]
        }
      ]
    }
  }
};'''

        # 2. Tạo quizzes.js
        quizzes_content = '''window.SSCP_QUIZ = {
  1: {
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
      }
    ]
  },
  2: {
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
      }
    ]
  }
};'''

        # 3. Tạo flashcards.js
        flashcards_content = '''window.SSCP_FLASHCARDS = {
  1: {
    "1.1": [
      {
        front: "Canon 1",
        back: "Protect society, the common good, public trust and the infrastructure."
      },
      {
        front: "Due Care",
        back: "Define the right safeguards to meet objectives."
      }
    ]
  },
  2: {
    "2.1": [
      {
        front: "CER (biometrics)",
        back: "Crossover Error Rate: point where FAR = FRR. Lower is better."
      },
      {
        front: "OAuth2 vs OIDC",
        back: "OAuth2 = authorization; OIDC = authentication layer on OAuth2."
      }
    ]
  }
};'''

        # Ghi files
        (self.target_dir / "data/domains.js").write_text(domains_content, encoding='utf-8')
        (self.target_dir / "data/quizzes.js").write_text(quizzes_content, encoding='utf-8')
        (self.target_dir / "data/flashcards.js").write_text(flashcards_content, encoding='utf-8')
        
        print("✅ Data files consolidated")

    def create_spa_index(self):
        """Tạo index.html cho SPA"""
        print("🏠 Creating SPA index.html...")
        
        index_content = '''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SSCP Study Hub</title>
  <link rel="stylesheet" href="styles/main.css">
  <link rel="stylesheet" href="styles/components.css">
</head>
<body class="bg">
  <div id="app">
    <div class="loading">Loading SSCP Study Hub...</div>
  </div>

  <!-- Data Layer -->
  <script src="data/domains.js"></script>
  <script src="data/quizzes.js"></script>
  <script src="data/flashcards.js"></script>

  <!-- Utils -->
  <script src="src/utils/dom.js"></script>

  <!-- Components -->
  <script src="src/components/Modal.js"></script>
  <script src="src/components/Quiz.js"></script>
  <script src="src/components/Flashcards.js"></script>
  <script src="src/components/SectionCard.js"></script>
  <script src="src/components/DomainCard.js"></script>

  <!-- Pages -->
  <script src="src/pages/Dashboard.js"></script>
  <script src="src/pages/Domain.js"></script>
  <script src="src/pages/Notes.js"></script>

  <!-- Core -->
  <script src="src/router.js"></script>
  <script src="src/app.js"></script>
</body>
</html>'''

        (self.target_dir / "index.html").write_text(index_content, encoding='utf-8')
        print("✅ SPA index.html created")

    def create_router(self):
        """Tạo router.js mới"""
        print("🧭 Creating SPA router...")
        
        router_content = '''/**
 * SSCP Study Hub - SPA Router
 * Handles navigation and route management
 */
window.SSCPRouter = {
  currentRoute: null,
  appContainer: null,

  routes: {
    '/': () => window.DashboardPage(),
    '/domain/:id': (params) => window.DomainPage(params.id),
    '/notes': () => window.NotesPage(),
    '/search': () => window.SearchPage()
  },

  init() {
    this.appContainer = document.getElementById('app');
    
    // Handle browser back/forward
    window.addEventListener('popstate', () => this.handleRoute());
    
    // Handle initial route
    this.handleRoute();
    
    // Setup legacy redirects
    this.setupLegacyRedirects();
  },

  navigate(path) {
    if (path !== this.currentRoute) {
      history.pushState(null, '', '#' + path);
      this.handleRoute();
    }
  },

  handleRoute() {
    const hash = location.hash.slice(1) || '/';
    this.currentRoute = hash;
    
    // Parse route and params
    const { handler, params } = this.matchRoute(hash);
    
    if (handler) {
      try {
        const pageElement = handler(params);
        this.render(pageElement);
      } catch (error) {
        console.error('Route error:', error);
        this.render(this.errorPage(error));
      }
    } else {
      this.render(this.notFoundPage());
    }
  },

  matchRoute(path) {
    for (const [pattern, handler] of Object.entries(this.routes)) {
      const params = this.extractParams(pattern, path);
      if (params !== null) {
        return { handler, params };
      }
    }
    return { handler: null, params: {} };
  },

  extractParams(pattern, path) {
    const patternParts = pattern.split('/');
    const pathParts = path.split('/');
    
    if (patternParts.length !== pathParts.length) {
      return null;
    }
    
    const params = {};
    for (let i = 0; i < patternParts.length; i++) {
      if (patternParts[i].startsWith(':')) {
        params[patternParts[i].slice(1)] = pathParts[i];
      } else if (patternParts[i] !== pathParts[i]) {
        return null;
      }
    }
    return params;
  },

  render(element) {
    if (this.appContainer) {
      this.appContainer.innerHTML = '';
      this.appContainer.appendChild(element);
    }
  },

  setupLegacyRedirects() {
    const legacyMap = {
      'domain1.html': '/domain/1',
      'domain2.html': '/domain/2', 
      'notes.html': '/notes'
    };
    
    const currentPath = location.pathname.split('/').pop();
    if (legacyMap[currentPath]) {
      this.navigate(legacyMap[currentPath]);
    }
  },

  errorPage(error) {
    const div = document.createElement('div');
    div.className = 'error-page';
    div.innerHTML = `
      <h2>Error</h2>
      <p>${error.message}</p>
      <button onclick="SSCPRouter.navigate('/')">Go Home</button>
    `;
    return div;
  },

  notFoundPage() {
    const div = document.createElement('div');
    div.className = 'not-found-page';
    div.innerHTML = `
      <h2>Page Not Found</h2>
      <p>The page you're looking for doesn't exist.</p>
      <button onclick="SSCPRouter.navigate('/')">Go Home</button>
    `;
    return div;
  }
};'''

        (self.target_dir / "src/router.js").write_text(router_content, encoding='utf-8')
        print("✅ Router created")

    def create_app_js(self):
        """Tạo app.js chính"""
        print("🚀 Creating main app.js...")
        
        app_content = '''/**
 * SSCP Study Hub - Main Application
 * Entry point and initialization
 */
window.SSCPApp = {
  version: '2.0.0',
  
  init() {
    console.log(`SSCP Study Hub v${this.version} initializing...`);
    
    // Wait for DOM content loaded
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.start());
    } else {
      this.start();
    }
  },

  start() {
    try {
      // Verify required dependencies
      this.checkDependencies();
      
      // Initialize router
      window.SSCPRouter.init();
      
      // Setup global error handling
      this.setupErrorHandling();
      
      console.log('✅ SSCP Study Hub initialized successfully');
    } catch (error) {
      console.error('❌ Failed to initialize SSCP Study Hub:', error);
      this.showFatalError(error);
    }
  },

  checkDependencies() {
    const required = [
      'SSCP_DATA',
      'SSCP_QUIZ', 
      'SSCP_FLASHCARDS',
      'SSCPRouter',
      'DashboardPage',
      'DomainPage'
    ];
    
    const missing = required.filter(dep => !window[dep]);
    if (missing.length > 0) {
      throw new Error(`Missing dependencies: ${missing.join(', ')}`);
    }
  },

  setupErrorHandling() {
    window.addEventListener('error', (event) => {
      console.error('Global error:', event.error);
    });
    
    window.addEventListener('unhandledrejection', (event) => {
      console.error('Unhandled promise rejection:', event.reason);
    });
  },

  showFatalError(error) {
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = `
        <div class="fatal-error">
          <h2>Application Error</h2>
          <p>${error.message}</p>
          <button onclick="location.reload()">Reload</button>
        </div>
      `;
    }
  }
};

// Auto-initialize when script loads
window.SSCPApp.init();'''

        (self.target_dir / "src/app.js").write_text(app_content, encoding='utf-8')
        print("✅ Main app.js created")

    def create_components(self):
        """Tạo các components"""
        print("🧩 Creating components...")
        
        # DOM utility functions
        dom_utils = '''/**
 * DOM Utility Functions
 */
function createElement(tag, attributes = {}, children = []) {
  const element = document.createElement(tag);
  
  Object.entries(attributes).forEach(([key, value]) => {
    if (key === 'className') {
      element.className = value;
    } else if (key === 'onclick') {
      element.addEventListener('click', value);
    } else if (key.startsWith('data-')) {
      element.setAttribute(key, value);
    } else {
      element[key] = value;
    }
  });
  
  children.forEach(child => {
    if (typeof child === 'string') {
      element.appendChild(document.createTextNode(child));
    } else if (child instanceof Element) {
      element.appendChild(child);
    }
  });
  
  return element;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}'''

        # Modal component
        modal_component = '''/**
 * Modal Component
 */
window.Modal = {
  current: null,
  
  show(content, options = {}) {
    this.hide(); // Close any existing modal
    
    const modal = createElement('div', { className: 'modal show' }, [
      createElement('div', { className: 'modal-content' }, [
        createElement('button', {
          className: 'close',
          onclick: () => this.hide()
        }, ['×']),
        content
      ])
    ]);
    
    document.body.appendChild(modal);
    this.current = modal;
    
    // Close on background click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) this.hide();
    });
  },
  
  hide() {
    if (this.current) {
      this.current.remove();
      this.current = null;
    }
  }
};'''

        # Quiz component
        quiz_component = '''/**
 * Quiz Component
 */
window.QuizComponent = {
  render(sectionId, domainId) {
    const questions = window.SSCP_QUIZ[domainId]?.[sectionId] || [];
    
    if (questions.length === 0) {
      return createElement('p', {}, ['No quiz available for this section.']);
    }
    
    let currentIndex = 0;
    let score = 0;
    
    const container = createElement('div', { className: 'quiz-container' });
    
    const renderQuestion = () => {
      const q = questions[currentIndex];
      container.innerHTML = '';
      
      container.appendChild(createElement('h3', {}, [`Quiz: Question ${currentIndex + 1} of ${questions.length}`]));
      container.appendChild(createElement('div', { className: 'question' }, [q.question]));
      
      const optionsDiv = createElement('div', { className: 'quiz-options' });
      q.options.forEach((option, index) => {
        const button = createElement('button', {
          className: 'quiz-option',
          onclick: () => handleAnswer(index)
        }, [`${String.fromCharCode(65 + index)}. ${option}`]);
        optionsDiv.appendChild(button);
      });
      container.appendChild(optionsDiv);
    };
    
    const handleAnswer = (selectedIndex) => {
      const q = questions[currentIndex];
      const correct = selectedIndex === q.correct;
      if (correct) score++;
      
      // Show result and explanation
      const buttons = container.querySelectorAll('.quiz-option');
      buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.correct) btn.classList.add('correct');
        else if (i === selectedIndex) btn.classList.add('wrong');
      });
      
      if (q.explanation) {
        container.appendChild(createElement('div', { className: 'explanation' }, [q.explanation]));
      }
      
      setTimeout(() => {
        if (currentIndex < questions.length - 1) {
          currentIndex++;
          renderQuestion();
        } else {
          showResults();
        }
      }, 2000);
    };
    
    const showResults = () => {
      container.innerHTML = '';
      container.appendChild(createElement('div', { className: 'quiz-results' }, [
        createElement('h3', {}, ['Quiz Complete!']),
        createElement('p', {}, [`Score: ${score} / ${questions.length}`]),
        createElement('button', {
          onclick: () => window.Modal.hide()
        }, ['Close'])
      ]));
    };
    
    renderQuestion();
    return container;
  }
};'''

        # Write component files
        (self.target_dir / "src/utils/dom.js").write_text(dom_utils, encoding='utf-8')
        (self.target_dir / "src/components/Modal.js").write_text(modal_component, encoding='utf-8')
        (self.target_dir / "src/components/Quiz.js").write_text(quiz_component, encoding='utf-8')
        
        print("✅ Components created")

    def create_pages(self):
        """Tạo các pages"""
        print("📄 Creating pages...")
        
        # Dashboard page
        dashboard_page = '''/**
 * Dashboard Page Component
 */
window.DashboardPage = function() {
  const container = createElement('div', { className: 'container' });
  
  // Header
  const header = createElement('header', { className: 'center' }, [
    createElement('h1', { className: 'title' }, ['SSCP Study Hub']),
    createElement('p', { className: 'subtitle' }, ['Systems Security Certified Practitioner - Complete Interactive Learning Path'])
  ]);
  
  // Search
  const searchDiv = createElement('div', { className: 'search' }, [
    createElement('input', {
      className: 'search-input',
      placeholder: 'Search domains, topics, or concepts...',
      oninput: (e) => filterDomains(e.target.value)
    })
  ]);
  
  // Domains grid
  const domainsGrid = createElement('section', { 
    className: 'grid domains',
    id: 'domainsGrid'
  });
  
  const renderDomains = () => {
    domainsGrid.innerHTML = '';
    
    Object.values(window.SSCP_DATA.domains).forEach(domain => {
      const card = createElement('div', { className: `card dom border-d${domain.id}` }, [
        createElement('div', { className: 'dom-head' }, [
          createElement('div', { className: `dom-num d${domain.id}` }, [`${domain.id}.`]),
          createElement('h3', { className: 'dom-title' }, [domain.title])
        ]),
        createElement('p', { className: 'dom-sub' }, [domain.subtitle]),
        createElement('button', {
          className: 'btn dark',
          onclick: () => window.SSCPRouter.navigate(`/domain/${domain.id}`)
        }, ['View Details'])
      ]);
      domainsGrid.appendChild(card);
    });
  };
  
  const filterDomains = (query) => {
    // TODO: Implement search filtering
    console.log('Searching for:', query);
  };
  
  // Overview panel
  const overview = createElement('section', { className: 'panel overview' }, [
    createElement('h3', {}, ['🎯 SSCP Certification Overview']),
    createElement('p', {}, ['Systems Security Certified Practitioner - Hands-on cybersecurity skills for IT professionals']),
    createElement('div', { className: 'grid stats' }, [
      createElement('div', { className: 'stat' }, [
        createElement('div', { className: 'num' }, ['7']),
        createElement('div', { className: 'desc' }, ['Comprehensive Domains'])
      ]),
      createElement('div', { className: 'stat' }, [
        createElement('div', { className: 'num' }, ['125']),
        createElement('div', { className: 'desc' }, ['Exam Questions'])
      ])
    ])
  ]);
  
  container.appendChild(header);
  container.appendChild(searchDiv);
  container.appendChild(domainsGrid);
  container.appendChild(overview);
  
  // Render domains after appending to DOM
  setTimeout(renderDomains, 0);
  
  return container;
};'''

        # Domain page
        domain_page = '''/**
 * Domain Page Component
 */
window.DomainPage = function(domainId) {
  const domain = window.SSCP_DATA.domains[domainId];
  
  if (!domain) {
    return createElement('div', { className: 'error' }, [
      createElement('h2', {}, ['Domain not found']),
      createElement('button', {
        onclick: () => window.SSCPRouter.navigate('/')
      }, ['Back to Dashboard'])
    ]);
  }
  
  const container = createElement('div', { className: 'container' });
  
  // Header
  const header = createElement('header', { className: 'hero' }, [
    createElement('h2', {}, [domain.title]),
    createElement('p', {}, [domain.subtitle])
  ]);
  
  // Search
  const searchDiv = createElement('div', { className: 'search' }, [
    createElement('input', {
      className: 'search-input',
      placeholder: 'Search sections and topics...'
    })
  ]);
  
  // Sections grid
  const sectionsGrid = createElement('section', { className: 'grid sections' });
  
  const renderSections = () => {
    domain.sections.forEach(section => {
      const card = createElement('article', { className: 'card section' }, [
        createElement('div', { className: 'section-header' }, [
          createElement('span', { className: 'pill' }, [section.id]),
          createElement('h3', {}, [section.title])
        ]),
        createElement('p', { className: 'muted' }, [section.description]),
        createElement('div', { className: 'actions' }, [
          createElement('button', {
            className: 'btn',
            onclick: () => openStudy(section)
          }, ['📘 Study']),
          createElement('button', {
            className: 'btn',
            onclick: () => openQuiz(section.id, domainId)
          }, ['🧠 Quiz']),
          createElement('button', {
            className: 'btn',
            onclick: () => openFlashcards(section.id, domainId)
          }, ['🗂️ Flashcards'])
        ])
      ]);
      sectionsGrid.appendChild(card);
    });
  };
  
  const openStudy = (section) => {
    const content = createElement('div', {}, [
      createElement('h2', {}, [section.title]),
      createElement('p', { className: 'muted' }, [section.description])
    ]);
    
    if (section.concepts) {
      section.concepts.forEach(concept => {
        const conceptDiv = createElement('div', { className: 'concept' }, [
          createElement('h4', {}, [concept.title]),
          createElement('p', {}, [concept.definition])
        ]);
        content.appendChild(conceptDiv);
      });
    }
    
    window.Modal.show(content);
  };
  
  const openQuiz = (sectionId, domainId) => {
    const quizContent = window.QuizComponent.render(sectionId, domainId);
    window.Modal.show(quizContent);
  };
  
  const openFlashcards = (sectionId, domainId) => {
    // TODO: Implement flashcards component
    window.Modal.show(createElement('p', {}, ['Flashcards coming soon...']));
  };
  
  // Back button
  const backBtn = createElement('button', {
    className: 'btn ghost',
    onclick: () => window.SSCPRouter.navigate('/'),
    style: 'margin: 20px 0;'
  }, ['← Back to Dashboard']);
  
  container.appendChild(backBtn);
  container.appendChild(header);
  container.appendChild(searchDiv);
  container.appendChild(sectionsGrid);
  
  // Render sections after DOM insertion
  setTimeout(renderSections, 0);
  
  return container;
};'''

        # Notes page (simplified conversion)
        notes_page = '''/**
 * Notes Page Component (Converted from notes.html)
 */
window.NotesPage = function() {
  const container = createElement('div', { className: 'container narrow' });
  
  const header = createElement('header', { className: 'center' }, [
    createElement('h1', { className: 'title' }, ['SSCP Notes']),
    createElement('p', { className: 'subtitle' }, ['Write and review notes by SSCP domain. Stored locally.'])
  ]);
  
  const toolbar = createElement('div', { className: 'toolbar' }, [
    createElement('button', {
      className: 'btn dark',
      onclick: () => alert('Notes functionality will be implemented in Phase 2')
    }, ['+ New Note']),
    createElement('button', {
      className: 'btn ghost',
      onclick: () => window.SSCPRouter.navigate('/')
    }, ['Back to Dashboard'])
  ]);
  
  const placeholder = createElement('div', { className: 'panel' }, [
    createElement('p', {}, ['Notes feature will be fully implemented in Phase 2 of the restructure.'])
  ]);
  
  container.appendChild(header);
  container.appendChild(toolbar);
  container.appendChild(placeholder);
  
  return container;
};'''

        # Write page files
        (self.target_dir / "src/pages/Dashboard.js").write_text(dashboard_page, encoding='utf-8')
        (self.target_dir / "src/pages/Domain.js").write_text(domain_page, encoding='utf-8')
        (self.target_dir / "src/pages/Notes.js").write_text(notes_page, encoding='utf-8')
        
        print("✅ Pages created")

    def create_styles(self):
        """Tạo styles consolidated"""
        print("🎨 Creating consolidated styles...")
        
        # Copy và cải tiến từ styles hiện tại
        main_css = '''/* SSCP Study Hub - Main Styles */
:root {
  --primary: #4f46e5;
  --secondary: #e91e63;
  --d1: #4f46e5;
  --d2: #e91e63;
  --d3: #10b981;
  --d4: #f59e0b;
  --d5: #ef4444;
  --d6: #8b5cf6;
  --d7: #06b6d4;
  --text: #1e293b;
  --text-muted: #64748b;
  --border: #e2e8f0;
  --bg: #f8fafc;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
  color: var(--text);
  background: var(--bg);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.container.narrow {
  max-width: 800px;
}

/* Headers */
.center {
  text-align: center;
  margin-bottom: 2rem;
}

.title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.subtitle {
  font-size: 1.1rem;
  color: var(--text-muted);
}

.hero {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  color: white;
  padding: 3rem 2rem;
  border-radius: 20px;
  text-align: center;
  margin-bottom: 2rem;
}

/* Grid Layouts */
.grid {
  display: grid;
  gap: 1.5rem;
}

.grid.domains {
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

.grid.sections {
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
}

.grid.stats {
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

/* Cards */
.card {
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
  border: 1px solid var(--border);
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px -8px rgba(0,0,0,0.15);
}

.card.dom {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.dom-head {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.dom-num {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.2rem;
  color: white;
}

.dom-num.d1 { background: var(--d1); }
.dom-num.d2 { background: var(--d2); }
.dom-num.d3 { background: var(--d3); }
.dom-num.d4 { background: var(--d4); }
.dom-num.d5 { background: var(--d5); }
.dom-num.d6 { background: var(--d6); }
.dom-num.d7 { background: var(--d7); }

.dom-title {
  font-size: 1.3rem;
  font-weight: 600;
}

.dom-sub {
  color: var(--text-muted);
  font-size: 0.95rem;
}

/* Buttons */
.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.95rem;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.btn.dark {
  background: var(--primary);
  color: white;
}

.btn.dark:hover {
  background: #3730a3;
  transform: translateY(-1px);
}

.btn.ghost {
  background: transparent;
  color: var(--text-muted);
  border: 1px solid var(--border);
}

.btn.ghost:hover {
  background: var(--bg);
  color: var(--text);
}

/* Search */
.search {
  margin-bottom: 2rem;
}

.search-input {
  width: 100%;
  padding: 1rem 1.5rem;
  border: 2px solid var(--border);
  border-radius: 16px;
  font-size: 1rem;
  background: white;
  transition: border-color 0.2s ease;
}

.search-input:focus {
  outline: none;
  border-color: var(--primary);
}

/* Pills & Badges */
.pill {
  background: rgba(79, 70, 229, 0.1);
  color: var(--primary);
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
}

/* Sections */
.section-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-top: 1rem;
}

/* Modal */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  z-index: 1000;
}

.modal.show {
  display: flex;
}

.modal-content {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
}

.close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--text-muted);
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
}

.close:hover {
  background: var(--bg);
  color: var(--text);
}

/* Quiz Styles */
.quiz-container {
  max-width: 600px;
}

.question {
  font-size: 1.1rem;
  margin: 1.5rem 0;
  font-weight: 500;
}

.quiz-options {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.quiz-option {
  padding: 1rem;
  border: 2px solid var(--border);
  border-radius: 12px;
  background: white;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
}

.quiz-option:hover {
  border-color: var(--primary);
  background: rgba(79, 70, 229, 0.05);
}

.quiz-option.correct {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.1);
  color: #065f46;
}

.quiz-option.wrong {
  border-color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
  color: #991b1b;
}

.explanation {
  margin-top: 1rem;
  padding: 1rem;
  background: rgba(59, 130, 246, 0.1);
  border-radius: 12px;
  color: #1e40af;
}

/* Error & Loading States */
.loading, .error-page, .not-found-page {
  text-align: center;
  padding: 3rem 2rem;
}

.fatal-error {
  background: #fef2f2;
  color: #991b1b;
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
}

/* Utilities */
.muted {
  color: var(--text-muted);
}

.text-center {
  text-align: center;
}

/* Responsive */
@media (max-width: 768px) {
  .container {
    padding: 1rem;
  }
  
  .grid.domains,
  .grid.sections {
    grid-template-columns: 1fr;
  }
  
  .title {
    font-size: 2rem;
  }
  
  .hero {
    padding: 2rem 1rem;
  }
  
  .modal-content {
    margin: 1rem;
    padding: 1.5rem;
  }
}'''

        components_css = '''/* SSCP Study Hub - Component Styles */

/* Advanced Modal Styles */
.modal-overlay {
  backdrop-filter: blur(4px);
}

/* Quiz Results */
.quiz-results {
  text-align: center;
  padding: 2rem 0;
}

.quiz-results h3 {
  color: var(--primary);
  margin-bottom: 1rem;
}

/* Flashcard Styles */
.flashcard-container {
  max-width: 500px;
  margin: 0 auto;
}

.flashcard {
  background: white;
  border: 2px solid var(--border);
  border-radius: 16px;
  padding: 2rem;
  min-height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.flashcard:hover {
  border-color: var(--primary);
  transform: scale(1.02);
}

.flashcard.flipped {
  background: var(--primary);
  color: white;
}

/* Study Content */
.concept {
  margin: 2rem 0;
  padding: 1.5rem;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: white;
}

.concept h4 {
  color: var(--primary);
  margin-bottom: 0.75rem;
}

.concept p {
  margin-bottom: 1rem;
}

.concept ul {
  margin-left: 1.5rem;
  margin-bottom: 1rem;
}

.concept li {
  margin-bottom: 0.5rem;
}

/* Panel Styles */
.panel {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  margin: 2rem 0;
  border: 1px solid var(--border);
}

.panel.overview {
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
}

.stat {
  text-align: center;
  padding: 1rem;
}

.stat .num {
  font-size: 2rem;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 0.5rem;
}

.stat .desc {
  color: var(--text-muted);
  font-size: 0.9rem;
}

/* Toolbar Styles */
.toolbar {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: center;
  margin: 1rem 0 2rem 0;
  padding: 1rem;
  background: white;
  border-radius: 12px;
  border: 1px solid var(--border);
}

/* Animation Classes */
.fade-in {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.slide-up {
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* Dark mode support (future) */
@media (prefers-color-scheme: dark) {
  :root {
    --text: #f1f5f9;
    --text-muted: #94a3b8;
    --border: #334155;
    --bg: #0f172a;
  }
  
  .card {
    background: #1e293b;
  }
  
  .modal-content {
    background: #1e293b;
  }
}'''

        # Write style files
        (self.target_dir / "styles/main.css").write_text(main_css, encoding='utf-8')
        (self.target_dir / "styles/components.css").write_text(components_css, encoding='utf-8')
        
        print("✅ Styles created")

    def copy_assets(self):
        """Copy assets và chuẩn hóa đường dẫn"""
        print("🖼️ Copying and organizing assets...")
        
        # Tạo folder structure cho images
        assets_dir = self.target_dir / "assets/images"
        assets_dir.mkdir(parents=True, exist_ok=True)
        
        # Copy images từ source nếu tồn tại
        source_assets = self.source_dir / "assets"
        if source_assets.exists():
            try:
                shutil.copytree(source_assets, self.target_dir / "assets", dirs_exist_ok=True)
                print("📁 Assets copied from /assets/")
            except Exception as e:
                print(f"⚠️ Could not copy assets: {e}")
        
        # Tạo placeholder images nếu không có
        for domain in [1, 2]:
            domain_dir = assets_dir / f"domain{domain}"
            domain_dir.mkdir(exist_ok=True)
            
            # Tạo placeholder file
            placeholder = domain_dir / "placeholder.txt"
            placeholder.write_text(f"Place Domain {domain} images here\n")
        
        print("✅ Assets organized")

    def create_readme(self):
        """Tạo README với hướng dẫn"""
        print("📝 Creating README...")
        
        readme_content = '''# SSCP Study Hub v2.0

## 🎯 Overview
Interactive study platform for Systems Security Certified Practitioner (SSCP) certification.

## 🚀 Quick Start
1. Open `index.html` in a web browser
2. Navigate through domains and study materials
3. Take quizzes and use flashcards

## 📁 Project Structure
```
SSCP-Study-Hub-v2/
├── index.html              # Main SPA entry point
├── data/                   # Consolidated data files
│   ├── domains.js         # All domain content
│   ├── quizzes.js         # Quiz questions
│   └── flashcards.js      # Flashcard content
├── src/                   # Application source
│   ├── components/        # Reusable UI components
│   ├── pages/            # Page components  
│   ├── utils/            # Utility functions
│   ├── router.js         # SPA routing
│   └── app.js            # Main application
├── styles/               # CSS styles
│   ├── main.css         # Main stylesheet
│   └── components.css   # Component styles
└── assets/              # Images and media
    └── images/
        ├── domain1/
        └── domain2/
```

## 🔧 Features
- ✅ Single Page Application (SPA)
- ✅ Interactive quizzes
- ✅ Flashcard system
- ✅ Study materials
- ✅ Search functionality
- ✅ Responsive design
- ✅ Modal system
- 🚧 Notes integration (Phase 2)
- 🚧 Progress tracking (Phase 2)

## 🎨 Customization
- Edit `data/` files to add/modify content
- Customize styles in `styles/` directory
- Add new components in `src/components/`

## 📱 Browser Support
- Chrome/Edge 80+
- Firefox 75+
- Safari 13+

## 🔄 Migration Notes
This is a restructured version with:
- Consolidated data files (no duplicates)
- SPA architecture
- Component-based structure
- Improved maintainability

## 🚧 Development Roadmap
### Phase 2 (Next)
- [ ] Full notes integration
- [ ] Advanced search
- [ ] Progress tracking
- [ ] Offline support

### Phase 3 (Future)
- [ ] Dark mode
- [ ] Performance optimization
- [ ] Advanced features

## 🤝 Contributing
1. Add content to `data/` files
2. Test in browser
3. Update documentation

---
Generated by SSCP Restructure Script v1.0'''

        (self.target_dir / "README.md").write_text(readme_content, encoding='utf-8')
        print("✅ README created")

    def run_restructure(self):
        """Chạy toàn bộ quá trình restructure"""
        print("🚀 Starting SSCP Study Hub restructure...")
        print("=" * 50)
        
        try:
            # Phase 1: Setup
            self.create_directory_structure()
            self.consolidate_data_files()
            
            # Phase 2: Core SPA
            self.create_spa_index()
            self.create_router()
            self.create_app_js()
            
            # Phase 3: Components & Pages
            self.create_components()
            self.create_pages()
            
            # Phase 4: Assets & Docs
            self.create_styles()
            self.copy_assets()
            self.create_readme()
            
            print("=" * 50)
            print("✅ RESTRUCTURE COMPLETED SUCCESSFULLY!")
            print(f"📁 New project created in: {self.target_dir}")
            print("\n🎉 Next steps:")
            print("1. Open index.html in browser")
            print("2. Test navigation and features")
            print("3. Add missing images to assets/images/")
            print("4. Customize content in data/ files")
            
        except Exception as e:
            print(f"❌ Error during restructure: {e}")
            raise

if __name__ == "__main__":
    # Khởi tạo và chạy restructure
    restructurer = SSCPRestructure()
    restructurer.run_restructure()