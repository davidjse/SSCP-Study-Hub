/**
 * Modal Component
 */
window.Modal = {
  current: null,
  
  show(content, options = {}) {
    this.hide(); // Close any existing modal
    
    const modal = createElement('div', { className: 'modal show' }, [
      createElement('div', { className: 'modal-content' }, [
        createElement('button', {
          className: 'close',
          onclick: () => this.hide()
        }, ['×']),
        content
      ])
    ]);
    
    document.body.appendChild(modal);
    this.current = modal;
    
    // Close on background click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) this.hide();
    });
  },
  
  hide() {
    if (this.current) {
      this.current.remove();
      this.current = null;
    }
  }
};