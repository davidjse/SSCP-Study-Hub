/**
 * SSCP Study Hub - Dashboard Page Component
 */
window.DashboardPage = {
    render() {
        const container = createElement('div', { className: 'dashboard-container' });
        
        // Header
        const header = this.createHeader();
        container.appendChild(header);
        
        // Search
        const searchContainer = this.createSearchContainer();
        container.appendChild(searchContainer);
        
        // Domains grid
        const domainsGrid = this.createDomainsGrid();
        container.appendChild(domainsGrid);
        
        // Overview panel
        const overviewPanel = this.createOverviewPanel();
        container.appendChild(overviewPanel);
        
        return container;
    },

    createHeader() {
        return createElement('div', { className: 'header' }, [
            createElement('h1', { className: 'title' }, ['SSCP Study Hub']),
            createElement('p', { className: 'subtitle' }, [
                'Systems Security Certified Practitioner - Complete Interactive Learning Path'
            ])
        ]);
    },

    createSearchContainer() {
        return createElement('div', { className: 'search-container' }, [
            createElement('input', {
                className: 'search-input',
                placeholder: 'Search domains, topics, or concepts...',
                id: 'domainSearch',
                oninput: SSCPApp.utils.debounce((e) => this.filterDomains(e.target.value), 300)
            })
        ]);
    },

    createDomainsGrid() {
        const grid = createElement('div', { 
            className: 'domains-grid',
            id: 'domainsGrid' 
        });
        
        this.renderDomainCards(grid);
        return grid;
    },

    renderDomainCards(container) {
        const domains = this.getDomainData();
        
        domains.forEach(domain => {
            const card = this.createDomainCard(domain);
            container.appendChild(card);
        });
        
        // Add SSCP Notes card
        const notesCard = this.createNotesCard();
        container.appendChild(notesCard);
    },

    getDomainData() {
        return [
            {
                id: 1,
                title: 'Security Concepts & Practices',
                description: 'Foundation of Information Security - Ethics, CIA Triad, Controls',
                available: true,
                color: '#3b82f6'
            },
            {
                id: 2,
                title: 'Access Controls',
                description: 'Identity, Trust & Access Models - Authentication, Authorization',
                available: true,
                color: '#e11d48'
            },
            {
                id: 3,
                title: 'Incident Response & Recovery',
                description: 'Detection, Analysis, Containment, Recovery Procedures',
                available: false,
                color: '#059669'
            },
            {
                id: 4,
                title: 'Cryptography',
                description: 'Encryption, Hashing, Digital Signatures, PKI',
                available: false,
                color: '#f59e0b'
            },
            {
                id: 5,
                title: 'Malicious Attacks & Vulnerabilities',
                description: 'Threat Landscape, Attack Vectors, Vulnerability Management',
                available: false,
                color: '#dc2626'
            },
            {
                id: 6,
                title: 'Systems & Application Security',
                description: 'Secure Development, Hardening, Configuration Management',
                available: false,
                color: '#0891b2'
            },
            {
                id: 7,
                title: 'Networks & Communications',
                description: 'Network Security, Protocols, Monitoring, Architecture',
                available: false,
                color: '#7c3aed'
            }
        ];
    },

    createDomainCard(domain) {
        const isCompleted = this.isDomainCompleted(domain.id);
        const progress = this.getDomainProgress(domain.id);
        
        const card = createElement('div', { 
            className: `domain-card domain-${domain.id} ${isCompleted ? 'completed' : ''}`,
            style: `--domain-color: ${domain.color}`,
            onclick: domain.available ? () => SSCPRouter.goToDomain(domain.id) : null
        });

        // Card content
        const cardContent = [
            // Header
            createElement('div', { className: 'domain-header' }, [
                createElement('div', { className: 'domain-number' }, [domain.id.toString()]),
                createElement('h3', { className: 'domain-title' }, [domain.title])
            ]),
            
            // Description
            createElement('p', { className: 'domain-description' }, [domain.description]),
            
            // Progress bar (if available and has progress)
            ...(domain.available && progress.total > 0 ? [this.createProgressBar(progress)] : []),
            
            // Button
            createElement('button', {
                className: `domain-button ${!domain.available ? 'disabled' : ''}`,
                disabled: !domain.available
            }, [
                domain.available ? 
                    (isCompleted ? '✓ Completed' : 'View Details') : 
                    'Coming Soon'
            ])
        ];

        // Completion badge
        if (isCompleted) {
            card.appendChild(
                createElement('div', { className: 'completion-badge' }, ['✓'])
            );
        }

        cardContent.forEach(element => card.appendChild(element));
        return card;
    },

    createNotesCard() {
        const notesCount = this.getNotesCount();
        
        return createElement('div', { 
            className: 'domain-card notes-card',
            style: '--domain-color: #3b82f6',
            onclick: () => SSCPRouter.goToNotes()
        }, [
            createElement('div', { className: 'domain-header' }, [
                createElement('div', { className: 'domain-number' }, ['📝']),
                createElement('h3', { className: 'domain-title' }, ['SSCP Notes'])
            ]),
            createElement('p', { className: 'domain-description' }, [
                'Personal notes by domain with rich text editor and image support'
            ]),
            ...(notesCount > 0 ? [
                createElement('div', { className: 'notes-stats' }, [
                    createElement('span', { className: 'notes-count' }, [`${notesCount} notes`])
                ])
            ] : []),
            createElement('button', { className: 'domain-button' }, ['Open Notes'])
        ]);
    },

    createProgressBar(progress) {
        const percentage = Math.round((progress.completed / progress.total) * 100);
        
        return createElement('div', { className: 'progress-container' }, [
            createElement('div', { className: 'progress-bar' }, [
                createElement('div', { 
                    className: 'progress-fill',
                    style: `width: ${percentage}%`
                })
            ]),
            createElement('div', { className: 'progress-text' }, [
                `${progress.completed}/${progress.total} sections completed`
            ])
        ]);
    },

    createOverviewPanel() {
        const stats = this.getOverallStats();
        
        return createElement('div', { className: 'overview-panel' }, [
            createElement('h3', { className: 'overview-title' }, ['🎯 SSCP Certification Overview']),
            createElement('p', { className: 'overview-description' }, [
                'Systems Security Certified Practitioner - Hands-on cybersecurity skills for IT professionals'
            ]),
            createElement('div', { className: 'stats-grid' }, [
                createElement('div', { className: 'stat-item' }, [
                    createElement('div', { className: 'stat-number' }, ['7']),
                    createElement('div', { className: 'stat-label' }, ['Comprehensive Domains'])
                ]),
                createElement('div', { className: 'stat-item' }, [
                    createElement('div', { className: 'stat-number' }, ['125']),
                    createElement('div', { className: 'stat-label' }, ['Exam Questions'])
                ]),
                createElement('div', { className: 'stat-item' }, [
                    createElement('div', { className: 'stat-number' }, ['3']),
                    createElement('div', { className: 'stat-label' }, ['Hours Exam Time'])
                ]),
                createElement('div', { className: 'stat-item' }, [
                    createElement('div', { className: 'stat-number' }, ['700']),
                    createElement('div', { className: 'stat-label' }, ['Passing Score'])
                ])
            ]),
            
            // User progress overview
            ...(stats.totalProgress > 0 ? [this.createUserProgressOverview(stats)] : [])
        ]);
    },

    createUserProgressOverview(stats) {
        const overallPercentage = Math.round((stats.completedSections / stats.totalSections) * 100);
        
        return createElement('div', { className: 'user-progress-overview' }, [
            createElement('h4', {}, ['📊 Your Progress']),
            createElement('div', { className: 'overall-progress' }, [
                createElement('div', { className: 'progress-circle' }, [
                    createElement('div', { className: 'progress-text' }, [`${overallPercentage}%`])
                ]),
                createElement('div', { className: 'progress-details' }, [
                    createElement('div', {}, [`${stats.completedSections} of ${stats.totalSections} sections completed`]),
                    createElement('div', {}, [`${stats.quizzesTaken} quizzes taken`]),
                    createElement('div', {}, [`Average score: ${stats.averageScore}%`])
                ])
            ])
        ]);
    },

    // Data helpers
    isDomainCompleted(domainId) {
        const domain = SSCPState.data.getDomain(domainId);
        if (!domain || !domain.sections) return false;
        
        return domain.sections.every(section => 
            SSCPState.progress.isSectionCompleted(domainId, section.id)
        );
    },

    getDomainProgress(domainId) {
        const domain = SSCPState.data.getDomain(domainId);
        if (!domain || !domain.sections) {
            return { completed: 0, total: 0 };
        }
        
        const completed = domain.sections.filter(section =>
            SSCPState.progress.isSectionCompleted(domainId, section.id)
        ).length;
        
        return {
            completed,
            total: domain.sections.length
        };
    },

    getNotesCount() {
        try {
            const notes = JSON.parse(localStorage.getItem('sscp-notes') || '{}');
            return Object.keys(notes).length;
        } catch {
            return 0;
        }
    },

    getOverallStats() {
        const domains = [1, 2]; // Only available domains for now
        let totalSections = 0;
        let completedSections = 0;
        let quizzesTaken = 0;
        let totalQuizScore = 0;
        let quizCount = 0;
        
        domains.forEach(domainId => {
            const domain = SSCPState.data.getDomain(domainId);
            if (domain && domain.sections) {
                totalSections += domain.sections.length;
                
                domain.sections.forEach(section => {
                    if (SSCPState.progress.isSectionCompleted(domainId, section.id)) {
                        completedSections++;
                    }
                    
                    const quizScore = SSCPState.progress.getQuizScore(domainId, section.id);
                    if (quizScore) {
                        quizzesTaken++;
                        totalQuizScore += quizScore.percentage;
                        quizCount++;
                    }
                });
            }
        });
        
        return {
            totalSections,
            completedSections,
            quizzesTaken,
            averageScore: quizCount > 0 ? Math.round(totalQuizScore / quizCount) : 0,
            totalProgress: completedSections
        };
    },

    // Search functionality
    filterDomains(query) {
        const cards = document.querySelectorAll('.domain-card');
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
        
        // Show "no results" message if needed
        this.toggleNoResultsMessage(query);
    },

    toggleNoResultsMessage(query) {
        const grid = document.getElementById('domainsGrid');
        if (!grid) return;
        
        const existingMessage = grid.querySelector('.no-results');
        
        if (!query.trim()) {
            if (existingMessage) existingMessage.remove();
            return;
        }
        
        const visibleCards = Array.from(grid.querySelectorAll('.domain-card'))
            .filter(card => card.style.display !== 'none');
        
        if (visibleCards.length === 0 && !existingMessage) {
            const noResults = createElement('div', { className: 'no-results' }, [
                createElement('p', {}, [`No domains found matching "${query}"`]),
                createElement('button', {
                    className: 'btn btn-secondary',
                    onclick: () => {
                        document.getElementById('domainSearch').value = '';
                        this.filterDomains('');
                    }
                }, ['Clear Search'])
            ]);
            grid.appendChild(noResults);
        } else if (visibleCards.length > 0 && existingMessage) {
            existingMessage.remove();
        }
    },

    // Refresh data when returning to dashboard
    refresh() {
        const grid = document.getElementById('domainsGrid');
        if (grid) {
            grid.innerHTML = '';
            this.renderDomainCards(grid);
        }
    }
};