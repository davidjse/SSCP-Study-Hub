/**
 * SSCP Study Hub - Navigation System
 */
window.SSCPRouter = {
    routes: {
        'dashboard': () => SSCPRouter.renderPage(() => DashboardPage.render()),
        'domain1': () => SSCPRouter.renderPage(() => DomainController.render(1)),
        'domain2': () => SSCPRouter.renderPage(() => DomainController.render(2)),
        'domain3': () => SSCPRouter.renderPage(() => DomainController.render(3)),
        'domain4': () => SSCPRouter.renderPage(() => DomainController.render(4)),
        'domain5': () => SSCPRouter.renderPage(() => DomainController.render(5)),
        'domain6': () => SSCPRouter.renderPage(() => DomainController.render(6)),
        'domain7': () => SSCPRouter.renderPage(() => DomainController.render(7)),
        'notes': () => SSCPRouter.renderPage(() => Notes.render())
    },

    currentRoute: null,
    appContainer: null,

    init() {
        console.log('🧭 Initializing Router...');
        
        this.appContainer = document.getElementById('app');
        
        if (!this.appContainer) {
            console.error('App container not found');
            return;
        }

        // Handle browser back/forward
        window.addEventListener('popstate', () => this.handleRoute());
        
        // Handle hash changes
        window.addEventListener('hashchange', () => this.handleRoute());
        
        // Handle initial route
        this.handleRoute();
        
        console.log('✅ Router initialized');
    },

    navigateTo(route, updateHistory = true) {
        if (SSCPState.get('isLoading')) {
            console.log('Navigation blocked - loading in progress');
            return;
        }

        console.log(`🧭 Navigating to: ${route}`);
        
        // Update URL if requested
        if (updateHistory) {
            const newHash = route === 'dashboard' ? '' : route;
            if (window.location.hash.slice(1) !== newHash) {
                window.location.hash = newHash;
                return; // hashchange event will handle the navigation
            }
        }

        this.executeRoute(route);
    },

    handleRoute() {
        const hash = window.location.hash.slice(1) || 'dashboard';
        this.executeRoute(hash);
    },

    executeRoute(route) {
        // Prevent duplicate navigation
        if (this.currentRoute === route && !SSCPState.get('isLoading')) {
            return;
        }

        console.log(`🎯 Executing route: ${route}`);
        
        // Update state
        SSCPState.navigation.setCurrentPage(route);
        this.currentRoute = route;

        // Find and execute route handler
        const handler = this.routes[route];
        
        if (handler) {
            try {
                handler();
            } catch (error) {
                console.error(`Route handler error for ${route}:`, error);
                this.showErrorPage(`Failed to load ${route}`);
            }
        } else {
            console.warn(`Route not found: ${route}`);
            this.show404();
        }
    },

    renderPage(pageRenderer) {
        // Show loading
        this.showLoading();
        
        // Simulate loading time for smooth UX
        setTimeout(() => {
            try {
                const pageElement = pageRenderer();
                this.showPage(pageElement);
            } catch (error) {
                console.error('Page render error:', error);
                this.showErrorPage('Failed to render page');
            } finally {
                this.hideLoading();
            }
        }, 150); // Short delay for smooth transitions
    },

    showPage(pageElement) {
        if (!this.appContainer || !pageElement) return;
        
        // Create page container with transition
        const container = createElement('div', { 
            className: 'page-container' 
        }, [pageElement]);
        
        // Clear current content
        this.appContainer.innerHTML = '';
        this.appContainer.appendChild(container);
        
        // Trigger entrance animation
        requestAnimationFrame(() => {
            container.classList.add('show');
        });
        
        // Scroll to top
        window.scrollTo(0, 0);
    },

    showLoading() {
        SSCPState.set('isLoading', true);
        if (typeof window.showLoading === 'function') {
            window.showLoading();
        }
    },

    hideLoading() {
        SSCPState.set('isLoading', false);
        if (typeof window.hideLoading === 'function') {
            window.hideLoading();
        }
    },

    showErrorPage(message = 'An error occurred') {
        const errorPage = createElement('div', { className: 'error-page' }, [
            createElement('div', { className: 'error-content' }, [
                createElement('h2', {}, ['Oops! Something went wrong']),
                createElement('p', { className: 'error-message' }, [message]),
                createElement('div', { className: 'error-actions' }, [
                    createElement('button', {
                        className: 'btn btn-primary',
                        onclick: () => this.navigateTo('dashboard')
                    }, ['Go to Dashboard']),
                    createElement('button', {
                        className: 'btn btn-secondary',
                        onclick: () => window.location.reload(),
                        style: 'margin-left: 1rem;'
                    }, ['Reload Page'])
                ])
            ])
        ]);
        
        this.showPage(errorPage);
    },

    show404() {
        const notFoundPage = createElement('div', { className: 'error-page' }, [
            createElement('div', { className: 'error-content' }, [
                createElement('h2', {}, ['Page Not Found']),
                createElement('p', { className: 'error-message' }, [
                    'The page you\'re looking for doesn\'t exist.'
                ]),
                createElement('div', { className: 'error-actions' }, [
                    createElement('button', {
                        className: 'btn btn-primary',
                        onclick: () => this.navigateTo('dashboard')
                    }, ['Go to Dashboard'])
                ])
            ])
        ]);
        
        this.showPage(notFoundPage);
    },

    // Utility methods for components
    getCurrentRoute() {
        return this.currentRoute;
    },

    isCurrentRoute(route) {
        return this.currentRoute === route;
    },

    // Get route parameters (for future expansion)
    getRouteParams() {
        const route = this.currentRoute;
        const params = {};
        
        // Extract domain ID from route
        if (route && route.startsWith('domain')) {
            const domainId = route.replace('domain', '');
            if (domainId && !isNaN(domainId)) {
                params.domainId = parseInt(domainId);
            }
        }
        
        return params;
    },

    // Programmatic navigation helpers
    goToDomain(domainId) {
        this.navigateTo(`domain${domainId}`);
    },

    goToDashboard() {
        this.navigateTo('dashboard');
    },

    goToNotes() {
        this.navigateTo('notes');
    },

    // Navigation guards (for future use)
    beforeRouteChange: null,
    afterRouteChange: null,

    setBeforeRouteGuard(guard) {
        this.beforeRouteChange = guard;
    },

    setAfterRouteGuard(guard) {
        this.afterRouteChange = guard;
    },

    // Debug helpers
    debug: {
        logCurrentRoute() {
            console.log('Current route:', SSCPRouter.currentRoute);
            console.log('URL hash:', window.location.hash);
        },

        listRoutes() {
            console.log('Available routes:', Object.keys(SSCPRouter.routes));
        },

        testRoute(route) {
            console.log(`Testing route: ${route}`);
            SSCPRouter.navigateTo(route);
        }
    }
};