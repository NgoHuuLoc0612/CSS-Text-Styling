// Preset Controller - Manages style presets
export class PresetController {
    constructor(state, styleController, toast) {
        this.state = state;
        this.styleController = styleController;
        this.toast = toast;
        
        this.presets = {
            heading: {
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '48px',
                fontWeight: '700',
                fontStyle: 'normal',
                textTransform: 'uppercase',
                textDecoration: 'none',
                textAlign: 'center',
                lineHeight: '1.2',
                letterSpacing: '2px',
                wordSpacing: '0px',
                color: '#1e293b',
                backgroundColor: 'transparent',
                textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
                opacity: '1',
                transform: 'rotate(0deg)'
            },
            subtitle: {
                fontFamily: 'Raleway, sans-serif',
                fontSize: '24px',
                fontWeight: '500',
                fontStyle: 'normal',
                textTransform: 'none',
                textDecoration: 'none',
                textAlign: 'center',
                lineHeight: '1.6',
                letterSpacing: '1px',
                wordSpacing: '0px',
                color: '#64748b',
                backgroundColor: 'transparent',
                textShadow: 'none',
                opacity: '1',
                transform: 'rotate(0deg)'
            },
            body: {
                fontFamily: 'Open Sans, sans-serif',
                fontSize: '16px',
                fontWeight: '400',
                fontStyle: 'normal',
                textTransform: 'none',
                textDecoration: 'none',
                textAlign: 'left',
                lineHeight: '1.8',
                letterSpacing: '0px',
                wordSpacing: '0px',
                color: '#333333',
                backgroundColor: 'transparent',
                textShadow: 'none',
                opacity: '1',
                transform: 'rotate(0deg)'
            },
            quote: {
                fontFamily: 'Playfair Display, serif',
                fontSize: '28px',
                fontWeight: '500',
                fontStyle: 'italic',
                textTransform: 'none',
                textDecoration: 'none',
                textAlign: 'center',
                lineHeight: '1.8',
                letterSpacing: '0.5px',
                wordSpacing: '2px',
                color: '#4a5568',
                backgroundColor: 'transparent',
                textShadow: 'none',
                opacity: '0.9',
                transform: 'rotate(0deg)'
            },
            code: {
                fontFamily: 'Courier New, monospace',
                fontSize: '14px',
                fontWeight: '400',
                fontStyle: 'normal',
                textTransform: 'none',
                textDecoration: 'none',
                textAlign: 'left',
                lineHeight: '1.6',
                letterSpacing: '0px',
                wordSpacing: '0px',
                color: '#e53e3e',
                backgroundColor: '#f7fafc',
                textShadow: 'none',
                opacity: '1',
                transform: 'rotate(0deg)'
            },
            neon: {
                fontFamily: 'Arial, sans-serif',
                fontSize: '64px',
                fontWeight: '700',
                fontStyle: 'normal',
                textTransform: 'uppercase',
                textDecoration: 'none',
                textAlign: 'center',
                lineHeight: '1.2',
                letterSpacing: '4px',
                wordSpacing: '8px',
                color: '#fff',
                backgroundColor: '#000',
                textShadow: '0 0 10px #fff, 0 0 20px #fff, 0 0 30px #fff, 0 0 40px #667eea, 0 0 70px #667eea, 0 0 80px #667eea, 0 0 100px #667eea, 0 0 150px #667eea',
                opacity: '1',
                transform: 'rotate(0deg)'
            }
        };
    }
    
    init() {
        console.log('Preset Controller initialized');
    }
    
    applyPreset(presetName) {
        const preset = this.presets[presetName];
        
        if (!preset) {
            this.toast.show(`Preset "${presetName}" not found!`, 'error');
            return;
        }
        
        // Apply animation
        this.animatePresetTransition(() => {
            // Update all styles
            Object.entries(preset).forEach(([property, value]) => {
                this.styleController.updateStyle(property, value);
            });
            
            // Update UI controls
            this.updateUIControls(preset);
            
            // Show success message
            this.toast.show(`Applied ${this.formatPresetName(presetName)} preset!`, 'success');
        });
    }
    
    animatePresetTransition(callback) {
        const preview = document.getElementById('textPreview');
        if (!preview) {
            callback();
            return;
        }
        
        // Fade out
        preview.style.transition = 'opacity 0.2s ease';
        preview.style.opacity = '0';
        
        setTimeout(() => {
            callback();
            
            // Fade in
            setTimeout(() => {
                preview.style.opacity = '1';
            }, 50);
        }, 200);
    }
    
    updateUIControls(preset) {
        // Update font controls
        if (preset.fontFamily) {
            const fontSelect = document.getElementById('fontFamily');
            if (fontSelect) fontSelect.value = preset.fontFamily;
        }
        
        if (preset.fontSize) {
            const size = parseInt(preset.fontSize);
            const fontSizeSlider = document.getElementById('fontSize');
            const fontSizeValue = document.getElementById('fontSizeValue');
            if (fontSizeSlider) fontSizeSlider.value = size;
            if (fontSizeValue) fontSizeValue.textContent = preset.fontSize;
        }
        
        if (preset.fontWeight) {
            const weightSelect = document.getElementById('fontWeight');
            if (weightSelect) weightSelect.value = preset.fontWeight;
        }
        
        // Update font style buttons
        if (preset.fontStyle) {
            document.querySelectorAll('[data-style]').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.style === preset.fontStyle);
            });
        }
        
        // Update text transform
        if (preset.textTransform) {
            const transformSelect = document.getElementById('textTransform');
            if (transformSelect) transformSelect.value = preset.textTransform;
        }
        
        // Update text decoration buttons
        if (preset.textDecoration) {
            document.querySelectorAll('[data-decoration]').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.decoration === preset.textDecoration);
            });
        }
        
        // Update text align buttons
        if (preset.textAlign) {
            document.querySelectorAll('[data-align]').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.align === preset.textAlign);
            });
        }
        
        // Update line height
        if (preset.lineHeight) {
            const lineHeightSlider = document.getElementById('lineHeight');
            const lineHeightValue = document.getElementById('lineHeightValue');
            if (lineHeightSlider) lineHeightSlider.value = preset.lineHeight;
            if (lineHeightValue) lineHeightValue.textContent = preset.lineHeight;
        }
        
        // Update letter spacing
        if (preset.letterSpacing) {
            const spacing = parseInt(preset.letterSpacing);
            const letterSpacingSlider = document.getElementById('letterSpacing');
            const letterSpacingValue = document.getElementById('letterSpacingValue');
            if (letterSpacingSlider) letterSpacingSlider.value = spacing;
            if (letterSpacingValue) letterSpacingValue.textContent = preset.letterSpacing;
        }
        
        // Update word spacing
        if (preset.wordSpacing) {
            const spacing = parseInt(preset.wordSpacing);
            const wordSpacingSlider = document.getElementById('wordSpacing');
            const wordSpacingValue = document.getElementById('wordSpacingValue');
            if (wordSpacingSlider) wordSpacingSlider.value = spacing;
            if (wordSpacingValue) wordSpacingValue.textContent = preset.wordSpacing;
        }
        
        // Update colors
        if (preset.color) {
            const colorInput = document.getElementById('textColor');
            if (colorInput) colorInput.value = this.rgbToHex(preset.color);
        }
        
        if (preset.backgroundColor && preset.backgroundColor !== 'transparent') {
            const bgColorInput = document.getElementById('bgColor');
            if (bgColorInput) bgColorInput.value = this.rgbToHex(preset.backgroundColor);
        }
        
        // Update shadow
        const enableShadow = document.getElementById('enableShadow');
        if (preset.textShadow && preset.textShadow !== 'none') {
            if (enableShadow) {
                enableShadow.checked = true;
                document.getElementById('shadowControls').style.display = 'block';
            }
        } else {
            if (enableShadow) {
                enableShadow.checked = false;
                document.getElementById('shadowControls').style.display = 'none';
            }
        }
        
        // Update opacity
        if (preset.opacity) {
            const opacity = parseFloat(preset.opacity) * 100;
            const opacitySlider = document.getElementById('opacity');
            const opacityValue = document.getElementById('opacityValue');
            if (opacitySlider) opacitySlider.value = opacity;
            if (opacityValue) opacityValue.textContent = `${opacity}%`;
        }
    }
    
    formatPresetName(name) {
        return name.charAt(0).toUpperCase() + name.slice(1);
    }
    
    rgbToHex(color) {
        // If already hex, return it
        if (color.startsWith('#')) return color;
        
        // Handle rgb/rgba
        if (color.startsWith('rgb')) {
            const parts = color.match(/\d+/g);
            if (parts) {
                const r = parseInt(parts[0]).toString(16).padStart(2, '0');
                const g = parseInt(parts[1]).toString(16).padStart(2, '0');
                const b = parseInt(parts[2]).toString(16).padStart(2, '0');
                return `#${r}${g}${b}`;
            }
        }
        
        return color;
    }
    
    getPresetList() {
        return Object.keys(this.presets);
    }
    
    getPreset(name) {
        return this.presets[name];
    }
    
    addCustomPreset(name, styles) {
        this.presets[name] = styles;
        this.toast.show(`Custom preset "${name}" added!`, 'success');
    }
    
    exportPresets() {
        return JSON.stringify(this.presets, null, 2);
    }
    
    importPresets(jsonString) {
        try {
            const imported = JSON.parse(jsonString);
            this.presets = { ...this.presets, ...imported };
            this.toast.show('Presets imported successfully!', 'success');
            return true;
        } catch (error) {
            this.toast.show('Failed to import presets!', 'error');
            return false;
        }
    }
}