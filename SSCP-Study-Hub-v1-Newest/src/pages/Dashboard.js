/**
 * Dashboard Page Component
 */
window.DashboardPage = function() {
  const container = createElement('div', { className: 'container' });
  
  // Header
  const header = createElement('header', { className: 'center' }, [
    createElement('h1', { className: 'title' }, ['SSCP Study Hub']),
    createElement('p', { className: 'subtitle' }, ['Systems Security Certified Practitioner - Complete Interactive Learning Path'])
  ]);
  
  // Search
  const searchDiv = createElement('div', { className: 'search' }, [
    createElement('input', {
      className: 'search-input',
      placeholder: 'Search domains, topics, or concepts...',
      oninput: (e) => filterDomains(e.target.value)
    })
  ]);
  
  // Domains grid
  const domainsGrid = createElement('section', { 
    className: 'grid domains',
    id: 'domainsGrid'
  });
  
  const renderDomains = () => {
    domainsGrid.innerHTML = '';
    
    Object.values(window.SSCP_DATA.domains).forEach(domain => {
      const card = createElement('div', { className: `card dom border-d${domain.id}` }, [
        createElement('div', { className: 'dom-head' }, [
          createElement('div', { className: `dom-num d${domain.id}` }, [`${domain.id}.`]),
          createElement('h3', { className: 'dom-title' }, [domain.title])
        ]),
        createElement('p', { className: 'dom-sub' }, [domain.subtitle]),
        createElement('button', {
          className: 'btn dark',
          onclick: () => window.SSCPRouter.navigate(`/domain/${domain.id}`)
        }, ['View Details'])
      ]);
      domainsGrid.appendChild(card);
    });
  };
  
  const filterDomains = (query) => {
    // TODO: Implement search filtering
    console.log('Searching for:', query);
  };
  
  // Overview panel
  const overview = createElement('section', { className: 'panel overview' }, [
    createElement('h3', {}, ['🎯 SSCP Certification Overview']),
    createElement('p', {}, ['Systems Security Certified Practitioner - Hands-on cybersecurity skills for IT professionals']),
    createElement('div', { className: 'grid stats' }, [
      createElement('div', { className: 'stat' }, [
        createElement('div', { className: 'num' }, ['7']),
        createElement('div', { className: 'desc' }, ['Comprehensive Domains'])
      ]),
      createElement('div', { className: 'stat' }, [
        createElement('div', { className: 'num' }, ['125']),
        createElement('div', { className: 'desc' }, ['Exam Questions'])
      ])
    ])
  ]);
  
  container.appendChild(header);
  container.appendChild(searchDiv);
  container.appendChild(domainsGrid);
  container.appendChild(overview);
  
  // Render domains after appending to DOM
  setTimeout(renderDomains, 0);
  
  return container;
};