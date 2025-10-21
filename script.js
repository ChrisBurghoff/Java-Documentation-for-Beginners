// Java Documentation - Interactive Learning Platform
// JavaScript für interaktive Funktionalität

class JavaDocumentation {
    constructor() {
        this.currentTopic = 1;
        this.topics = new Map();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeTopics();
        this.showTopic(1); // Starte mit Thema 1
    }

    setupEventListeners() {
        // Topic Navigation
        document.querySelectorAll('.topic-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const topicId = parseInt(e.currentTarget.dataset.topic);
                this.showTopic(topicId);
            });
        });

        // Copy Button Funktionalität
        document.addEventListener('click', (e) => {
            if (e.target.closest('.copy-btn')) {
                const button = e.target.closest('.copy-btn');
                const codeId = button.getAttribute('onclick').match(/copyCode\('([^']+)'\)/)[1];
                this.copyCode(codeId);
            }
        });

        // Keyboard Navigation
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case '1':
                        e.preventDefault();
                        this.showTopic(1);
                        break;
                    case '2':
                        e.preventDefault();
                        this.showTopic(2);
                        break;
                    case '3':
                        e.preventDefault();
                        this.showTopic(3);
                        break;
                    case '4':
                        e.preventDefault();
                        this.showTopic(4);
                        break;
                    case '5':
                        e.preventDefault();
                        this.showTopic(5);
                        break;
                }
            }
        });

        // Smooth Scrolling für interne Links
        document.addEventListener('click', (e) => {
            if (e.target.matches('a[href^="#"]')) {
                e.preventDefault();
                const targetId = e.target.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    }

    initializeTopics() {
        // Topic-Daten initialisieren
        this.topics.set(1, {
            title: "Introduction to Java",
            description: "Grundlagen der Java-Programmierung",
            completed: false,
            content: "topic-1"
        });

        // Weitere Topics werden hier hinzugefügt
        for (let i = 2; i <= 10; i++) {
            this.topics.set(i, {
                title: `Topic ${i}`,
                description: "Coming soon...",
                completed: false,
                content: `topic-${i}`
            });
        }
    }

    showTopic(topicId) {
        // Aktuelles Topic ausblenden
        const currentContent = document.querySelector('.topic-content.active');
        if (currentContent) {
            currentContent.classList.remove('active');
        }

        // Neues Topic anzeigen
        const newContent = document.getElementById(`topic-${topicId}`);
        if (newContent) {
            newContent.classList.add('active');
            this.currentTopic = topicId;
        }

        // Navigation aktualisieren
        this.updateNavigation(topicId);

        // Scroll zum Anfang
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Analytics Event (falls gewünscht)
        this.trackTopicView(topicId);
    }

    updateNavigation(topicId) {
        // Alle Topic-Items deaktivieren
        document.querySelectorAll('.topic-item').forEach(item => {
            item.classList.remove('active');
        });

        // Aktuelles Topic aktivieren
        const activeItem = document.querySelector(`[data-topic="${topicId}"]`);
        if (activeItem) {
            activeItem.classList.add('active');
        }
    }

    copyCode(codeId) {
        const codeElement = document.getElementById(codeId);
        if (!codeElement) {
            console.error(`Code element with id '${codeId}' not found`);
            return;
        }

        const code = codeElement.textContent;
        
        // Moderne Clipboard API verwenden
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(code).then(() => {
                this.showCopySuccess(codeId);
            }).catch(err => {
                console.error('Failed to copy code: ', err);
                this.fallbackCopyTextToClipboard(code, codeId);
            });
        } else {
            // Fallback für ältere Browser
            this.fallbackCopyTextToClipboard(code, codeId);
        }
    }

    fallbackCopyTextToClipboard(text, codeId) {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        
        // Textarea außerhalb des sichtbaren Bereichs platzieren
        textArea.style.top = "0";
        textArea.style.left = "0";
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            const successful = document.execCommand('copy');
            if (successful) {
                this.showCopySuccess(codeId);
            } else {
                this.showCopyError(codeId);
            }
        } catch (err) {
            console.error('Fallback: Oops, unable to copy', err);
            this.showCopyError(codeId);
        }
        
        document.body.removeChild(textArea);
    }

    showCopySuccess(codeId) {
        const button = document.querySelector(`[onclick="copyCode('${codeId}')"]`);
        if (button) {
            const originalText = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check"></i> Kopiert!';
            button.classList.add('copied');
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.classList.remove('copied');
            }, 2000);
        }

        // Toast Notification
        this.showToast('Code erfolgreich kopiert!', 'success');
    }

    showCopyError(codeId) {
        const button = document.querySelector(`[onclick="copyCode('${codeId}')"]`);
        if (button) {
            const originalText = button.innerHTML;
            button.innerHTML = '<i class="fas fa-times"></i> Fehler';
            button.style.background = '#f85149';
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.style.background = '';
            }, 2000);
        }

        this.showToast('Fehler beim Kopieren des Codes', 'error');
    }

    showToast(message, type = 'info') {
        // Bestehende Toasts entfernen
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }

        // Toast erstellen
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <div class="toast-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;

        // Toast-Styles hinzufügen
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#238636' : type === 'error' ? '#f85149' : '#1f6feb'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
            z-index: 1000;
            animation: slideInRight 0.3s ease-out;
            max-width: 300px;
        `;

        document.body.appendChild(toast);

        // Toast nach 3 Sekunden entfernen
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }

    trackTopicView(topicId) {
        // Hier könnte Analytics-Code eingefügt werden
        console.log(`Topic ${topicId} viewed`);
        
        // Local Storage für Fortschritt
        const progress = JSON.parse(localStorage.getItem('javaDocProgress') || '{}');
        progress[`topic_${topicId}`] = {
            viewed: true,
            timestamp: new Date().toISOString()
        };
        localStorage.setItem('javaDocProgress', JSON.stringify(progress));
    }

    // Utility-Funktionen
    getCurrentTopic() {
        return this.currentTopic;
    }

    getTopicProgress() {
        return JSON.parse(localStorage.getItem('javaDocProgress') || '{}');
    }

    // Keyboard Shortcuts anzeigen
    showKeyboardShortcuts() {
        const shortcuts = [
            { key: 'Ctrl + 1-5', description: 'Zwischen Themen 1-5 wechseln' },
            { key: 'Ctrl + C', description: 'Code kopieren (wenn fokussiert)' },
            { key: 'Esc', description: 'Modals schließen' }
        ];

        console.table(shortcuts);
    }
}

// CSS für Toast-Animationen hinzufügen
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .toast-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .toast-content i {
        font-size: 1.1rem;
    }
`;
document.head.appendChild(style);

// Globale Funktionen für HTML onclick-Attribute
function showTopic(topicId) {
    if (window.javaDoc) {
        window.javaDoc.showTopic(topicId);
    }
}

function copyCode(codeId) {
    if (window.javaDoc) {
        window.javaDoc.copyCode(codeId);
    }
}

// Initialisierung beim Laden der Seite
document.addEventListener('DOMContentLoaded', () => {
    window.javaDoc = new JavaDocumentation();
    
    // Keyboard Shortcuts in der Konsole anzeigen
    console.log('%cJava Documentation Platform', 'color: #f89820; font-size: 20px; font-weight: bold;');
    console.log('Verwenden Sie window.javaDoc.showKeyboardShortcuts() für verfügbare Tastenkürzel');
    
    // Service Worker für Offline-Funktionalität (optional)
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(err => {
            console.log('Service Worker registration failed: ', err);
        });
    }
});

// Error Handling
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    if (window.javaDoc) {
        window.javaDoc.showToast('Ein Fehler ist aufgetreten', 'error');
    }
});

// Performance Monitoring
window.addEventListener('load', () => {
    if ('performance' in window) {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
    }
});

// Export für Module-Systeme
if (typeof module !== 'undefined' && module.exports) {
    module.exports = JavaDocumentation;
}

