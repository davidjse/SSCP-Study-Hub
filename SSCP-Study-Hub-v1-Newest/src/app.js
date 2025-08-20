/**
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
window.SSCPApp.init();