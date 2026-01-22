// UI Controller - Manages user interface elements and interactions
export class UIController {
    constructor(state, toast) {
        this.state = state;
        this.toast = toast;
        this.fontFamilies = [
            'Arial, sans-serif',
            'Helvetica, sans-serif',
            'Times New Roman, serif',
            'Georgia, serif',
            'Courier New, monospace',
            'Verdana, sans-serif',
            'Roboto, sans-serif',
            'Open Sans, sans-serif',
            'Lato, sans-serif',
            'Montserrat, sans-serif',
            'Playfair Display, serif',
            'Raleway, sans-serif',
            'Impact, fantasy',
            'Comic Sans MS, cursive',
            'Brush Script MT, cursive'
        ];
        
        this.animations = [
            { value: 'none', label: 'None' },
            { value: 'fadeIn', label: 'Fade In' },
            { value: 'slideInLeft', label: 'Slide In Left' },
            { value: 'slideInRight', label: 'Slide In Right' },
            { value: 'slideInUp', label: 'Slide In Up' },
            { value: 'slideInDown', label: 'Slide In Down' },
            { value: 'zoomIn', label: 'Zoom In' },
            { value: 'bounceIn', label: 'Bounce In' },
            { value: 'rotateIn', label: 'Rotate In' },
            { value: 'flipInX', label: 'Flip In X' },
            { value: 'flipInY', label: 'Flip In Y' },
            { value: 'bounce', label: 'Bounce' },
            { value: 'pulse', label: 'Pulse' },
            { value: 'shake', label: 'Shake' },
            { value: 'swing', label: 'Swing' },
            { value: 'rubberBand', label: 'Rubber Band' },
            { value: 'wobble', label: 'Wobble' },
            { value: 'jello', label: 'Jello' },
            { value: 'heartBeat', label: 'Heart Beat' },
            { value: 'flash', label: 'Flash' },
            { value: 'glow', label: 'Glow' },
            { value: 'neonGlow', label: 'Neon Glow' }
        ];
    }
    
    init() {
        this.populateFontFamilies();
        this.populateAnimations();
        this.setupTooltips();
        this.setupKeyboardShortcuts();
    }
    
    populateFontFamilies() {
        const select = document.getElementById('fontFamily');
        if (!select) return;
        
        select.innerHTML = '';
        
        this.fontFamilies.forEach(font => {
            const option = document.createElement('option');
            option.value = font;
            option.textContent = font.split(',')[0];
            option.style.fontFamily = font;
            select.appendChild(option);
        });
        
        // Set default
        select.value = this.fontFamilies[0];
    }
    
    populateAnimations() {
        const select = document.getElementById('animation');
        if (!select) return;
        
        select.innerHTML = '';
        
        this.animations.forEach(anim => {
            const option = document.createElement('option');
            option.value = anim.value;
            option.textContent = anim.label;
            select.appendChild(option);
        });
    }
    
    setupTooltips() {
        // Add tooltips to control elements
        const controls = document.querySelectorAll('[title]');
        
        controls.forEach(control => {
            control.addEventListener('mouseenter', (e) => {
                this.showTooltip(e.target, e.target.getAttribute('title'));
            });
            
            control.addEventListener('mouseleave', () => {
                this.hideTooltip();
            });
        });
    }
    
    showTooltip(element, text) {
        // Simple tooltip implementation
        const existing = document.querySelector('.custom-tooltip');
        if (existing) existing.remove();
        
        const tooltip = document.createElement('div');
        tooltip.className = 'custom-tooltip';
        tooltip.textContent = text;
        tooltip.style.cssText = `
            position: fixed;
            background: rgba(0, 0, 0, 0.9);
            color: white;
            padding: 0.5rem 0.75rem;
            border-radius: 0.25rem;
            font-size: 0.875rem;
            pointer-events: none;
            z-index: 10000;
            white-space: nowrap;
        `;
        
        document.body.appendChild(tooltip);
        
        const rect = element.getBoundingClientRect();
        tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
        tooltip.style.top = `${rect.bottom + 8}px`;
    }
    
    hideTooltip() {
        const tooltip = document.querySelector('.custom-tooltip');
        if (tooltip) tooltip.remove();
    }
    
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + S: Download CSS
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                document.getElementById('downloadCSS')?.click();
            }
            
            // Ctrl/Cmd + C: Copy code (when not in text preview)
            if ((e.ctrlKey || e.metaKey) && e.key === 'c' && 
                !e.target.matches('#textPreview')) {
                document.getElementById('copyCode')?.click();
            }
            
            // Ctrl/Cmd + R: Reset
            if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
                e.preventDefault();
                document.getElementById('resetAll')?.click();
            }
            
            // Ctrl/Cmd + T: Toggle theme
            if ((e.ctrlKey || e.metaKey) && e.key === 't') {
                e.preventDefault();
                document.getElementById('themeToggle')?.click();
            }
        });
    }
    
    resetControls() {
        // Reset all form controls to default values
        const defaults = this.state.getDefaults();
        
        // Font settings
        document.getElementById('fontFamily').value = defaults.fontFamily;
        document.getElementById('fontSize').value = 16;
        document.getElementById('fontSizeValue').textContent = '16px';
        document.getElementById('fontWeight').value = defaults.fontWeight;
        
        // Reset button groups
        document.querySelectorAll('[data-style]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.style === 'normal');
        });
        
        document.querySelectorAll('[data-decoration]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.decoration === 'none');
        });
        
        document.querySelectorAll('[data-align]').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Text properties
        document.getElementById('textTransform').value = defaults.textTransform;
        document.getElementById('lineHeight').value = 1.5;
        document.getElementById('lineHeightValue').textContent = '1.5';
        document.getElementById('letterSpacing').value = 0;
        document.getElementById('letterSpacingValue').textContent = '0px';
        document.getElementById('wordSpacing').value = 0;
        document.getElementById('wordSpacingValue').textContent = '0px';
        
        // Colors
        document.getElementById('textColor').value = defaults.color;
        document.getElementById('bgColor').value = '#ffffff';
        
        // Shadow
        document.getElementById('enableShadow').checked = false;
        document.getElementById('shadowControls').style.display = 'none';
        
        // Advanced
        document.getElementById('strokeWidth').value = 0;
        document.getElementById('strokeWidthValue').textContent = '0px';
        document.getElementById('opacity').value = 100;
        document.getElementById('opacityValue').textContent = '100%';
        document.getElementById('rotation').value = 0;
        document.getElementById('rotationValue').textContent = '0deg';
        document.getElementById('animation').value = 'none';
    }
    
    updateControlValue(controlId, value) {
        const control = document.getElementById(controlId);
        if (!control) return;
        
        if (control.type === 'range') {
            control.value = parseFloat(value) || 0;
            const valueDisplay = document.getElementById(`${controlId}Value`);
            if (valueDisplay) {
                valueDisplay.textContent = value;
            }
        } else if (control.type === 'color') {
            control.value = value;
        } else if (control.tagName === 'SELECT') {
            control.value = value;
        }
    }
    
    showLoading(button) {
        if (!button) return;
        
        button.disabled = true;
        button.dataset.originalContent = button.innerHTML;
        button.innerHTML = '<span class="spinner"></span>';
    }
    
    hideLoading(button) {
        if (!button || !button.dataset.originalContent) return;
        
        button.disabled = false;
        button.innerHTML = button.dataset.originalContent;
        delete button.dataset.originalContent;
    }
    
    highlightElement(element, duration = 1000) {
        if (!element) return;
        
        element.style.transition = 'background-color 0.3s ease';
        const originalBg = element.style.backgroundColor;
        element.style.backgroundColor = 'rgba(102, 126, 234, 0.2)';
        
        setTimeout(() => {
            element.style.backgroundColor = originalBg;
        }, duration);
    }
}