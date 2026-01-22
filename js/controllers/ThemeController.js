// Theme Controller - Manages dark/light theme
export class ThemeController {
    constructor() {
        this.currentTheme = 'light';
        this.themeKey = 'css-text-styling-theme';
    }
    
    init() {
        // Load saved theme
        const saved = this.loadTheme();
        if (saved) {
            this.currentTheme = saved;
            this.applyTheme(saved);
        }
        
        // Update button icon
        this.updateThemeIcon();
    }
    
    toggle() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(this.currentTheme);
        this.saveTheme(this.currentTheme);
        this.updateThemeIcon();
        
        // Animate transition
        this.animateThemeTransition();
    }
    
    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
    }
    
    updateThemeIcon() {
        const button = document.getElementById('themeToggle');
        if (!button) return;
        
        const icon = button.querySelector('i');
        if (!icon) return;
        
        if (this.currentTheme === 'dark') {
            icon.className = 'fas fa-sun';
            button.setAttribute('title', 'Switch to Light Mode');
        } else {
            icon.className = 'fas fa-moon';
            button.setAttribute('title', 'Switch to Dark Mode');
        }
    }
    
    animateThemeTransition() {
        document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    }
    
    saveTheme(theme) {
        try {
            localStorage.setItem(this.themeKey, theme);
        } catch (e) {
            console.warn('Could not save theme preference');
        }
    }
    
    loadTheme() {
        try {
            return localStorage.getItem(this.themeKey);
        } catch (e) {
            console.warn('Could not load theme preference');
            return null;
        }
    }
    
    getCurrentTheme() {
        return this.currentTheme;
    }
    
    isDarkMode() {
        return this.currentTheme === 'dark';
    }
}