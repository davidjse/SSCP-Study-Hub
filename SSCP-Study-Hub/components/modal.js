/**
 * SSCP Study Hub - Modal System
 */
window.Modal = {
    currentModal: null,
    isOpen: false,

    show(content, options = {}) {
        const config = {
            closable: true,
            size: 'medium', // small, medium, large, fullscreen
            title: null,
            className: '',
            onClose: null,
            ...options
        };

        // Close any existing modal
        this.hide();

        // Create modal structure
        const modal = this.createModal(content, config);
        
        // Add to DOM
        document.body.appendChild(modal);
        this.currentModal = modal;
        this.isOpen = true;
        
        // Update state
        SSCPState.set('modal.isOpen', true);
        SSCPState.set('modal.type', config.type || 'general');
        
        // Show with animation
        requestAnimationFrame(() => {
            modal.classList.add('show');
        });
        
        // Setup keyboard handling
        this.setupKeyboardHandling();
        
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
        
        console.log('📱 Modal opened');
    },

    hide() {
        if (!this.currentModal || !this.isOpen) return;
        
        const modal = this.currentModal;
        
        // Hide with animation
        modal.classList.remove('show');
        
        // Remove after animation
        setTimeout(() => {
            if (modal && modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
        
        // Clean up
        this.currentModal = null;
        this.isOpen = false;
        
        // Update state
        SSCPState.set('modal.isOpen', false);
        SSCPState.set('modal.type', null);
        
        // Restore body scroll
        document.body.style.overflow = '';
        
        // Remove keyboard handling
        this.removeKeyboardHandling();
        
        console.log('📱 Modal closed');
    },

    createModal(content, config) {
        const modal = createElement('div', {
            className: `modal modal-${config.size} ${config.className}`,
            onclick: (e) => {
                if (e.target === modal && config.closable) {
                    this.hide();
                }
            }
        });

        const modalContent = createElement('div', { className: 'modal-content' });

        // Add header if title provided
        if (config.title) {
            const header = createElement('div', { className: 'modal-header' }, [
                createElement('h3', { className: 'modal-title' }, [config.title]),
                config.closable ? createElement('button', {
                    className: 'modal-close',
                    onclick: () => this.hide()
                }, ['×']) : null
            ].filter(Boolean));
            
            modalContent.appendChild(header);
        } else if (config.closable) {
            // Just close button, no title
            const closeBtn = createElement('button', {
                className: 'modal-close modal-close-only',
                onclick: () => this.hide()
            }, ['×']);
            modalContent.appendChild(closeBtn);
        }

        // Add body
        const body = createElement('div', { className: 'modal-body' });
        
        if (typeof content === 'string') {
            body.innerHTML = content;
        } else if (content instanceof Element) {
            body.appendChild(content);
        } else {
            body.appendChild(createElement('div', {}, ['Invalid content']));
        }
        
        modalContent.appendChild(body);
        modal.appendChild(modalContent);

        return modal;
    },

    setupKeyboardHandling() {
        this.keyHandler = (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.hide();
            }
        };
        
        document.addEventListener('keydown', this.keyHandler);
    },

    removeKeyboardHandling() {
        if (this.keyHandler) {
            document.removeEventListener('keydown', this.keyHandler);
            this.keyHandler = null;
        }
    },

    // Specialized modal types
    showStudy(section) {
        if (!section) {
            console.error('No section provided for study modal');
            return;
        }

        const content = this.createStudyContent(section);
        
        this.show(content, {
            title: section.title,
            size: 'large',
            type: 'study',
            className: 'study-modal'
        });
    },

    showQuiz(sectionId, domainId) {
        const content = createElement('div', { className: 'quiz-container' });
        
        this.show(content, {
            title: `Quiz: Section ${sectionId}`,
            size: 'medium',
            type: 'quiz',
            className: 'quiz-modal',
            closable: false // Prevent accidental closure during quiz
        });

        // Initialize quiz after modal is shown
        setTimeout(() => {
            if (typeof Quiz !== 'undefined') {
                Quiz.init(content, sectionId, domainId);
            }
        }, 100);
    },

    showFlashcards(sectionId, domainId) {
        const content = createElement('div', { className: 'flashcards-container' });
        
        this.show(content, {
            title: `Flashcards: Section ${sectionId}`,
            size: 'medium',
            type: 'flashcards',
            className: 'flashcards-modal'
        });

        // Initialize flashcards after modal is shown
        setTimeout(() => {
            if (typeof Flashcards !== 'undefined') {
                Flashcards.init(content, sectionId, domainId);
            }
        }, 100);
    },

    createStudyContent(section) {
        const container = createElement('div', { className: 'study-content' });
        
        // Add description
        if (section.description) {
            container.appendChild(
                createElement('p', { className: 'study-description' }, [section.description])
            );
        }

        // Add concepts
        if (section.concepts && section.concepts.length > 0) {
            section.concepts.forEach((concept, index) => {
                const conceptDiv = this.createConceptElement(concept, index, section);
                container.appendChild(conceptDiv);
            });
        } else {
            container.appendChild(
                createElement('p', { className: 'no-content' }, [
                    'Study content will be available soon.'
                ])
            );
        }

        // Add images gallery if available
        if (section.images && section.images.length > 0) {
            const gallery = this.createImageGallery(section.images, section.id);
            container.appendChild(gallery);
        }

        return container;
    },

    createConceptElement(concept, index, section) {
        const conceptDiv = createElement('div', { className: 'concept' });
        
        // Concept title
        if (concept.title) {
            conceptDiv.appendChild(
                createElement('h4', { className: 'concept-title' }, [concept.title])
            );
        }

        // Definition
        if (concept.definition) {
            conceptDiv.appendChild(
                createElement('p', { className: 'concept-definition' }, [concept.definition])
            );
        }

        // Details
        if (concept.details && concept.details.length > 0) {
            const detailsList = createElement('ul', { className: 'concept-details' });
            concept.details.forEach(detail => {
                detailsList.appendChild(
                    createElement('li', {}, [detail])
                );
            });
            conceptDiv.appendChild(detailsList);
        }

        // Example
        if (concept.example) {
            conceptDiv.appendChild(
                createElement('div', { className: 'concept-example' }, [
                    createElement('strong', {}, ['Example: ']),
                    concept.example
                ])
            );
        }

        // Memory tip
        if (concept.memory_tip) {
            conceptDiv.appendChild(
                createElement('div', { className: 'concept-tip' }, [
                    createElement('span', { className: 'tip-icon' }, ['💡 ']),
                    concept.memory_tip
                ])
            );
        }

        // Inline images for this concept
        if (concept.images && concept.images.length > 0) {
            const conceptImages = createElement('div', { className: 'concept-images' });
            concept.images.forEach((img, imgIndex) => {
                const figure = this.createImageElement(img, `${section.id}-concept-${index}-${imgIndex}`);
                conceptImages.appendChild(figure);
            });
            conceptDiv.appendChild(conceptImages);
        }

        return conceptDiv;
    },

    createImageGallery(images, sectionId) {
        const gallery = createElement('div', { className: 'study-gallery' }, [
            createElement('h4', { className: 'gallery-title' }, ['Illustrations'])
        ]);

        const imagesContainer = createElement('div', { className: 'gallery-images' });
        
        images.forEach((img, index) => {
            const figure = this.createImageElement(img, `${sectionId}-${index}`);
            imagesContainer.appendChild(figure);
        });

        gallery.appendChild(imagesContainer);
        return gallery;
    },

    createImageElement(imageSrc, id) {
        const figure = createElement('figure', { className: 'study-image' });
        
        const img = createElement('img', {
            src: imageSrc,
            alt: `Illustration ${id}`,
            onclick: () => this.openLightbox(imageSrc),
            onerror: function() {
                this.src = `data:image/svg+xml;base64,${btoa(`
                    <svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200">
                        <rect width="300" height="200" fill="#f1f5f9"/>
                        <text x="150" y="100" text-anchor="middle" fill="#64748b" font-family="Arial, sans-serif" font-size="14">
                            Image not found
                        </text>
                    </svg>
                `)}`;
                console.warn('Image failed to load:', imageSrc);
            },
            onload: function() {
                console.log('Image loaded:', imageSrc);
            }
        });

        const caption = createElement('figcaption', {}, [
            `Figure ${id} - ${imageSrc.split('/').pop().replace(/\.[^/.]+$/, "")}`
        ]);

        figure.appendChild(img);
        figure.appendChild(caption);
        
        return figure;
    },

    openLightbox(imageSrc) {
        const lightbox = createElement('div', { 
            className: 'lightbox show',
            onclick: (e) => {
                if (e.target === lightbox) {
                    lightbox.remove();
                }
            }
        }, [
            createElement('img', {
                src: imageSrc,
                alt: 'Enlarged view',
                className: 'lightbox-image'
            }),
            createElement('button', {
                className: 'lightbox-close',
                onclick: () => lightbox.remove()
            }, ['×'])
        ]);

        document.body.appendChild(lightbox);
    },

    // Utility methods
    isModalOpen() {
        return this.isOpen;
    },

    getCurrentModalType() {
        return SSCPState.get('modal.type');
    }
};