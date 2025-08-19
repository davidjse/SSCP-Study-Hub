/**
 * SSCP Study Hub - Quiz Engine
 */
window.Quiz = {
    currentQuiz: null,
    currentQuestion: 0,
    score: 0,
    answers: [],
    startTime: null,
    container: null,

    init(container, sectionId, domainId) {
        this.container = container;
        this.currentQuestion = 0;
        this.score = 0;
        this.answers = [];
        this.startTime = Date.now();

        // Load quiz data
        const quizData = SSCPState.data.getQuizzes(domainId);
        const questions = quizData[sectionId] || [];

        if (questions.length === 0) {
            this.showNoQuiz(sectionId);
            return;
        }

        this.currentQuiz = {
            sectionId,
            domainId,
            questions,
            totalQuestions: questions.length
        };

        console.log(`🧠 Starting quiz for Domain ${domainId}, Section ${sectionId}`);
        this.renderQuestion();
    },

    showNoQuiz(sectionId) {
        this.container.innerHTML = '';
        this.container.appendChild(
            createElement('div', { className: 'no-quiz' }, [
                createElement('div', { className: 'no-quiz-icon' }, ['📝']),
                createElement('h3', {}, ['Quiz Not Available']),
                createElement('p', {}, [`No quiz questions available for section ${sectionId} yet.`]),
                createElement('button', {
                    className: 'btn btn-primary',
                    onclick: () => Modal.hide()
                }, ['Close'])
            ])
        );
    },

    renderQuestion() {
        if (!this.currentQuiz || this.currentQuestion >= this.currentQuiz.questions.length) {
            this.showResults();
            return;
        }

        const question = this.currentQuiz.questions[this.currentQuestion];
        
        // Clear container
        this.container.innerHTML = '';

        // Quiz header
        const header = createElement('div', { className: 'quiz-header' }, [
            createElement('div', { className: 'quiz-progress' }, [
                createElement('div', { className: 'progress-text' }, [
                    `Question ${this.currentQuestion + 1} of ${this.currentQuiz.totalQuestions}`
                ]),
                createElement('div', { className: 'progress-bar' }, [
                    createElement('div', { 
                        className: 'progress-fill',
                        style: `width: ${((this.currentQuestion) / this.currentQuiz.totalQuestions) * 100}%`
                    })
                ])
            ])
        ]);

        // Question content
        const questionContent = createElement('div', { className: 'quiz-question' }, [
            createElement('h4', { className: 'question-text' }, [question.question])
        ]);

        // Answer options
        const optionsContainer = createElement('div', { className: 'quiz-options' });
        
        question.options.forEach((option, index) => {
            const optionButton = createElement('button', {
                className: 'quiz-option',
                'data-index': index,
                onclick: (e) => this.selectAnswer(e, index)
            }, [
                createElement('span', { className: 'option-letter' }, [String.fromCharCode(65 + index)]),
                createElement('span', { className: 'option-text' }, [option])
            ]);
            
            optionsContainer.appendChild(optionButton);
        });

        // Explanation container (hidden initially)
        const explanationContainer = createElement('div', { 
            className: 'quiz-explanation',
            style: 'display: none;'
        });

        // Navigation container (hidden initially)
        const navigationContainer = createElement('div', { 
            className: 'quiz-navigation',
            style: 'display: none;'
        });

        // Assemble question
        this.container.appendChild(header);
        this.container.appendChild(questionContent);
        this.container.appendChild(optionsContainer);
        this.container.appendChild(explanationContainer);
        this.container.appendChild(navigationContainer);
    },

    selectAnswer(event, selectedIndex) {
        const question = this.currentQuiz.questions[this.currentQuestion];
        const isCorrect = selectedIndex === question.correct;
        
        // Record answer
        this.answers[this.currentQuestion] = {
            selected: selectedIndex,
            correct: question.correct,
            isCorrect: isCorrect
        };

        if (isCorrect) {
            this.score++;
        }

        // Update UI to show results
        this.showAnswerResult(selectedIndex, question);
    },

    showAnswerResult(selectedIndex, question) {
        const optionsContainer = this.container.querySelector('.quiz-options');
        const explanationContainer = this.container.querySelector('.quiz-explanation');
        const navigationContainer = this.container.querySelector('.quiz-navigation');

        // Disable all options and show correct/incorrect
        const optionButtons = optionsContainer.querySelectorAll('.quiz-option');
        optionButtons.forEach((button, index) => {
            button.disabled = true;
            
            if (index === question.correct) {
                button.classList.add('correct');
            } else if (index === selectedIndex && index !== question.correct) {
                button.classList.add('incorrect');
            }
        });

        // Show explanation if available
        if (question.explanation) {
            explanationContainer.innerHTML = '';
            explanationContainer.appendChild(
                createElement('div', { className: 'explanation-content' }, [
                    createElement('h5', {}, ['Explanation:']),
                    createElement('p', {}, [question.explanation])
                ])
            );
            explanationContainer.style.display = 'block';
        }

        // Show navigation
        const isLastQuestion = this.currentQuestion >= this.currentQuiz.totalQuestions - 1;
        
        navigationContainer.innerHTML = '';
        navigationContainer.appendChild(
            createElement('button', {
                className: 'btn btn-primary quiz-next',
                onclick: () => this.nextQuestion()
            }, [isLastQuestion ? 'Finish Quiz' : 'Next Question'])
        );
        navigationContainer.style.display = 'block';
    },

    nextQuestion() {
        this.currentQuestion++;
        
        // Add a small delay for better UX
        setTimeout(() => {
            this.renderQuestion();
        }, 300);
    },

    showResults() {
        const percentage = Math.round((this.score / this.currentQuiz.totalQuestions) * 100);
        const timeSpent = Math.round((Date.now() - this.startTime) / 1000);
        
        // Save quiz score
        SSCPState.progress.saveQuizScore(
            this.currentQuiz.domainId,
            this.currentQuiz.sectionId,
            this.score,
            this.currentQuiz.totalQuestions
        );

        // Determine performance level
        let performanceLevel, performanceColor, performanceIcon;
        if (percentage >= 90) {
            performanceLevel = 'Excellent';
            performanceColor = '#059669';
            performanceIcon = '🎉';
        } else if (percentage >= 80) {
            performanceLevel = 'Good';
            performanceColor = '#3b82f6';
            performanceIcon = '👍';
        } else if (percentage >= 70) {
            performanceLevel = 'Fair';
            performanceColor = '#f59e0b';
            performanceIcon = '📚';
        } else {
            performanceLevel = 'Needs Review';
            performanceColor = '#ef4444';
            performanceIcon = '📖';
        }

        // Clear container and show results
        this.container.innerHTML = '';
        
        const resultsContainer = createElement('div', { className: 'quiz-results' }, [
            createElement('div', { className: 'results-header' }, [
                createElement('div', { 
                    className: 'performance-icon',
                    style: `color: ${performanceColor}`
                }, [performanceIcon]),
                createElement('h3', {}, ['Quiz Complete!']),
                createElement('div', { 
                    className: 'performance-level',
                    style: `color: ${performanceColor}`
                }, [performanceLevel])
            ]),
            
            createElement('div', { className: 'results-stats' }, [
                createElement('div', { className: 'stat-item' }, [
                    createElement('div', { className: 'stat-value' }, [`${this.score}/${this.currentQuiz.totalQuestions}`]),
                    createElement('div', { className: 'stat-label' }, ['Correct Answers'])
                ]),
                createElement('div', { className: 'stat-item' }, [
                    createElement('div', { className: 'stat-value' }, [`${percentage}%`]),
                    createElement('div', { className: 'stat-label' }, ['Score'])
                ]),
                createElement('div', { className: 'stat-item' }, [
                    createElement('div', { className: 'stat-value' }, [`${timeSpent}s`]),
                    createElement('div', { className: 'stat-label' }, ['Time Spent'])
                ])
            ]),

            createElement('div', { className: 'results-actions' }, [
                createElement('button', {
                    className: 'btn btn-primary',
                    onclick: () => this.retakeQuiz()
                }, ['Retake Quiz']),
                createElement('button', {
                    className: 'btn btn-secondary',
                    onclick: () => Modal.hide(),
                    style: 'margin-left: 1rem;'
                }, ['Close'])
            ])
        ]);

        // Add detailed breakdown if score is not perfect
        if (percentage < 100) {
            const breakdown = this.createAnswerBreakdown();
            resultsContainer.appendChild(breakdown);
        }

        this.container.appendChild(resultsContainer);

        // Mark section as completed if score is good enough
        if (percentage >= 70) {
            SSCPState.progress.markSectionCompleted(
                this.currentQuiz.domainId,
                this.currentQuiz.sectionId
            );
        }

        console.log(`🎯 Quiz completed: ${this.score}/${this.currentQuiz.totalQuestions} (${percentage}%)`);
    },

    createAnswerBreakdown() {
        const breakdown = createElement('div', { className: 'answer-breakdown' }, [
            createElement('h4', {}, ['Review Answers']),
            createElement('div', { className: 'breakdown-hint' }, [
                'Review the questions you missed to improve your understanding.'
            ])
        ]);

        const breakdownList = createElement('div', { className: 'breakdown-list' });

        this.currentQuiz.questions.forEach((question, index) => {
            const answer = this.answers[index];
            if (!answer || answer.isCorrect) return; // Skip correct answers
            
            const item = createElement('div', { className: 'breakdown-item' }, [
                createElement('div', { className: 'breakdown-question' }, [
                    `Q${index + 1}: ${question.question}`
                ]),
                createElement('div', { className: 'breakdown-answers' }, [
                    createElement('div', { className: 'your-answer' }, [
                        `Your answer: ${String.fromCharCode(65 + answer.selected)} - ${question.options[answer.selected]}`
                    ]),
                    createElement('div', { className: 'correct-answer' }, [
                        `Correct answer: ${String.fromCharCode(65 + answer.correct)} - ${question.options[answer.correct]}`
                    ])
                ])
            ]);

            if (question.explanation) {
                item.appendChild(
                    createElement('div', { className: 'breakdown-explanation' }, [
                        question.explanation
                    ])
                );
            }

            breakdownList.appendChild(item);
        });

        breakdown.appendChild(breakdownList);
        return breakdown;
    },

    retakeQuiz() {
        this.init(
            this.container,
            this.currentQuiz.sectionId,
            this.currentQuiz.domainId
        );
    },

    // Utility methods
    getCurrentProgress() {
        if (!this.currentQuiz) return 0;
        return Math.round((this.currentQuestion / this.currentQuiz.totalQuestions) * 100);
    },

    getTimeSpent() {
        if (!this.startTime) return 0;
        return Math.round((Date.now() - this.startTime) / 1000);
    }
};