(function(){
  function Quiz(items){ const wrap=$el('div'); items.forEach((q,i)=>{ const sec=$el('div',{class:'section'}); sec.append($el('strong',{},(i+1)+'. '+q.question)); const c=$el('div',{style:'margin-top:8px'}); (q.choices||[]).forEach((choice,idx)=>{ const b=$el('button',{class:'small',style:'display:block;margin:6px 0;border:1px solid #e5e7eb;background:#fff', onclick:()=>{const ok=(idx===q.answerIndex); b.textContent=(ok?'✓ ':'✗ ')+b.textContent; b.style.borderColor= ok?'#10b981':'#ef4444'; if(q.explain) sec.append($el('div',{class:'small',style:'margin-top:6px'},q.explain));}}, String.fromCharCode(65+idx)+'. '+choice); c.append(b); }); sec.append(c); wrap.append(sec); }); return wrap; }
  function Flashcards(cards){ const grid=$el('div',{class:'grid'}); (cards||[]).forEach(c=>{ const card=$el('div',{class:'domain-card'}); const f=$el('div',{style:'font-weight:700'},c.front); const b=$el('div',{class:'small',style:'display:none;margin-top:8px'},c.back); const btn=$el('button',{class:'view-details-btn',onclick:()=>{const show=b.style.display==='none'; b.style.display=show?'block':'none'; btn.textContent=show?'Hide':'Show';}},'Show'); card.append(f,b,btn); grid.append(card); }); return grid; }

  function Modal(){ const overlay=$el('div',{class:'modal'}); const card=$el('div',{class:'modal-card'}); overlay.append(card); overlay.addEventListener('click',(e)=>{ if(e.target===overlay) overlay.classList.remove('show'); }); return { overlay, card }; }

  window.DomainPage = function({ id }){
    const d1 = window.SSCP_DOMAIN1 || {};
    const quiz = (window.SSCP_D1_QUIZ||{items:[]}).items;
    const cards = (window.SSCP_D1_CARDS||{cards:[]}).cards;
    const domain = d1;

    const root=$el('div');
    const hero=$el('div',{class:'hero'},[
      $el('a',{href:'#/',class:'small'},'← Back'),
      $el('h2',{}, domain.title || ('Domain '+id)),
      domain.subtitle? $el('div',{class:'small'}, domain.subtitle): null,
      $el('div',{class:'actions'},[
        $el('button',{class:'btn study',onclick:()=>{active=0; renderBody();}},'Study'),
        $el('button',{class:'btn quiz',onclick:()=>{active=1; renderBody();}},'Quiz'),
        $el('button',{class:'btn flash',onclick:()=>{active=2; renderBody();}},'Flashcards')
      ])
    ]);
    root.append(hero);

    const tabs=$el('div',{class:'tabs'}); ['Study','Quiz','Flashcards'].forEach((t,i)=>{ const b=$el('div',{class:'tab'+(i===0?' active':''), onclick:()=>{active=i; renderTabs(); renderBody();}},t); tabs.append(b); }); root.append(tabs);
    const body=$el('div'); root.append(body);
    const modal=Modal(); root.append(modal.overlay);

    function renderTabs(){ Array.from(tabs.children).forEach((el,i)=>{ el.classList.toggle('active', i===active); }); }
    function renderStudy(){
      const wrap=$el('div');
      const search=$el('input',{type:'search',placeholder:'Search sections...'}); wrap.append(search);
      const list=$el('div'); wrap.append(list);
      const sections = (domain.sections||[]);
      function match(s,kw){ if(!kw) return true; kw=kw.toLowerCase(); return (s.id?.toLowerCase().includes(kw) || s.title?.toLowerCase().includes(kw) || s.description?.toLowerCase().includes(kw) || (s.topics||[]).some(t=>t.toLowerCase().includes(kw))); }
      function paint(kw){ list.innerHTML=''; sections.filter(s=>match(s,kw)).forEach(s=>{ const sec=$el('div',{class:'section'}); sec.append($el('div',{class:'small'},s.id||'')); sec.append($el('h3',{},s.title||'')); if(s.description) sec.append($el('p',{},s.description)); if(s.topics?.length){ const ul=$el('ul'); s.topics.forEach(t=>ul.append($el('li',{},t))); sec.append(ul); } if(s.concepts?.length){ const ul=$el('ul'); s.concepts.forEach(c=>{ const li=$el('li'); li.append($el('strong',{},c.title||c.term||'')); if(c.definition) li.append(document.createTextNode(': '+c.definition)); ul.append(li);}); sec.append($el('div',{class:'small'},'Key Concepts:'), ul);} const open=$el('button',{class:'view-details-btn',onclick:()=>{ modal.card.innerHTML=''; modal.card.append(sec.cloneNode(true)); modal.overlay.classList.add('show'); }},'Open'); sec.append(open); list.append(sec); }); }
      search.addEventListener('input',()=>paint(search.value.trim())); paint(''); return wrap;
    }
    function renderBody(){ body.innerHTML=''; if(active===0) body.append(renderStudy()); else if(active===1) body.append(Quiz(quiz)); else body.append(Flashcards(cards)); }
    let active=0; renderBody();

    return root;
  };
})();