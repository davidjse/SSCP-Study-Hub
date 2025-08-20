(function(){
  window.DomainCard = function({ id, title, subtitle, color, sections, disabled }){
    const card = $el('div', { class:'domain-card' });
    const h = $el('div', { class:'domain-title' }, [
      $el('span', { class:'domain-number' }, id+'.'),
      title
    ]);
    const sub = $el('div', { class:'domain-subtitle' }, subtitle||'');
    const btn = $el('button', { class:'view-details-btn', style:`background:${color}`, onclick:()=>{
      if(disabled){ alert('Domain '+id+' coming soon!'); return; }
      location.hash = '#/domain/'+id;
    }}, 'View Details');
    if(disabled) btn.setAttribute('disabled', 'true');
    card.append(h, sub, btn);
    return card;
  };
})();