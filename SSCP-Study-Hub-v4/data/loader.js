// SSCP Script-Based DataLoader (No CORS Issues)
console.log('🚀 Loading Script-Based DataLoader...');

class ScriptDataLoader {
    static cache = new Map();
    static debug = true;
    
    static log(message, data = null) {
        if (this.debug) {
            console.log('📊 DataLoader:', message, data || '');
        }
    }
    
    static async loadDomain(domainId) {
        this.log(`Loading domain ${domainId}...`);
        
        const cacheKey = `domain-${domainId}`;
        if (this.cache.has(cacheKey)) {
            this.log(`Cache hit for domain ${domainId}`);
            return this.cache.get(cacheKey);
        }
        
        // Wait for section data to be loaded
        await this.waitForSectionData(domainId);
        
        // Get domain metadata
        const domainMeta = this.getDomainMetadata(domainId);
        
        // Get sections from window.SSCP_SECTIONS
        const sections = this.getSectionsFromWindow(domainId);
        
        const domain = {
            ...domainMeta,
            sections: sections
        };
        
        this.cache.set(cacheKey, domain);
        this.log(`Domain ${domainId} loaded with ${sections.length} sections`);
        
        return domain;
    }
    
    static async waitForSectionData(domainId, maxWait = 5000) {
        const startTime = Date.now();
        
        while (Date.now() - startTime < maxWait) {
            if (window.SSCP_SECTIONS && window.SSCP_SECTIONS[`domain${domainId}`]) {
                const sectionCount = Object.keys(window.SSCP_SECTIONS[`domain${domainId}`]).length;
                if (sectionCount > 0) {
                    this.log(`Found ${sectionCount} sections for domain ${domainId}`);
                    return true;
                }
            }
            
            await new Promise(resolve => setTimeout(resolve, 100));
        }
        
        this.log(`Timeout waiting for section data for domain ${domainId}`);
        return false;
    }
    
    static getSectionsFromWindow(domainId) {
        const sections = [];
        
        if (!window.SSCP_SECTIONS || !window.SSCP_SECTIONS[`domain${domainId}`]) {
            this.log(`No section data found for domain ${domainId}`);
            return sections;
        }
        
        const domainSections = window.SSCP_SECTIONS[`domain${domainId}`];
        
        // Convert object to array and sort by section ID
        const sectionIds = Object.keys(domainSections).sort();
        
        for (const sectionId of sectionIds) {
            const section = domainSections[sectionId];
            if (section && typeof section === 'object') {
                sections.push(section);
                this.log(`Added section ${sectionId}:`, section.title);
            }
        }
        
        return sections;
    }
    
    static getDomainMetadata(domainId) {
        const metadata = {
            1: { id: 1, title: "Security Concepts & Practices", subtitle: "Foundation of Information Security", color: "#3b82f6" },
            2: { id: 2, title: "Access Controls", subtitle: "Identity, Trust & Access Models", color: "#e11d48" },
            3: { id: 3, title: "Incident Response & Recovery", subtitle: "Detection, Analysis, Containment", color: "#059669" },
            4: { id: 4, title: "Cryptography", subtitle: "Encryption, Hashing, Digital Signatures", color: "#f59e0b" },
            5: { id: 5, title: "Malicious Attacks & Vulnerabilities", subtitle: "Threat Landscape, Attack Vectors", color: "#dc2626" },
            6: { id: 6, title: "Systems & Application Security", subtitle: "Secure Development, Hardening", color: "#0891b2" },
            7: { id: 7, title: "Networks & Communications", subtitle: "Network Security, Protocols", color: "#7c3aed" }
        };
        
        return metadata[domainId] || {
            id: domainId,
            title: `Domain ${domainId}`,
            subtitle: "Coming Soon",
            color: "#6b7280"
        };
    }
    
    static getQuizData(domainId, sectionId) {
        if (window.SSCP_QUIZZES && window.SSCP_QUIZZES[`domain${domainId}`]) {
            return window.SSCP_QUIZZES[`domain${domainId}`][sectionId] || [];
        }
        return [];
    }
    
    static getFlashcardData(domainId, sectionId) {
        if (window.SSCP_FLASHCARDS && window.SSCP_FLASHCARDS[`domain${domainId}`]) {
            return window.SSCP_FLASHCARDS[`domain${domainId}`][sectionId] || [];
        }
        return [];
    }
    
    // Test function
    static async testDataLoader() {
        this.log('🧪 Testing Script-Based DataLoader...');
        
        for (let domainId = 1; domainId <= 2; domainId++) {
            try {
                const domain = await this.loadDomain(domainId);
                this.log(`✅ Test domain ${domainId}:`, {
                    title: domain.title,
                    sections: domain.sections.length,
                    firstSection: domain.sections[0]?.title || 'None'
                });
            } catch (error) {
                console.error(`❌ Test domain ${domainId} failed:`, error);
            }
        }
    }
}

// Make globally available
window.DataLoader = ScriptDataLoader;

// Test when ready
setTimeout(() => ScriptDataLoader.testDataLoader(), 2000);

console.log('✅ Script-Based DataLoader ready!');
