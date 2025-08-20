/**
 * SSCP Study Hub - Centralized State Management
 */
window.SSCPState = {
    // Application state
    state: {
        currentPage: 'dashboard',
        currentDomain: null,
        currentSection: null,
        isLoading: false,
        searchQuery: '',
        
        // User progress (stored in localStorage)
        userProgress: {
            completedSections: [],
            quizScores: {},
            studyTime: {},
            lastVisited: null
        },
        
        // Data cache
        loadedDomains: {},
        loadedQuizzes: {},
        loadedFlashcards: {},
        
        // UI state
        modal: {
            isOpen: false,
            content: null,
            type: null
        }
    },

    // Event listeners for state changes
    listeners: {},

    init() {
        console.log('📊 Initializing State Management...');
        
        this.loadUserProgress();
        this.setupStorageListener();
        
        console.log('✅ State initialized');
    },

    // Get state value
    get(path) {
        const keys = path.split('.');
        let value = this.state;
        
        for (const key of keys) {
            if (value && typeof value === 'object' && key in value) {
                value = value[key];
            } else {
                return undefined;
            }
        }
        
        return value;
    },

    // Set state value and trigger listeners
    set(path, value) {
        const keys = path.split('.');
        const lastKey = keys.pop();
        let target = this.state;
        
        // Navigate to parent object
        for (const key of keys) {
            if (!target[key] || typeof target[key] !== 'object') {
                target[key] = {};
            }
            target = target[key];
        }
        
        // Set value
        const oldValue = target[lastKey];
        target[lastKey] = value;
        
        // Trigger listeners
        this.notifyListeners(path, value, oldValue);
        
        // Auto-save user progress
        if (path.startsWith('userProgress')) {
            this.saveUserProgress();
        }
    },

    // Subscribe to state changes
    subscribe(path, callback) {
        if (!this.listeners[path]) {
            this.listeners[path] = [];
        }
        this.listeners[path].push(callback);
        
        // Return unsubscribe function
        return () => {
            this.listeners[path] = this.listeners[path].filter(cb => cb !== callback);
        };
    },

    // Notify listeners of state changes
    notifyListeners(path, newValue, oldValue) {
        // Exact path listeners
        if (this.listeners[path]) {
            this.listeners[path].forEach(callback => {
                try {
                    callback(newValue, oldValue, path);
                } catch (error) {
                    console.error('State listener error:', error);
                }
            });
        }
        
        // Parent path listeners (for nested updates)
        const pathParts = path.split('.');
        for (let i = pathParts.length - 1; i > 0; i--) {
            const parentPath = pathParts.slice(0, i).join('.');
            if (this.listeners[parentPath]) {
                this.listeners[parentPath].forEach(callback => {
                    try {
                        callback(this.get(parentPath), undefined, parentPath);
                    } catch (error) {
                        console.error('Parent state listener error:', error);
                    }
                });
            }
        }
    },

    // Navigation helpers
    navigation: {
        setCurrentPage(page) {
            SSCPState.set('currentPage', page);
            SSCPState.updateBackButton();
        },

        setCurrentDomain(domainId) {
            SSCPState.set('currentDomain', domainId);
            SSCPState.set('currentSection', null);
        },

        setCurrentSection(sectionId) {
            SSCPState.set('currentSection', sectionId);
        }
    },

    // Update back button visibility
    updateBackButton() {
        const backButton = document.getElementById('backButton');
        if (backButton) {
            const shouldShow = this.get('currentPage') !== 'dashboard';
            if (shouldShow) {
                backButton.classList.add('show');
            } else {
                backButton.classList.remove('show');
            }
        }
    },

    // Progress tracking
    progress: {
        markSectionCompleted(domainId, sectionId) {
            const completedSections = SSCPState.get('userProgress.completedSections') || [];
            const key = `${domainId}-${sectionId}`;
            
            if (!completedSections.includes(key)) {
                completedSections.push(key);
                SSCPState.set('userProgress.completedSections', completedSections);
            }
        },

        isSectionCompleted(domainId, sectionId) {
            const completedSections = SSCPState.get('userProgress.completedSections') || [];
            const key = `${domainId}-${sectionId}`;
            return completedSections.includes(key);
        },

        saveQuizScore(domainId, sectionId, score, total) {
            const quizScores = SSCPState.get('userProgress.quizScores') || {};
            const key = `${domainId}-${sectionId}`;
            
            quizScores[key] = {
                score,
                total,
                percentage: Math.round((score / total) * 100),
                timestamp: Date.now()
            };
            
            SSCPState.set('userProgress.quizScores', quizScores);
        },

        getQuizScore(domainId, sectionId) {
            const quizScores = SSCPState.get('userProgress.quizScores') || {};
            const key = `${domainId}-${sectionId}`;
            return quizScores[key] || null;
        }
    },

    // Data loading helpers
    data: {
        getDomain(domainId) {
            // Check cache first
            const cached = SSCPState.get(`loadedDomains.${domainId}`);
            if (cached) return cached;
            
            // Get from global data
            if (typeof window.sscpData !== 'undefined') {
                const domain = window.sscpData[`domain${domainId}`];
                if (domain) {
                    SSCPState.set(`loadedDomains.${domainId}`, domain);
                    return domain;
                }
            }
            
            return null;
        },

        getQuizzes(domainId) {
            // Check cache first
            const cached = SSCPState.get(`loadedQuizzes.${domainId}`);
            if (cached) return cached;
            
            // Get from global data
            const quizData = domainId === 1 ? window.d1Quiz : 
                           domainId === 2 ? window.d2Quiz : null;
            
            if (quizData) {
                SSCPState.set(`loadedQuizzes.${domainId}`, quizData);
                return quizData;
            }
            
            return {};
        },

        getFlashcards(domainId) {
            // Check cache first
            const cached = SSCPState.get(`loadedFlashcards.${domainId}`);
            if (cached) return cached;
            
            // Get from global data
            const cardData = domainId === 1 ? window.d1Cards : 
                           domainId === 2 ? window.d2Cards : null;
            
            if (cardData) {
                SSCPState.set(`loadedFlashcards.${domainId}`, cardData);
                return cardData;
            }
            
            return {};
        }
    },

    // Local storage management
    loadUserProgress() {
        try {
            const stored = localStorage.getItem('sscp-user-progress');
            if (stored) {
                const progress = JSON.parse(stored);
                this.set('userProgress', { ...this.state.userProgress, ...progress });
            }
        } catch (error) {
            console.warn('Failed to load user progress:', error);
        }
    },

    saveUserProgress() {
        try {
            const progress = this.get('userProgress');
            localStorage.setItem('sscp-user-progress', JSON.stringify(progress));
        } catch (error) {
            console.warn('Failed to save user progress:', error);
        }
    },

    setupStorageListener() {
        // Listen for storage changes from other tabs
        window.addEventListener('storage', (e) => {
            if (e.key === 'sscp-user-progress' && e.newValue) {
                try {
                    const progress = JSON.parse(e.newValue);
                    this.set('userProgress', { ...this.state.userProgress, ...progress });
                } catch (error) {
                    console.warn('Failed to sync progress from other tab:', error);
                }
            }
        });
    },

    // Debug helpers
    debug: {
        logState() {
            console.log('Current State:', SSCPState.state);
        },

        clearProgress() {
            SSCPState.set('userProgress', {
                completedSections: [],
                quizScores: {},
                studyTime: {},
                lastVisited: null
            });
            console.log('Progress cleared');
        },

        exportProgress() {
            const progress = SSCPState.get('userProgress');
            const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'sscp-progress.json';
            a.click();
            URL.revokeObjectURL(url);
        }
    }
};