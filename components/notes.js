/**
 * SSCP Study Hub - Rich Text Editor with Image Paste Support
 */
window.Notes = {
    currentNote: null,
    currentDomain: null,
    editor: null,
    toolbar: null,
    autoSaveTimer: null,

    render() {
        const container = createElement('div', { className: 'notes-page' });
        
        // Header
        const header = createElement('div', { className: 'notes-header' }, [
            createElement('h2', { className: 'notes-title' }, ['📝 SSCP Notes']),
            createElement('p', { className: 'notes-subtitle' }, [
                'Personal notes organized by domain. Supports rich text, images, and offline storage.'
            ])
        ]);

        // Toolbar
        const toolbar = this.createToolbar();
        
        // Main content area
        const mainContent = createElement('div', { className: 'notes-main' });
        
        // Sidebar
        const sidebar = this.createSidebar();
        
        // Editor area
        const editorContainer = this.createEditorContainer();
        
        mainContent.appendChild(sidebar);
        mainContent.appendChild(editorContainer);
        
        container.appendChild(header);
        container.appendChild(toolbar);
        container.appendChild(mainContent);
        
        // Initialize after DOM insertion
        setTimeout(() => {
            this.initializeEditor();
            this.loadNotesList();
            this.loadLastOpenNote();
        }, 100);
        
        return container;
    },

    createToolbar() {
        return createElement('div', { className: 'notes-toolbar' }, [
            createElement('div', { className: 'toolbar-group' }, [
                createElement('button', {
                    className: 'toolbar-btn',
                    title: 'Bold (Ctrl+B)',
                    onclick: () => this.formatText('bold')
                }, ['<strong>B</strong>']),
                createElement('button', {
                    className: 'toolbar-btn',
                    title: 'Italic (Ctrl+I)',
                    onclick: () => this.formatText('italic')
                }, ['<em>I</em>']),
                createElement('button', {
                    className: 'toolbar-btn',
                    title: 'Underline (Ctrl+U)',
                    onclick: () => this.formatText('underline')
                }, ['<u>U</u>'])
            ]),
            createElement('div', { className: 'toolbar-separator' }),
            createElement('div', { className: 'toolbar-group' }, [
                createElement('button', {
                    className: 'toolbar-btn',
                    title: 'Bullet List',
                    onclick: () => this.formatText('insertUnorderedList')
                }, ['• List']),
                createElement('button', {
                    className: 'toolbar-btn',
                    title: 'Numbered List',
                    onclick: () => this.formatText('insertOrderedList')
                }, ['1. List'])
            ]),
            createElement('div', { className: 'toolbar-separator' }),
            createElement('div', { className: 'toolbar-group' }, [
                createElement('input', {
                    type: 'file',
                    accept: 'image/*',
                    style: 'display: none;',
                    id: 'imageInput',
                    onchange: (e) => this.insertImageFromFile(e)
                }),
                createElement('button', {
                    className: 'toolbar-btn',
                    title: 'Insert Image',
                    onclick: () => document.getElementById('imageInput').click()
                }, ['🖼️ Image']),
                createElement('button', {
                    className: 'toolbar-btn',
                    title: 'Paste images with Ctrl+V',
                    disabled: true
                }, ['📋 Paste'])
            ]),
            createElement('div', { className: 'toolbar-separator' }),
            createElement('div', { className: 'toolbar-group' }, [
                createElement('button', {
                    className: 'toolbar-btn',
                    title: 'Export as HTML',
                    onclick: () => this.exportNote()
                }, ['💾 Export']),
                createElement('button', {
                    className: 'toolbar-btn',
                    title: 'Print Note',
                    onclick: () => this.printNote()
                }, ['🖨️ Print'])
            ])
        ]);
    },

    createSidebar() {
        return createElement('div', { className: 'notes-sidebar' }, [
            createElement('div', { className: 'sidebar-header' }, [
                createElement('h3', {}, ['My Notes']),
                createElement('button', {
                    className: 'btn btn-small btn-primary',
                    onclick: () => this.createNewNote()
                }, ['+ New Note'])
            ]),
            createElement('div', { className: 'notes-filter' }, [
                createElement('select', {
                    id: 'domainFilter',
                    className: 'domain-filter',
                    onchange: (e) => this.filterByDomain(e.target.value)
                }, [
                    createElement('option', { value: 'all' }, ['All Domains']),
                    createElement('option', { value: 'general' }, ['General Notes']),
                    createElement('option', { value: '1' }, ['Domain 1']),
                    createElement('option', { value: '2' }, ['Domain 2']),
                    createElement('option', { value: '3' }, ['Domain 3']),
                    createElement('option', { value: '4' }, ['Domain 4']),
                    createElement('option', { value: '5' }, ['Domain 5']),
                    createElement('option', { value: '6' }, ['Domain 6']),
                    createElement('option', { value: '7' }, ['Domain 7'])
                ])
            ]),
            createElement('div', { className: 'notes-list', id: 'notesList' })
        ]);
    },

    createEditorContainer() {
        return createElement('div', { className: 'editor-container' }, [
            createElement('div', { className: 'editor-header' }, [
                createElement('input', {
                    type: 'text',
                    className: 'note-title-input',
                    placeholder: 'Note title...',
                    id: 'noteTitle',
                    oninput: () => this.scheduleAutoSave()
                }),
                createElement('div', { className: 'editor-meta' }, [
                    createElement('select', {
                        id: 'noteDomain',
                        className: 'note-domain-select',
                        onchange: () => this.scheduleAutoSave()
                    }, [
                        createElement('option', { value: 'general' }, ['General']),
                        createElement('option', { value: '1' }, ['Domain 1']),
                        createElement('option', { value: '2' }, ['Domain 2']),
                        createElement('option', { value: '3' }, ['Domain 3']),
                        createElement('option', { value: '4' }, ['Domain 4']),
                        createElement('option', { value: '5' }, ['Domain 5']),
                        createElement('option', { value: '6' }, ['Domain 6']),
                        createElement('option', { value: '7' }, ['Domain 7'])
                    ]),
                    createElement('span', { className: 'auto-save-indicator', id: 'autoSaveStatus' })
                ])
            ]),
            createElement('div', {
                className: 'rich-editor',
                contenteditable: 'true',
                id: 'richEditor',
                oninput: () => this.scheduleAutoSave(),
                onpaste: (e) => this.handlePaste(e)
            }),
            createElement('div', { className: 'editor-footer' }, [
                createElement('div', { className: 'word-count', id: 'wordCount' }, ['0 words']),
                createElement('button', {
                    className: 'btn btn-danger btn-small',
                    onclick: () => this.deleteCurrentNote(),
                    id: 'deleteBtn',
                    style: 'display: none;'
                }, ['🗑️ Delete'])
            ])
        ]);
    },

    initializeEditor() {
        this.editor = document.getElementById('richEditor');
        this.setupEditorEventListeners();
        this.updateWordCount();
    },

    setupEditorEventListeners() {
        if (!this.editor) return;

        // Keyboard shortcuts
        this.editor.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch (e.key) {
                    case 'b':
                        e.preventDefault();
                        this.formatText('bold');
                        break;
                    case 'i':
                        e.preventDefault();
                        this.formatText('italic');
                        break;
                    case 'u':
                        e.preventDefault();
                        this.formatText('underline');
                        break;
                    case 's':
                        e.preventDefault();
                        this.saveCurrentNote();
                        break;
                }
            }
        });

        // Update word count on input
        this.editor.addEventListener('input', () => {
            this.updateWordCount();
        });
    },

    handlePaste(e) {
        // Handle image paste
        const items = Array.from(e.clipboardData.items);
        const imageItem = items.find(item => item.type.startsWith('image/'));
        
        if (imageItem) {
            e.preventDefault();
            const file = imageItem.getAsFile();
            this.insertImageFromBlob(file);
            return;
        }

        // Handle text paste - clean formatting
        if (e.clipboardData.getData('text/html')) {
            e.preventDefault();
            const text = e.clipboardData.getData('text/plain');
            document.execCommand('insertText', false, text);
        }
    },

    insertImageFromFile(event) {
        const file = event.target.files[0];
        if (file && file.type.startsWith('image/')) {
            this.insertImageFromBlob(file);
        }
        // Reset input
        event.target.value = '';
    },

    insertImageFromBlob(blob) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = createElement('img', {
                src: e.target.result,
                style: 'max-width: 100%; height: auto; margin: 10px 0;',
                alt: 'Pasted image'
            });
            
            // Insert at cursor position
            if (this.editor) {
                this.editor.focus();
                const selection = window.getSelection();
                if (selection.rangeCount > 0) {
                    const range = selection.getRangeAt(0);
                    range.insertNode(img);
                    range.collapse(false);
                } else {
                    this.editor.appendChild(img);
                }
                this.scheduleAutoSave();
            }
        };
        reader.readAsDataURL(blob);
    },

    formatText(command) {
        document.execCommand(command, false, null);
        this.editor.focus();
        this.scheduleAutoSave();
    },

    updateWordCount() {
        if (!this.editor) return;
        
        const text = this.editor.textContent || '';
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        const wordCountEl = document.getElementById('wordCount');
        if (wordCountEl) {
            wordCountEl.textContent = `${words} words`;
        }
    },

    scheduleAutoSave() {
        if (this.autoSaveTimer) {
            clearTimeout(this.autoSaveTimer);
        }
        
        // Show saving indicator
        const indicator = document.getElementById('autoSaveStatus');
        if (indicator) {
            indicator.textContent = 'Saving...';
            indicator.className = 'auto-save-indicator saving';
        }
        
        this.autoSaveTimer = setTimeout(() => {
            this.saveCurrentNote();
        }, 2000); // Auto-save after 2 seconds of inactivity
    },

    saveCurrentNote() {
        const title = document.getElementById('noteTitle')?.value || 'Untitled Note';
        const domain = document.getElementById('noteDomain')?.value || 'general';
        const content = this.editor?.innerHTML || '';
        
        if (!content.trim() && !title.trim()) return;

        const note = {
            id: this.currentNote?.id || this.generateNoteId(),
            title: title,
            domain: domain,
            content: content,
            lastModified: Date.now(),
            created: this.currentNote?.created || Date.now()
        };

        this.currentNote = note;
        this.saveNoteToStorage(note);
        this.updateSaveIndicator('saved');
        this.loadNotesList(); // Refresh sidebar
        
        // Show delete button for existing notes
        const deleteBtn = document.getElementById('deleteBtn');
        if (deleteBtn) {
            deleteBtn.style.display = 'block';
        }
    },

    generateNoteId() {
        return 'note_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    },

    saveNoteToStorage(note) {
        try {
            const notes = this.getAllNotes();
            notes[note.id] = note;
            localStorage.setItem('sscp-notes', JSON.stringify(notes));
        } catch (error) {
            console.error('Failed to save note:', error);
            this.updateSaveIndicator('error');
        }
    },

    getAllNotes() {
        try {
            const stored = localStorage.getItem('sscp-notes');
            return stored ? JSON.parse(stored) : {};
        } catch (error) {
            console.error('Failed to load notes:', error);
            return {};
        }
    },

    loadNotesList() {
        const notesList = document.getElementById('notesList');
        const domainFilter = document.getElementById('domainFilter')?.value || 'all';
        
        if (!notesList) return;

        const notes = this.getAllNotes();
        const filteredNotes = Object.values(notes)
            .filter(note => domainFilter === 'all' || note.domain === domainFilter)
            .sort((a, b) => b.lastModified - a.lastModified);

        notesList.innerHTML = '';

        if (filteredNotes.length === 0) {
            notesList.appendChild(
                createElement('div', { className: 'no-notes' }, [
                    'No notes found. Create your first note!'
                ])
            );
            return;
        }

        filteredNotes.forEach(note => {
            const noteItem = createElement('div', {
                className: `note-item ${this.currentNote?.id === note.id ? 'active' : ''}`,
                onclick: () => this.loadNote(note)
            }, [
                createElement('div', { className: 'note-item-title' }, [note.title]),
                createElement('div', { className: 'note-item-meta' }, [
                    createElement('span', { className: 'note-domain' }, [
                        note.domain === 'general' ? 'General' : `Domain ${note.domain}`
                    ]),
                    createElement('span', { className: 'note-date' }, [
                        new Date(note.lastModified).toLocaleDateString()
                    ])
                ])
            ]);
            notesList.appendChild(noteItem);
        });
    },

    loadNote(note) {
        // Save current note first
        if (this.currentNote && this.hasUnsavedChanges()) {
            this.saveCurrentNote();
        }

        this.currentNote = note;
        
        // Update form fields
        const titleInput = document.getElementById('noteTitle');
        const domainSelect = document.getElementById('noteDomain');
        const deleteBtn = document.getElementById('deleteBtn');
        
        if (titleInput) titleInput.value = note.title;
        if (domainSelect) domainSelect.value = note.domain;
        if (this.editor) this.editor.innerHTML = note.content;
        if (deleteBtn) deleteBtn.style.display = 'block';
        
        this.updateWordCount();
        this.loadNotesList(); // Refresh to show active state
        
        // Store last opened note
        localStorage.setItem('sscp-last-note', note.id);
    },

    loadLastOpenNote() {
        const lastNoteId = localStorage.getItem('sscp-last-note');
        if (lastNoteId) {
            const notes = this.getAllNotes();
            const lastNote = notes[lastNoteId];
            if (lastNote) {
                this.loadNote(lastNote);
            }
        }
    },

    createNewNote() {
        // Save current note if has changes
        if (this.currentNote && this.hasUnsavedChanges()) {
            this.saveCurrentNote();
        }

        // Clear form
        this.currentNote = null;
        const titleInput = document.getElementById('noteTitle');
        const domainSelect = document.getElementById('noteDomain');
        const deleteBtn = document.getElementById('deleteBtn');
        
        if (titleInput) titleInput.value = '';
        if (domainSelect) domainSelect.value = 'general';
        if (this.editor) this.editor.innerHTML = '';
        if (deleteBtn) deleteBtn.style.display = 'none';
        
        this.updateWordCount();
        this.loadNotesList();
        
        // Focus title input
        if (titleInput) titleInput.focus();
    },

    deleteCurrentNote() {
        if (!this.currentNote) return;
        
        if (confirm('Are you sure you want to delete this note? This action cannot be undone.')) {
            try {
                const notes = this.getAllNotes();
                delete notes[this.currentNote.id];
                localStorage.setItem('sscp-notes', JSON.stringify(notes));
                
                this.createNewNote(); // Clear form and load list
                console.log('Note deleted successfully');
            } catch (error) {
                console.error('Failed to delete note:', error);
                alert('Failed to delete note. Please try again.');
            }
        }
    },

    filterByDomain(domain) {
        this.loadNotesList();
    },

    hasUnsavedChanges() {
        if (!this.currentNote) return true; // New note with content
        
        const currentTitle = document.getElementById('noteTitle')?.value || '';
        const currentDomain = document.getElementById('noteDomain')?.value || 'general';
        const currentContent = this.editor?.innerHTML || '';
        
        return (
            currentTitle !== this.currentNote.title ||
            currentDomain !== this.currentNote.domain ||
            currentContent !== this.currentNote.content
        );
    },

    updateSaveIndicator(status) {
        const indicator = document.getElementById('autoSaveStatus');
        if (!indicator) return;
        
        switch (status) {
            case 'saving':
                indicator.textContent = 'Saving...';
                indicator.className = 'auto-save-indicator saving';
                break;
            case 'saved':
                indicator.textContent = 'Saved';
                indicator.className = 'auto-save-indicator saved';
                setTimeout(() => {
                    indicator.textContent = '';
                    indicator.className = 'auto-save-indicator';
                }, 2000);
                break;
            case 'error':
                indicator.textContent = 'Save failed';
                indicator.className = 'auto-save-indicator error';
                break;
        }
    },

    exportNote() {
        if (!this.currentNote) {
            alert('No note to export');
            return;
        }
        
        const html = `
<!DOCTYPE html>
<html>
<head>
    <title>${this.currentNote.title}</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
        img { max-width: 100%; height: auto; }
    </style>
</head>
<body>
    <h1>${this.currentNote.title}</h1>
    <p><strong>Domain:</strong> ${this.currentNote.domain === 'general' ? 'General' : 'Domain ' + this.currentNote.domain}</p>
    <p><strong>Last Modified:</strong> ${new Date(this.currentNote.lastModified).toLocaleString()}</p>
    <hr>
    ${this.currentNote.content}
</body>
</html>`;
        
        const blob = new Blob([html], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = createElement('a', {
            href: url,
            download: `${this.currentNote.title.replace(/[^a-z0-9]/gi, '_')}.html`
        });
        a.click();
        URL.revokeObjectURL(url);
    },

    printNote() {
        if (!this.currentNote) {
            alert('No note to print');
            return;
        }
        
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
            <head>
                <title>Print: ${this.currentNote.title}</title>
                <style>
                    body { font-family: Arial, sans-serif; }
                    img { max-width: 100%; height: auto; }
                </style>
            </head>
            <body>
                <h1>${this.currentNote.title}</h1>
                ${this.currentNote.content}
            </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.print();
    }
};