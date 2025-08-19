/**
 * SSCP Study Hub - Flashcard System
 */
window.Flashcards = {
    currentDeck: null,
    currentCard: 0,
    isFlipped: false,
    container: null,
    studiedCards: new Set(),
    confidenceRatings: {},

    init(container, sectionId, domainId) {
        this.container = container;
        this.currentCard = 0;
        this.isFlipped = false;
        this.studiedCards.clear();
        this.confidenceRatings = {};

        // Load flashcard data
        const flashcardData = SSCPState.data.getFlashcards(domainId);
        const cards = flashcardData[sectionId] || [];

        if (cards.length === 0) {
            this.showNoCards(sectionId);
            return;
        }

        this.currentDeck = {
            sectionId,
            domainId,
            cards,
            totalCards: cards.length
        };

        console.log(`🗂️ Starting flashcards for Domain ${domainId}, Section ${sectionId}`);
        this.render();
    },

    showNoCards(sectionId) {
        this.container.innerHTML = '';
        this.container.appendChild(
            createElement('div', { className: 'no-flashcards' }, [
                createElement('div', { className: 'no-cards-icon' }, ['📋']),
                createElement('h3', {}, ['Flashcards Not Available']),
                createElement('p', {}, [`No flashcards available for section ${sectionId} yet.`]),
                createElement('button', {
                    className: 'btn btn-primary',
                    onclick: () => Modal.hide()
                }, ['Close'])
            ])
        );
    },

    render() {
        if (!this.currentDeck) return;

        this.container.innerHTML = '';

        // Header with progress
        const header = this.createHeader();
        this.container.appendChild(header);

        // Card container
        const cardContainer = this.createCardContainer();
        this.container.appendChild(cardContainer);

        // Navigation controls
        const controls = this.createControls();
        this.container.appendChild(controls);

        // Confidence rating (if card is flipped)
        if (this.isFlipped) {
            const confidence = this.createConfidenceRating();
            this.container.appendChild(confidence);
        }
    },

    createHeader() {
        const progressPercent = this.currentDeck.totalCards > 0 
            ? ((this.currentCard) / this.currentDeck.totalCards) * 100 
            : 0;

        return createElement('div', { className: 'flashcard-header' }, [
            createElement('div', { className: 'deck-info' }, [
                createElement('h4', {}, [`Section ${this.currentDeck.sectionId} Flashcards`]),
                createElement('div', { className: 'card-counter' }, [
                    `${this.currentCard + 1} of ${this.currentDeck.totalCards}`
                ])
            ]),
            createElement('div', { className: 'progress-container' }, [
                createElement('div', { className: 'progress-bar' }, [
                    createElement('div', { 
                        className: 'progress-fill',
                        style: `width: ${progressPercent}%`
                    })
                ]),
                createElement('div', { className: 'studied-counter' }, [
                    `${this.studiedCards.size} studied`
                ])
            ])
        ]);
    },

    createCardContainer() {
        const card = this.currentDeck.cards[this.currentCard];
        
        const cardContainer = createElement('div', { 
            className: `flashcard-container ${this.isFlipped ? 'flipped' : ''}`,
            onclick: () => this.flipCard()
        });

        // Card front/back
        const cardInner = createElement('div', { className: 'flashcard-inner' });

        // Front side
        const frontSide = createElement('div', { className: 'flashcard-front' }, [
            createElement('div', { className: 'card-content' }, [
                createElement('div', { className: 'card-type' }, ['Question']),
                createElement('div', { className: 'card-text' }, [card.front]),
                createElement('div', { className: 'flip-hint' }, ['Click to flip'])
            ])
        ]);

        // Back side  
        const backSide = createElement('div', { className: 'flashcard-back' }, [
            createElement('div', { className: 'card-content' }, [
                createElement('div', { className: 'card-type' }, ['Answer']),
                createElement('div', { className: 'card-text' }, [card.back]),
                createElement('div', { className: 'flip-hint' }, ['Click to flip back'])
            ])
        ]);

        cardInner.appendChild(frontSide);
        cardInner.appendChild(backSide);
        cardContainer.appendChild(cardInner);

        return cardContainer;
    },

    createControls() {
        const isFirstCard = this.currentCard === 0;
        const isLastCard = this.currentCard >= this.currentDeck.totalCards - 1;

        return createElement('div', { className: 'flashcard-controls' }, [
            createElement('button', {
                className: 'btn btn-secondary',
                disabled: isFirstCard,
                onclick: () => this.previousCard()
            }, ['← Previous']),
            
            createElement('button', {
                className: 'btn btn-primary flip-btn',
                onclick: () => this.flipCard()
            }, [this.isFlipped ? 'Flip to Front' : 'Flip to Back']),
            
            createElement('button', {
                className: 'btn btn-secondary',
                disabled: isLastCard,
                onclick: () => this.nextCard()
            }, ['Next →'])
        ]);
    },

    createConfidenceRating() {
        const currentRating = this.confidenceRatings[this.currentCard] || null;

        return createElement('div', { className: 'confidence-rating' }, [
            createElement('h5', {}, ['How confident are you with this card?']),
            createElement('div', { className: 'confidence-options' }, [
                createElement('button', {
                    className: `confidence-btn ${currentRating === 'hard' ? 'selected' : ''}`,
                    onclick: () => this.setConfidence('hard')
                }, ['😓 Hard']),
                createElement('button', {
                    className: `confidence-btn ${currentRating === 'medium' ? 'selected' : ''}`,
                    onclick: () => this.setConfidence('medium')
                }, ['🤔 Medium']),
                createElement('button', {
                    className: `confidence-btn ${currentRating === 'easy' ? 'selected' : ''}`,
                    onclick: () => this.setConfidence('easy')
                }, ['😊 Easy'])
            ])
        ]);
    },

    flipCard() {
        this.isFlipped = !this.isFlipped;
        
        // Mark card as studied when flipped to back
        if (this.isFlipped) {
            this.studiedCards.add(this.currentCard);
        }
        
        this.render();
    },

    nextCard() {
        if (this.currentCard < this.currentDeck.totalCards - 1) {
            this.currentCard++;
            this.isFlipped = false;
            this.render();
        } else {
            this.showCompletionSummary();
        }
    },

    previousCard() {
        if (this.currentCard > 0) {
            this.currentCard--;
            this.isFlipped = false;
            this.render();
        }
    },

    setConfidence(level) {
        this.confidenceRatings[this.currentCard] = level;
        this.render();
        
        // Auto-advance after confidence rating
        setTimeout(() => {
            if (this.currentCard < this.currentDeck.totalCards - 1) {
                this.nextCard();
            }
        }, 500);
    },

    showCompletionSummary() {
        const studiedCount = this.studiedCards.size;
        const studiedPercent = Math.round((studiedCount / this.currentDeck.totalCards) * 100);
        
        // Analyze confidence ratings
        const confidenceStats = this.analyzeConfidence();

        this.container.innerHTML = '';
        
        const summary = createElement('div', { className: 'flashcard-summary' }, [
            createElement('div', { className: 'summary-header' }, [
                createElement('div', { className: 'completion-icon' }, ['🎯']),
                createElement('h3', {}, ['Deck Complete!']),
                createElement('div', { className: 'completion-subtitle' }, [
                    `You've reviewed ${studiedCount} of ${this.currentDeck.totalCards} cards`
                ])
            ]),

            createElement('div', { className: 'summary-stats' }, [
                createElement('div', { className: 'stat-item' }, [
                    createElement('div', { className: 'stat-value' }, [`${studiedPercent}%`]),
                    createElement('div', { className: 'stat-label' }, ['Cards Studied'])
                ]),
                createElement('div', { className: 'stat-item' }, [
                    createElement('div', { className: 'stat-value' }, [`${confidenceStats.easy}`]),
                    createElement('div', { className: 'stat-label' }, ['Easy Cards'])
                ]),
                createElement('div', { className: 'stat-item' }, [
                    createElement('div', { className: 'stat-value' }, [`${confidenceStats.hard}`]),
                    createElement('div', { className: 'stat-label' }, ['Need Review'])
                ])
            ])
        ]);

        // Recommendations
        if (confidenceStats.hard > 0) {
            const recommendations = createElement('div', { className: 'recommendations' }, [
                createElement('h4', {}, ['📚 Study Recommendations']),
                createElement('p', {}, [
                    `You marked ${confidenceStats.hard} cards as "Hard". Consider reviewing these concepts in the study materials.`
                ])
            ]);
            summary.appendChild(recommendations);
        }

        // Actions
        const actions = createElement('div', { className: 'summary-actions' }, [
            createElement('button', {
                className: 'btn btn-primary',
                onclick: () => this.reviewHardCards()
            }, ['Review Hard Cards']),
            createElement('button', {
                className: 'btn btn-secondary',
                onclick: () => this.restart(),
                style: 'margin-left: 1rem;'
            }, ['Study Again']),
            createElement('button', {
                className: 'btn btn-ghost',
                onclick: () => Modal.hide(),
                style: 'margin-left: 1rem;'
            }, ['Close'])
        ]);

        summary.appendChild(actions);
        this.container.appendChild(summary);

        console.log(`🎯 Flashcard session completed: ${studiedCount}/${this.currentDeck.totalCards} studied`);
    },

    analyzeConfidence() {
        const stats = { easy: 0, medium: 0, hard: 0 };
        
        Object.values(this.confidenceRatings).forEach(rating => {
            if (stats.hasOwnProperty(rating)) {
                stats[rating]++;
            }
        });
        
        return stats;
    },

    reviewHardCards() {
        // Filter to only hard cards
        const hardCardIndices = Object.keys(this.confidenceRatings)
            .filter(index => this.confidenceRatings[index] === 'hard')
            .map(index => parseInt(index));

        if (hardCardIndices.length === 0) {
            this.restart();
            return;
        }

        // Create new deck with only hard cards
        const hardCards = hardCardIndices.map(index => this.currentDeck.cards[index]);
        
        this.currentDeck = {
            ...this.currentDeck,
            cards: hardCards,
            totalCards: hardCards.length
        };

        this.currentCard = 0;
        this.isFlipped = false;
        this.studiedCards.clear();
        this.confidenceRatings = {};

        this.render();
    },

    restart() {
        this.init(
            this.container,
            this.currentDeck.sectionId,
            this.currentDeck.domainId
        );
    },

    // Keyboard navigation
    setupKeyboardNavigation() {
        this.keyHandler = (e) => {
            if (!Modal.isModalOpen() || Modal.getCurrentModalType() !== 'flashcards') return;
            
            switch(e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    this.previousCard();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    this.nextCard();
                    break;
                case ' ':
                case 'Enter':
                    e.preventDefault();
                    this.flipCard();
                    break;
                case '1':
                    if (this.isFlipped) {
                        e.preventDefault();
                        this.setConfidence('hard');
                    }
                    break;
                case '2':
                    if (this.isFlipped) {
                        e.preventDefault();
                        this.setConfidence('medium');
                    }
                    break;
                case '3':
                    if (this.isFlipped) {
                        e.preventDefault();
                        this.setConfidence('easy');
                    }
                    break;
            }
        };
        
        document.addEventListener('keydown', this.keyHandler);
    },

    removeKeyboardNavigation() {
        if (this.keyHandler) {
            document.removeEventListener('keydown', this.keyHandler);
            this.keyHandler = null;
        }
    }
};

// Setup keyboard navigation when modal opens
SSCPState.subscribe('modal.type', (type) => {
    if (type === 'flashcards') {
        Flashcards.setupKeyboardNavigation();
    } else {
        Flashcards.removeKeyboardNavigation();
    }
});