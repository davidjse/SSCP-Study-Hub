const DataLoader = require('../data/loader.js').ScriptDataLoader;

class Router {
  constructor() {
    this.routes = {
      'dashboard': () => this.renderPage(() => this.renderDashboard()),
      'domain1': () => this.renderPage(() => this.renderDomain(1)),
      'domain2': () => this.renderPage(() => this.renderDomain(2)),
      'domain3': () => this.renderPage(() => this.renderDomain(3)),
      'domain4': () => this.renderPage(() => this.renderDomain(4)),
      'domain5': () => this.renderPage(() => this.renderDomain(5)),
      'domain6': () => this.renderPage(() => this.renderDomain(6)),
      'domain7': () => this.renderPage(() => this.renderDomain(7)),
      'notes': () => this.renderPage(() => this.renderNotes())
    };
    this.appContainer = document.getElementById('app');
    if (!this.appContainer) {
      console.error('Error: #app not found');
      return;
    }
    window.addEventListener('hashchange', () => this.handleRoute());
    this.handleRoute();
  }

  handleRoute() {
    const hash = window.location.hash.slice(1) || 'dashboard';
    console.log('Route:', hash);
    const handler = this.routes[hash] || this.show404;
    handler();
  }

  renderPage(pageRenderer) {
    this.showLoading();
    setTimeout(() => {
      try {
        const pageElement = pageRenderer();
        if (this.appContainer) {
          this.appContainer.innerHTML = '';
          this.appContainer.appendChild(pageElement);
          window.scrollTo(0, 0);
        }
      } catch (error) {
        console.error('Render error:', error);
        this.showErrorPage('Page render failed');
      } finally {
        this.hideLoading();
      }
    }, 150);
  }

  renderDashboard() {
    const container = document.createElement('div');
    container.className = 'dashboard-container';
    container.innerHTML = `
      <h1>SSCP Study Hub Dashboard</h1>
      <p>Welcome! Explore domains below.</p>
      <div id="mindmap-container"></div>
    `;
    return container;
  }

  async renderDomain(id) {
    try {
      const domain = await DataLoader.loadDomain(id);
      if (!domain || domain.error) throw new Error('Domain data not found');
      const container = document.createElement('div');
      container.className = 'domain-container';
      container.innerHTML = `<a href="#/dashboard" class="back-button">← Back</a>
        <h1>${domain.title}</h1><p>${domain.subtitle}</p>`;
      if (domain.sections?.length) {
        domain.sections.forEach(section => {
          container.innerHTML += `<div class="section-card">
            <span>${id}-${section.number}</span><h3>${section.title}</h3>
            <button onclick="alert('Study ${id}-${section.number}')">Study</button>
            <button onclick="alert('Quiz ${id}-${section.number}')">Quiz</button>
            <button onclick="alert('Flashcards ${id}-${section.number}')">Flashcards</button>
          </div>`;
        });
      } else {
        container.innerHTML += `<div class="empty-state">
          <h2>Domain ${id} coming soon</h2>
          <p>Content in progress.</p>
        </div>`;
      }
      return container;
    } catch (error) {
      console.error('Domain error:', error);
      return document.createElement('div');
    }
  }

  renderNotes() {
    const container = document.createElement('div');
    container.innerHTML = `<h1>Notes</h1><p>Notes content here.</p>`;
    return container;
  }

  showLoading() {
    if (this.appContainer) this.appContainer.classList.add('loading');
  }

  hideLoading() {
    if (this.appContainer) this.appContainer.classList.remove('loading');
  }

  showErrorPage(message) {
    if (this.appContainer) {
      this.appContainer.innerHTML = `
        <div class="error-page">
          <h2>Oops!</h2>
          <p>${message}</p>
          <button onclick="window.location.hash='dashboard'">Go to Dashboard</button>
        </div>`;
      this.hideLoading();
    }
  }

  show404() {
    if (this.appContainer) {
      this.appContainer.innerHTML = `
        <div class="error-page">
          <h2>404 Not Found</h2>
          <p>Page doesn't exist.</p>
          <button onclick="window.location.hash='dashboard'">Go to Dashboard</button>
        </div>`;
      this.hideLoading();
    }
  }
}

const router = new Router();
module.exports = { router };