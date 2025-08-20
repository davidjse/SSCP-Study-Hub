(function(){
  window.$ = (sel, sc=document)=>sc.querySelector(sel);
  window.$el = (tag, attrs={}, children=[])=>{
    const n = document.createElement(tag);
    Object.entries(attrs).forEach(([k,v])=>{
      if(k==='class') n.className=v;
      else if(k.startsWith('on') && typeof v==='function') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k,v);
    });
    for(const c of (Array.isArray(children)?children:[children])){
      if(c==null) continue;
      n.append(c.nodeType?c:document.createTextNode(c));
    }
    return n;
  };
})();