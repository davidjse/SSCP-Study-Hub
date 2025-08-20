(function(){
  window.DashboardPage = function(){
    const data = (window.SSCP_DOMAINS||{domains:[]}).domains;
    const root = $el('div');
    const header = $el('div',{class:'header'},[
      $el('div',{class:'brand'},[ $el('div',{class:'logo'}), $el('h1',{},'SSCP Study Hub') ]),
      $el('div',{class:'pills'},[ 
        $el('span',{class:'pill'},'Study'), 
        $el('span',{class:'pill'},'Quiz'), 
        $el('span',{class:'pill'},'Flashcards') 
      ])
    ]);
    root.append(header);
    const grid = $el('div',{class:'grid'});
    data.forEach(d=>{
      grid.appendChild(DomainCard({ id:d.id, title:d.title, subtitle:d.subtitle, color:d.color, sections:d.sections, disabled:d.id!==1 }));
    });
    root.append(grid);
    return root;
  };
})();