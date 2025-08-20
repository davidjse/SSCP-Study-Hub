/**
 * Quiz Component
 */
window.QuizComponent = {
  render(sectionId, domainId) {
    const questions = window.SSCP_QUIZ[domainId]?.[sectionId] || [];
    
    if (questions.length === 0) {
      return createElement('p', {}, ['No quiz available for this section.']);
    }
    
    let currentIndex = 0;
    let score = 0;
    
    const container = createElement('div', { className: 'quiz-container' });
    
    const renderQuestion = () => {
      const q = questions[currentIndex];
      container.innerHTML = '';
      
      container.appendChild(createElement('h3', {}, [`Quiz: Question ${currentIndex + 1} of ${questions.length}`]));
      container.appendChild(createElement('div', { className: 'question' }, [q.question]));
      
      const optionsDiv = createElement('div', { className: 'quiz-options' });
      q.options.forEach((option, index) => {
        const button = createElement('button', {
          className: 'quiz-option',
          onclick: () => handleAnswer(index)
        }, [`${String.fromCharCode(65 + index)}. ${option}`]);
        optionsDiv.appendChild(button);
      });
      container.appendChild(optionsDiv);
    };
    
    const handleAnswer = (selectedIndex) => {
      const q = questions[currentIndex];
      const correct = selectedIndex === q.correct;
      if (correct) score++;
      
      // Show result and explanation
      const buttons = container.querySelectorAll('.quiz-option');
      buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.correct) btn.classList.add('correct');
        else if (i === selectedIndex) btn.classList.add('wrong');
      });
      
      if (q.explanation) {
        container.appendChild(createElement('div', { className: 'explanation' }, [q.explanation]));
      }
      
      setTimeout(() => {
        if (currentIndex < questions.length - 1) {
          currentIndex++;
          renderQuestion();
        } else {
          showResults();
        }
      }, 2000);
    };
    
    const showResults = () => {
      container.innerHTML = '';
      container.appendChild(createElement('div', { className: 'quiz-results' }, [
        createElement('h3', {}, ['Quiz Complete!']),
        createElement('p', {}, [`Score: ${score} / ${questions.length}`]),
        createElement('button', {
          onclick: () => window.Modal.hide()
        }, ['Close'])
      ]));
    };
    
    renderQuestion();
    return container;
  }
};