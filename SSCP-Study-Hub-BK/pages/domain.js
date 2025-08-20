/**
 * SSCP Study Hub - Domain Detail Page Component (Tested & Fixed)
 */
window.DomainPage = {
    render(domainId) {
        const domain = SSCPState.data.getDomain(domainId);
        
        if (!domain) {
            return this.renderNotFound(domainId);
        }

        SSCPState.navigation.setCurrentDomain(domainId);
        
        const container = createElement('div', { className: 'domain-container' });
        
        // Set domain color CSS variable
        const domainColor = this.getDomainColor(domainId);
        container.style.setProperty('--page-accent', domainColor);
        
        // Search container
        const searchContainer = this.createSearchContainer();
        container.appendChild(searchContainer);
        
        // Header
        const header = this.createHeader(domain, domainId);
        container.appendChild(header);
        
        // Sections grid
        const sectionsGrid = this.createSectionsGrid(domain, domainId);
        container.appendChild(sectionsGrid);
        
        // Key takeaways panel (FIXED)
        const takeawaysPanel = this.createTakeawaysPanel(domain, domainId);
        container.appendChild(takeawaysPanel);
        
        return container;
    },

    renderNotFound(domainId) {
        return createElement('div', { className: 'domain-not-found' }, [
            createElement('h2', {}, ['Domain Not Found']),
            createElement('p', {}, [`Domain ${domainId} could not be found or is not available yet.`]),
            createElement('button', {
                className: 'btn btn-primary',
                onclick: () => SSCPRouter.goToDashboard()
            }, ['← Back to Dashboard'])
        ]);
    },

    createSearchContainer() {
        return createElement('div', { className: 'search' }, [
            createElement('input', {
                className: 'search-input',
                id: 'sectionSearch',
                placeholder: 'Search sections and topics...',
                oninput: SSCPApp.utils.debounce((e) => this.filterSections(e.target.value), 300)
            })
        ]);
    },

    createHeader(domain, domainId) {
        const progress = this.getDomainProgress(domain, domainId);
        const progressPercent = domain.sections && domain.sections.length > 0 
            ? Math.round((progress.completed / domain.sections.length) * 100) 
            : 0;

        return createElement('header', { 
            className: 'hero',
            style: `background: linear-gradient(135deg, var(--page-accent)22, var(--page-accent)44);`
        }, [
            createElement('div', { className: 'hero-content' }, [
                createElement('h2', { 
                    className: 'domain-title',
                    style: `color: var(--page-accent);`
                }, [domain.title]),
                createElement('p', { className: 'domain-subtitle' }, [domain.subtitle]),
                
                // Progress indicator
                ...(progress.completed > 0 ? [
                    createElement('div', { className: 'domain-progress' }, [
                        createElement('div', { className: 'progress-bar' }, [
                            createElement('div', { 
                                className: 'progress-fill',
                                style: `width: ${progressPercent}%; background: var(--page-accent);`
                            })
                        ]),
                        createElement('div', { className: 'progress-text' }, [
                            `${progress.completed} of ${domain.sections.length} sections completed (${progressPercent}%)`
                        ])
                    ])
                ] : [])
            ])
        ]);
    },

    createSectionsGrid(domain, domainId) {
        const grid = createElement('section', { 
            className: `grid sections domain-${domainId}`,
            id: 'sectionsGrid'
        });
        
        if (!domain.sections || domain.sections.length === 0) {
            grid.appendChild(
                createElement('div', { className: 'no-sections' }, [
                    createElement('p', {}, ['No sections available for this domain yet.'])
                ])
            );
            return grid;
        }
        
        domain.sections.forEach(section => {
            const sectionCard = this.createSectionCard(section, domainId);
            grid.appendChild(sectionCard);
        });
        
        return grid;
    },

    createSectionCard(section, domainId) {
        const isCompleted = SSCPState.progress.isSectionCompleted(domainId, section.id);
        const quizScore = SSCPState.progress.getQuizScore(domainId, section.id);
        
        const card = createElement('article', { 
            className: `card section ${isCompleted ? 'completed' : ''}` 
        });
        
        // Section header
        const header = createElement('div', { className: 'section-header' }, [
            createElement('span', { 
                className: 'pill',
                style: `background: var(--page-accent); color: white;`
            }, [section.id]),
            createElement('h3', { className: 'section-title' }, [section.title]),
            ...(isCompleted ? [
                createElement('div', { className: 'completion-badge' }, ['✓'])
            ] : [])
        ]);
        
        // Description
        const description = createElement('p', { className: 'section-description muted' }, [
            section.description
        ]);
        
        // Topics preview
        let topicsPreview = null;
        if (section.topics && section.topics.length > 0) {
            const topicsToShow = section.topics.slice(0, 4);
            topicsPreview = createElement('ul', { className: 'topics-preview' }, 
                topicsToShow.map(topic => 
                    createElement('li', {}, [topic])
                )
            );
            
            if (section.topics.length > 4) {
                topicsPreview.appendChild(
                    createElement('li', { className: 'topics-more' }, [
                        `+${section.topics.length - 4} more topics`
                    ])
                );
            }
        }
        
        // Quiz score indicator
        let scoreIndicator = null;
        if (quizScore) {
            const scoreClass = quizScore.percentage >= 80 ? 'excellent' : 
                             quizScore.percentage >= 70 ? 'good' : 'needs-review';
            
            scoreIndicator = createElement('div', { className: `score-indicator ${scoreClass}` }, [
                createElement('span', { className: 'score-text' }, [
                    `Quiz: ${quizScore.score}/${quizScore.total} (${quizScore.percentage}%)`
                ])
            ]);
        }
        
        // Actions
        const actions = createElement('div', { className: 'actions' }, [
            createElement('button', {
                className: 'btn btn-primary',
                onclick: () => this.openStudy(section)
            }, ['📘 Study']),
            createElement('button', {
                className: 'btn btn-secondary', 
                onclick: () => this.openQuiz(section.id, domainId)
            }, ['🧠 Quiz']),
            createElement('button', {
                className: 'btn btn-secondary',
                onclick: () => this.openFlashcards(section.id, domainId)
            }, ['🗂️ Flashcards'])
        ]);
        
        // Assemble card
        card.appendChild(header);
        card.appendChild(description);
        if (topicsPreview) card.appendChild(topicsPreview);
        if (scoreIndicator) card.appendChild(scoreIndicator);
        card.appendChild(actions);
        
        return card;
    },

    createTakeawaysPanel(domain, domainId) {
        const takeaways = this.getDomainTakeaways(domainId);
        
        // FIXED: Proper container wrapper + styling
        return createElement('div', { className: 'container' }, [
            createElement('section', { 
                className: 'panel overview bottom',
                style: 'margin: 3rem auto; max-width: 1200px; padding: 2rem; background: linear-gradient(135deg, var(--bg-secondary), var(--bg-card)); border-radius: 12px; border: 1px solid var(--border);'
            }, [
                createElement('h3', { 
                    style: 'text-align: center; font-size: 1.8rem; margin-bottom: 1rem; color: var(--text-primary);'
                }, [`🎯 Domain ${domainId} Key Takeaways`]),
                createElement('p', { 
                    style: 'text-align: center; color: var(--text-secondary); margin-bottom: 2rem; font-size: 1.1rem;'
                }, [takeaways.description]),
                createElement('div', { 
                    className: 'grid stats',
                    style: 'display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem;'
                }, 
                    takeaways.points.map(point => 
                        createElement('div', { 
                            className: 'stat',
                            style: 'text-align: center; padding: 1.5rem; background: var(--bg-primary); border-radius: 12px; border: 1px solid var(--border);'
                        }, [
                            createElement('div', { 
                                className: 'num',
                                style: 'font-size: 2.5rem; font-weight: 800; color: var(--d3-color); margin-bottom: 0.5rem;'
                            }, [point.icon]),
                            createElement('div', { 
                                className: 'desc',
                                style: 'color: var(--text-secondary); font-weight: 500;'
                            }, [point.text])
                        ])
                    )
                )
            ])
        ]);
    },

    // Action handlers
    openStudy(section) {
        Modal.showStudy(section);
        
        // Mark section as visited/studied
        setTimeout(() => {
            const domainId = SSCPState.get('currentDomain');
            if (domainId) {
                SSCPState.progress.markSectionCompleted(domainId, section.id);
            }
        }, 5000); // Mark completed after 5 seconds of study
    },

    openQuiz(sectionId, domainId) {
        Modal.showQuiz(sectionId, domainId);
    },

    openFlashcards(sectionId, domainId) {
        Modal.showFlashcards(sectionId, domainId);
    },

    // Search functionality
    filterSections(query) {
        const cards = document.querySelectorAll('.card.section');
        const searchTerm = query.toLowerCase().trim();
        
        cards.forEach(card => {
            if (!searchTerm) {
                card.style.display = 'flex';
                return;
            }
            
            const text = card.textContent.toLowerCase();
            const matches = text.includes(searchTerm);
            card.style.display = matches ? 'flex' : 'none';
        });
        
        this.toggleNoResultsMessage(query);
    },

    toggleNoResultsMessage(query) {
        const grid = document.getElementById('sectionsGrid');
        if (!grid) return;
        
        const existingMessage = grid.querySelector('.no-results');
        
        if (!query.trim()) {
            if (existingMessage) existingMessage.remove();
            return;
        }
        
        const visibleCards = Array.from(grid.querySelectorAll('.card.section'))
            .filter(card => card.style.display !== 'none');
        
        if (visibleCards.length === 0 && !existingMessage) {
            const noResults = createElement('div', { className: 'no-results' }, [
                createElement('p', {}, [`No sections found matching "${query}"`]),
                createElement('button', {
                    className: 'btn btn-secondary',
                    onclick: () => {
                        document.getElementById('sectionSearch').value = '';
                        this.filterSections('');
                    }
                }, ['Clear Search'])
            ]);
            grid.appendChild(noResults);
        } else if (visibleCards.length > 0 && existingMessage) {
            existingMessage.remove();
        }
    },

    // Helper methods
    getDomainColor(domainId) {
        const colors = {
            1: '#3b82f6', // Blue
            2: '#e11d48', // Rose
            3: '#059669', // Emerald
            4: '#f59e0b', // Amber
            5: '#dc2626', // Red
            6: '#0891b2', // Cyan
            7: '#7c3aed'  // Purple
        };
        return colors[domainId] || '#6b7280';
    },

    getDomainProgress(domain, domainId) {
        if (!domain.sections) return { completed: 0, total: 0 };
        
        const completed = domain.sections.filter(section =>
            SSCPState.progress.isSectionCompleted(domainId, section.id)
        ).length;
        
        return {
            completed,
            total: domain.sections.length
        };
    },

    getDomainTakeaways(domainId) {
        const takeaways = {
            1: {
                description: 'Information Security exists to support organizations in achieving their goals by protecting vital information assets',
                points: [
                    { icon: '🏛️', text: 'Canon 1 takes precedence - Society first' },
                    { icon: '🔒', text: 'CIA: Confidentiality • Integrity • Availability' },
                    { icon: '⚖️', text: 'Due Care vs Diligence: Action vs Verification' },
                    { icon: '🛡️', text: 'Layered Defense: multiple security controls' }
                ]
            },
            2: {
                description: 'Control who gets in, what they can do, and when — using strong authentication, sound trust models, and well-governed access.',
                points: [
                    { icon: '🧩', text: 'IAAA & IAM life cycle: Identification → Authentication → Authorization → Accounting' },
                    { icon: '🔑', text: 'Auth methods: MFA (TOTP/tokens/biometrics), SSO (Kerberos, ADFS, OIDC)' },
                    { icon: '🏷️', text: 'Models: MAC • DAC • RBAC • ABAC (+ RuBAC, Risk-based)' },
                    { icon: '🧭', text: 'Zero Trust: verify explicitly, least privilege, continuous evaluation' }
                ]
            },
            3: {
                description: 'Systematic approach to detecting, analyzing, containing, and recovering from security incidents.',
                points: [
                    { icon: '🚨', text: 'Incident Response Lifecycle: Prepare → Detect → Contain → Eradicate → Recover' },
                    { icon: '🔍', text: 'Digital Forensics: Evidence collection and analysis' },
                    { icon: '📋', text: 'Business Continuity: RTO/RPO planning and testing' },
                    { icon: '🏥', text: 'Disaster Recovery: Backup strategies and recovery procedures' }
                ]
            },
            4: {
                description: 'Mathematical techniques to secure data through encryption, hashing, and digital signatures.',
                points: [
                    { icon: '🔐', text: 'Symmetric vs Asymmetric encryption algorithms' },
                    { icon: '🏗️', text: 'Public Key Infrastructure (PKI) and Certificate Management' },
                    { icon: '🔗', text: 'Hash functions and digital signatures for integrity' },
                    { icon: '🛡️', text: 'Key management and cryptographic protocols' }
                ]
            },
            5: {
                description: 'Understanding threat landscape, attack vectors, and vulnerability management practices.',
                points: [
                    { icon: '🦠', text: 'Malware types: Viruses, worms, trojans, ransomware' },
                    { icon: '🎯', text: 'Attack vectors: Social engineering, network, application' },
                    { icon: '🔍', text: 'Vulnerability assessment and penetration testing' },
                    { icon: '🛡️', text: 'Threat intelligence and incident indicators' }
                ]
            },
            6: {
                description: 'Securing systems and applications through secure development and configuration management.',
                points: [
                    { icon: '💻', text: 'Secure Software Development Lifecycle (SDLC)' },
                    { icon: '🔧', text: 'System hardening and configuration baselines' },
                    { icon: '🔍', text: 'Application security testing and code review' },
                    { icon: '📦', text: 'Patch management and change control' }
                ]
            },
            7: {
                description: 'Network security architecture, protocols, and monitoring for secure communications.',
                points: [
                    { icon: '🌐', text: 'Network architecture and segmentation strategies' },
                    { icon: '🔒', text: 'Secure protocols: TLS/SSL, IPSec, VPN technologies' },
                    { icon: '📊', text: 'Network monitoring and intrusion detection systems' },
                    { icon: '🚪', text: 'Firewalls, proxies, and network access control' }
                ]
            }
        };
        
        return takeaways[domainId] || {
            description: 'Content coming soon for this domain.',
            points: []
        };
    }
};