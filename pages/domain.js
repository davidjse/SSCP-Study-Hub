window.DomainPage = {
    render(domainId) {
        console.log('🎯 DomainPage.render called with:', domainId);
        
        const container = createElement('div', { className: 'domain-container' });
        this.showLoading(container);
        this.loadDomainWithTimeout(domainId, container);
        
        return container;
    },
    
    showLoading(container) {
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <div style="font-size: 2rem; margin-bottom: 1rem;">🔄</div>
                <h2>Loading Domain...</h2>
                <p style="color: #64748b;">Please wait while we load the domain data.</p>
            </div>
        `;
    },
    
    async loadDomainWithTimeout(domainId, container) {
        try {
            await this.waitForDataLoader();
            const domain = await DataLoader.loadDomain(domainId);
            console.log('✅ Domain loaded:', domain);
            this.renderDomainContent(container, domain, domainId);
        } catch (error) {
            console.error('❌ Failed to load domain:', error);
            this.showError(container, domainId, error.message);
        }
    },
    
    async waitForDataLoader() {
        let attempts = 0;
        while (typeof DataLoader === 'undefined' && attempts < 50) {
            await new Promise(resolve => setTimeout(resolve, 100));
            attempts++;
        }
        if (typeof DataLoader === 'undefined') {
            throw new Error('DataLoader not available');
        }
    },
    
    renderDomainContent(container, domain, domainId) {
        container.innerHTML = '';
        
        const header = createElement('div', { 
            style: `padding: 2rem; margin: 1rem; background: linear-gradient(135deg, ${domain.color}22, ${domain.color}44); border-radius: 12px; text-align: center;`
        }, [
            createElement('h1', { style: `color: ${domain.color}; margin-bottom: 0.5rem;` }, [domain.title]),
            createElement('p', { style: 'color: #64748b; font-size: 1.1rem;' }, [domain.subtitle])
        ]);
        
        let sectionsContent;
        if (domain.sections && domain.sections.length > 0) {
            sectionsContent = this.createSectionsGrid(domain.sections, domainId, domain.color);
        } else {
            sectionsContent = this.createFallbackMessage(domain);
        }
        
        container.appendChild(header);
        container.appendChild(sectionsContent);
    },
    
    createSectionsGrid(sections, domainId, color) {
        const grid = createElement('div', { 
            style: 'display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 1.5rem; padding: 1rem; max-width: 1200px; margin: 0 auto;'
        });
        
        sections.forEach(section => {
            const card = this.createSectionCard(section, domainId, color);
            grid.appendChild(card);
        });
        
        return grid;
    },
    
    createSectionCard(section, domainId, color) {
        const card = createElement('div', { 
            style: 'background: white; border-radius: 12px; padding: 1.5rem; border: 1px solid #e2e8f0; transition: transform 0.2s ease;'
        });
        
        const header = createElement('div', { 
            style: 'display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;'
        }, [
            createElement('span', { 
                style: `background: ${color}; color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.875rem; font-weight: 600;`
            }, [section.id]),
            createElement('h3', { style: 'flex: 1; color: #1e293b; margin: 0;' }, [section.title])
        ]);
        
        const description = createElement('p', { 
            style: 'color: #64748b; margin-bottom: 1rem; line-height: 1.5;'
        }, [section.description || 'No description available']);
        
        card.appendChild(header);
        card.appendChild(description);
        
        return card;
    },
    
    createFallbackMessage(domain) {
        return createElement('div', { 
            style: 'text-align: center; padding: 2rem; margin: 1rem;'
        }, [
            createElement('div', { style: 'font-size: 3rem; margin-bottom: 1rem;' }, ['🚧']),
            createElement('h3', {}, ['Domain Under Construction']),
            createElement('p', { style: 'color: #64748b;' }, [
                domain.__message || `Domain ${domain.id} data is being migrated.`
            ])
        ]);
    },
    
    showError(container, domainId, errorMessage) {
        container.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">⚠️</div>
                <h2 style="color: #dc2626;">Error Loading Domain</h2>
                <p style="color: #64748b;">Failed to load domain ${domainId}: ${errorMessage}</p>
                <button onclick="location.reload()" style="background: #3b82f6; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 8px; cursor: pointer;">Retry</button>
            </div>
        `;
    }
};

console.log('✅ DomainPage loaded');

// Additional real data support
if (window.DomainPage) {
    const originalCreateSectionCard = window.DomainPage.createSectionCard;
    
    window.DomainPage.createSectionCard = function(section, domainId, color) {
        const card = originalCreateSectionCard.call(this, section, domainId, color);
        
        // Add real data indicators
        if (section.concepts && section.concepts.length > 0) {
            const conceptCount = card.querySelector('.concept-count') || document.createElement('div');
            conceptCount.className = 'concept-count';
            conceptCount.style.cssText = 'font-size: 0.8rem; color: #10b981; margin-top: 0.5rem;';
            conceptCount.textContent = `📚 ${section.concepts.length} concepts available`;
            card.appendChild(conceptCount);
        }
        
        return card;
    };
}
