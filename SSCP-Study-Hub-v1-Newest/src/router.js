/**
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
};