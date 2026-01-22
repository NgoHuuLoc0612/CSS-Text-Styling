// Main Application Module
import { StyleController } from './controllers/StyleController.js';
import { UIController } from './controllers/UIController.js';
import { PresetController } from './controllers/PresetController.js';
import { ThemeController } from './controllers/ThemeController.js';
import { ExportController } from './controllers/ExportController.js';
import { AnimationController } from './controllers/AnimationController.js';
import { ToastService } from './services/ToastService.js';
import { StateManager } from './services/StateManager.js';

class App {
    constructor() {
        this.state = new StateManager();
        this.toast = new ToastService();
        
        // Initialize controllers
        this.styleController = new StyleController(this.state, this.toast);
        this.uiController = new UIController(this.state, this.toast);
        this.presetController = new PresetController(this.state, this.styleController, this.toast);
        this.themeController = new ThemeController();
        this.exportController = new ExportController(this.state, this.toast);
        this.animationController = new AnimationController(this.state);
        
        this.init();
    }
    
    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }
    
    setup() {
        console.log('Initializing CSS Text Styling Tool...');
        
        // Initialize all controllers
        this.uiController.init();
        this.styleController.init();
        this.presetController.init();
        this.themeController.init();
        this.exportController.init();
        this.animationController.init();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Apply initial styles
        this.styleController.applyAllStyles();
        
        console.log('Application initialized successfully!');
        this.toast.show('Welcome to CSS Text Styling Tool!', 'success');
    }
    
    setupEventListeners() {
        // Font settings
        this.addListener('fontFamily', 'change', (e) => {
            this.styleController.updateStyle('fontFamily', e.target.value);
        });
        
        this.addListener('fontSize', 'input', (e) => {
            this.styleController.updateStyle('fontSize', `${e.target.value}px`);
            document.getElementById('fontSizeValue').textContent = `${e.target.value}px`;
        });
        
        this.addListener('fontWeight', 'change', (e) => {
            this.styleController.updateStyle('fontWeight', e.target.value);
        });
        
        // Font style buttons
        document.querySelectorAll('[data-style]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleToggleGroup(e.target, '[data-style]');
                const style = e.target.dataset.style;
                this.styleController.updateStyle('fontStyle', style);
            });
        });
        
        // Text properties
        this.addListener('textTransform', 'change', (e) => {
            this.styleController.updateStyle('textTransform', e.target.value);
        });
        
        // Text decoration buttons
        document.querySelectorAll('[data-decoration]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleToggleGroup(e.target, '[data-decoration]');
                const decoration = e.target.dataset.decoration;
                this.styleController.updateStyle('textDecoration', decoration);
            });
        });
        
        // Text align buttons
        document.querySelectorAll('[data-align]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleToggleGroup(e.target, '[data-align]');
                const align = e.target.dataset.align;
                this.styleController.updateStyle('textAlign', align);
            });
        });
        
        this.addListener('lineHeight', 'input', (e) => {
            this.styleController.updateStyle('lineHeight', e.target.value);
            document.getElementById('lineHeightValue').textContent = e.target.value;
        });
        
        this.addListener('letterSpacing', 'input', (e) => {
            this.styleController.updateStyle('letterSpacing', `${e.target.value}px`);
            document.getElementById('letterSpacingValue').textContent = `${e.target.value}px`;
        });
        
        this.addListener('wordSpacing', 'input', (e) => {
            this.styleController.updateStyle('wordSpacing', `${e.target.value}px`);
            document.getElementById('wordSpacingValue').textContent = `${e.target.value}px`;
        });
        
        // Colors
        this.addListener('textColor', 'input', (e) => {
            this.styleController.updateStyle('color', e.target.value);
        });
        
        this.addListener('bgColor', 'input', (e) => {
            this.styleController.updateStyle('backgroundColor', e.target.value);
        });
        
        // Gradient
        this.addListener('applyGradient', 'click', () => {
            const color1 = document.getElementById('gradientColor1').value;
            const color2 = document.getElementById('gradientColor2').value;
            const gradient = `linear-gradient(135deg, ${color1}, ${color2})`;
            this.styleController.updateStyle('background', gradient);
            this.toast.show('Gradient applied!', 'success');
        });
        
        // Shadow
        this.addListener('enableShadow', 'change', (e) => {
            const controls = document.getElementById('shadowControls');
            controls.style.display = e.target.checked ? 'block' : 'none';
            if (e.target.checked) {
                this.updateTextShadow();
            } else {
                this.styleController.updateStyle('textShadow', 'none');
            }
        });
        
        ['shadowX', 'shadowY', 'shadowBlur', 'shadowColor'].forEach(id => {
            this.addListener(id, id === 'shadowColor' ? 'input' : 'input', () => {
                if (document.getElementById('enableShadow').checked) {
                    this.updateTextShadow();
                }
                if (id !== 'shadowColor') {
                    document.getElementById(`${id}Value`).textContent = 
                        `${document.getElementById(id).value}px`;
                }
            });
        });
        
        // Advanced effects
        this.addListener('strokeWidth', 'input', (e) => {
            this.styleController.updateStyle('webkitTextStrokeWidth', `${e.target.value}px`);
            document.getElementById('strokeWidthValue').textContent = `${e.target.value}px`;
        });
        
        this.addListener('strokeColor', 'input', (e) => {
            this.styleController.updateStyle('webkitTextStrokeColor', e.target.value);
        });
        
        this.addListener('opacity', 'input', (e) => {
            this.styleController.updateStyle('opacity', e.target.value / 100);
            document.getElementById('opacityValue').textContent = `${e.target.value}%`;
        });
        
        this.addListener('rotation', 'input', (e) => {
            this.styleController.updateStyle('transform', `rotate(${e.target.value}deg)`);
            document.getElementById('rotationValue').textContent = `${e.target.value}deg`;
        });
        
        // Animation
        this.addListener('animation', 'change', (e) => {
            this.animationController.applyAnimation(e.target.value);
        });
        
        // Presets
        document.querySelectorAll('.btn-preset').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const preset = e.target.dataset.preset;
                this.presetController.applyPreset(preset);
            });
        });
        
        // Theme toggle
        this.addListener('themeToggle', 'click', () => {
            this.themeController.toggle();
        });
        
        // Reset
        this.addListener('resetAll', 'click', () => {
            if (confirm('Reset all styles to default?')) {
                this.reset();
            }
        });
        
        // Export
        this.addListener('copyCode', 'click', () => {
            this.exportController.copyToClipboard();
        });
        
        this.addListener('downloadCSS', 'click', () => {
            this.exportController.downloadCSS();
        });
    }
    
    addListener(id, event, handler) {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener(event, handler);
        }
    }
    
    handleToggleGroup(button, selector) {
        document.querySelectorAll(selector).forEach(btn => {
            btn.classList.remove('active');
        });
        button.classList.add('active');
    }
    
    updateTextShadow() {
        const x = document.getElementById('shadowX').value;
        const y = document.getElementById('shadowY').value;
        const blur = document.getElementById('shadowBlur').value;
        const color = document.getElementById('shadowColor').value;
        const shadow = `${x}px ${y}px ${blur}px ${color}`;
        this.styleController.updateStyle('textShadow', shadow);
    }
    
    reset() {
        this.state.reset();
        this.uiController.resetControls();
        this.styleController.applyAllStyles();
        this.toast.show('All styles reset!', 'success');
    }
}

// Initialize application
const app = new App();