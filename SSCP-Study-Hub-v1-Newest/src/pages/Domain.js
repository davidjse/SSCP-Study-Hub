/**
 * Domain Page Component
 */
window.DomainPage = function(domainId) {
  const domain = window.SSCP_DATA.domains[domainId];
  
  if (!domain) {
    return createElement('div', { className: 'error' }, [
      createElement('h2', {}, ['Domain not found']),
      createElement('button', {
        onclick: () => window.SSCPRouter.navigate('/')
      }, ['Back to Dashboard'])
    ]);
  }
  
  const container = createElement('div', { className: 'container' });
  
  // Header
  const header = createElement('header', { className: 'hero' }, [
    createElement('h2', {}, [domain.title]),
    createElement('p', {}, [domain.subtitle])
  ]);
  
  // Search
  const searchDiv = createElement('div', { className: 'search' }, [
    createElement('input', {
      className: 'search-input',
      placeholder: 'Search sections and topics...'
    })
  ]);
  
  // Sections grid
  const sectionsGrid = createElement('section', { className: 'grid sections' });
  
  const renderSections = () => {
    domain.sections.forEach(section => {
      const card = createElement('article', { className: 'card section' }, [
        createElement('div', { className: 'section-header' }, [
          createElement('span', { className: 'pill' }, [section.id]),
          createElement('h3', {}, [section.title])
        ]),
        createElement('p', { className: 'muted' }, [section.description]),
        createElement('div', { className: 'actions' }, [
          createElement('button', {
            className: 'btn',
            onclick: () => openStudy(section)
          }, ['📘 Study']),
          createElement('button', {
            className: 'btn',
            onclick: () => openQuiz(section.id, domainId)
          }, ['🧠 Quiz']),
          createElement('button', {
            className: 'btn',
            onclick: () => openFlashcards(section.id, domainId)
          }, ['🗂️ Flashcards'])
        ])
      ]);
      sectionsGrid.appendChild(card);
    });
  };
  
  const openStudy = (section) => {
    const content = createElement('div', {}, [
      createElement('h2', {}, [section.title]),
      createElement('p', { className: 'muted' }, [section.description])
    ]);
    
    if (section.concepts) {
      section.concepts.forEach(concept => {
        const conceptDiv = createElement('div', { className: 'concept' }, [
          createElement('h4', {}, [concept.title]),
          createElement('p', {}, [concept.definition])
        ]);
        content.appendChild(conceptDiv);
      });
    }
    
    window.Modal.show(content);
  };
  
  const openQuiz = (sectionId, domainId) => {
    const quizContent = window.QuizComponent.render(sectionId, domainId);
    window.Modal.show(quizContent);
  };
  
  const openFlashcards = (sectionId, domainId) => {
    // TODO: Implement flashcards component
    window.Modal.show(createElement('p', {}, ['Flashcards coming soon...']));
  };
  
  // Back button
  const backBtn = createElement('button', {
    className: 'btn ghost',
    onclick: () => window.SSCPRouter.navigate('/'),
    style: 'margin: 20px 0;'
  }, ['← Back to Dashboard']);
  
  container.appendChild(backBtn);
  container.appendChild(header);
  container.appendChild(searchDiv);
  container.appendChild(sectionsGrid);
  
  // Render sections after DOM insertion
  setTimeout(renderSections, 0);
  
  return container;
};