/**
 * SSCP Study Hub - Main Application Controller
 */
window.SSCPApp = {
    version: '2.0.0',
    
    init() {
        console.log(`🚀 SSCP Study Hub v${this.version} initializing...`);
        
        try {
            // Wait for all dependencies
            this.waitForDependencies(() => {
                this.start();
            });
        } catch (error) {
            console.error('❌ Failed to initialize:', error);
            this.showError('Failed to load application');
        }
    },

    waitForDependencies(callback) {
        const requiredObjects = [
            'SSCPState', 'SSCPRouter', 'DashboardPage', 'DomainPage',
            'Modal', 'Quiz', 'Flashcards', 'Notes'
        ];
        
        let attempts = 0;
        const maxAttempts = 50; // 5 seconds max
        
        const checkDependencies = () => {
            const missing = requiredObjects.filter(obj => typeof window[obj] === 'undefined');
            
            if (missing.length === 0) {
                callback();
                return;
            }
            
            attempts++;
            if (attempts >= maxAttempts) {
                console.warn('⚠️ Some dependencies not loaded:', missing);
                callback(); // Continue anyway
                return;
            }
            
            setTimeout(checkDependencies, 100);
        };
        
        checkDependencies();
    },

    start() {
        try {
            // Initialize core systems
            this.initializeState();
            this.initializeRouter();
            this.setupGlobalHandlers();
            this.setupBackButton();
            
            console.log('✅ SSCP Study Hub initialized successfully');
            
            // Start routing
            if (typeof SSCPRouter !== 'undefined') {
                SSCPRouter.init();
            }
        } catch (error) {
            console.error('❌ Startup error:', error);
            this.showError('Application startup failed');
        }
    },

    initializeState() {
        if (typeof SSCPState !== 'undefined') {
            SSCPState.init();
        }
    },

    initializeRouter() {
        // Router will be initialized after all pages are loaded
    },

    setupGlobalHandlers() {
        // Global error handling
        window.addEventListener('error', (event) => {
            console.error('Global error:', event.error);
        });
        
        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled promise rejection:', event.reason);
        });

        // Loading state management
        this.setupLoadingSystem();
    },

    setupLoadingSystem() {
        window.showLoading = () => {
            const spinner = document.getElementById('loadingSpinner');
            if (spinner) {
                spinner.classList.add('show');
            }
        };

        window.hideLoading = () => {
            const spinner = document.getElementById('loadingSpinner');
            if (spinner) {
                spinner.classList.remove('show');
            }
        };
    },

    setupBackButton() {
        const backButton = document.getElementById('backButton');
        if (backButton) {
            backButton.addEventListener('click', () => {
                if (typeof SSCPRouter !== 'undefined') {
                    SSCPRouter.navigateTo('dashboard');
                }
            });
        }
    },

    showError(message) {
        const app = document.getElementById('app');
        if (app) {
            app.innerHTML = `
                <div class="error-page">
                    <h2>Application Error</h2>
                    <p>${message}</p>
                    <button onclick="location.reload()" class="btn btn-primary">
                        Reload Application
                    </button>
                </div>
            `;
        }
    },

    // Utility functions
    utils: {
        createElement(tag, attributes = {}, children = []) {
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
        },

        escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        },

        debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        }
    }
};

// Make createElement globally available
window.createElement = SSCPApp.utils.createElement;