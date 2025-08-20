(function(){
  window.SSCP_router = function mount(el){
    function render(){
      const hash = location.hash || '#/';
      el.innerHTML='';
      if(hash.startsWith('#/domain/')){
        const id = hash.split('/')[2];
        el.appendChild(window.DomainPage({ id }));
      }else{
        el.appendChild(window.DashboardPage());
      }
    }
    window.addEventListener('hashchange', render);
    render();
  };
})();