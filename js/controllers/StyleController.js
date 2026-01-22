// Style Controller - Manages all text styling operations
export class StyleController {
    constructor(state, toast) {
        this.state = state;
        this.toast = toast;
        this.preview = null;
        this.codeOutput = null;
        this.debounceTimer = null;
    }
    
    init() {
        this.preview = document.getElementById('textPreview');
        this.codeOutput = document.getElementById('cssOutput');
        
        if (!this.preview || !this.codeOutput) {
            console.error('Required elements not found!');
            return;
        }
        
        // Listen for text content changes
        this.preview.addEventListener('input', 
            _.debounce(() => this.updateCode(), 300)
        );
    }
    
    updateStyle(property, value) {
        // Update state
        this.state.updateStyle(property, value);
        
        // Apply to preview
        this.applyStyleToPreview(property, value);
        
        // Debounced code update
        this.debouncedUpdateCode();
    }
    
    applyStyleToPreview(property, value) {
        if (!this.preview) return;
        
        // Handle special properties
        if (property === 'webkitTextStrokeWidth') {
            this.preview.style.webkitTextStrokeWidth = value;
            this.preview.style.textStrokeWidth = value;
        } else if (property === 'webkitTextStrokeColor') {
            this.preview.style.webkitTextStrokeColor = value;
            this.preview.style.textStrokeColor = value;
        } else {
            this.preview.style[property] = value;
        }
    }
    
    applyAllStyles() {
        const styles = this.state.getStyles();
        
        Object.entries(styles).forEach(([property, value]) => {
            this.applyStyleToPreview(property, value);
        });
        
        this.updateCode();
    }
    
    debouncedUpdateCode() {
        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(() => {
            this.updateCode();
        }, 300);
    }
    
    updateCode() {
        if (!this.codeOutput) return;
        
        const styles = this.state.getStyles();
        const cssCode = this.generateCSSCode(styles);
        
        this.codeOutput.textContent = cssCode;
        
        // Apply syntax highlighting if Prism is available
        if (window.Prism) {
            Prism.highlightElement(this.codeOutput);
        }
    }
    
    generateCSSCode(styles) {
        let css = '.your-text-class {\n';
        
        const sortedStyles = Object.entries(styles).sort((a, b) => 
            a[0].localeCompare(b[0])
        );
        
        sortedStyles.forEach(([property, value]) => {
            if (value && value !== 'none' && value !== '0' && value !== '0px') {
                const cssProperty = this.camelToKebab(property);
                css += `  ${cssProperty}: ${value};\n`;
            }
        });
        
        css += '}';
        
        return css;
    }
    
    camelToKebab(str) {
        // Handle webkit prefix
        if (str.startsWith('webkit')) {
            str = '-' + str;
        }
        
        return str.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`);
    }
    
    getComputedStyles() {
        if (!this.preview) return {};
        
        const computed = window.getComputedStyle(this.preview);
        const styles = {};
        
        // Get all relevant CSS properties
        const properties = [
            'fontFamily', 'fontSize', 'fontWeight', 'fontStyle',
            'textTransform', 'textDecoration', 'textAlign',
            'lineHeight', 'letterSpacing', 'wordSpacing',
            'color', 'backgroundColor', 'background',
            'textShadow', 'opacity', 'transform'
        ];
        
        properties.forEach(prop => {
            styles[prop] = computed[prop];
        });
        
        return styles;
    }
    
    applyStyleObject(styleObj) {
        Object.entries(styleObj).forEach(([property, value]) => {
            this.updateStyle(property, value);
        });
    }
    
    clearAllStyles() {
        if (!this.preview) return;
        
        this.preview.style.cssText = '';
        this.state.reset();
        this.updateCode();
    }
    
    animateStyleChange(property, fromValue, toValue, duration = 500) {
        if (!window.gsap) {
            this.updateStyle(property, toValue);
            return;
        }
        
        const obj = { value: parseFloat(fromValue) || 0 };
        const target = parseFloat(toValue) || 0;
        
        gsap.to(obj, {
            value: target,
            duration: duration / 1000,
            onUpdate: () => {
                const unit = toValue.toString().replace(/[\d.-]/g, '');
                this.updateStyle(property, `${obj.value}${unit}`);
            }
        });
    }
}