// Export Controller - Handles code export functionality
export class ExportController {
    constructor(state, toast) {
        this.state = state;
        this.toast = toast;
    }
    
    init() {
        console.log('Export Controller initialized');
    }
    
    async copyToClipboard() {
        const code = document.getElementById('cssOutput');
        if (!code) return;
        
        try {
            await navigator.clipboard.writeText(code.textContent);
            this.toast.show('CSS code copied to clipboard!', 'success');
            
            // Visual feedback
            this.highlightCodeBlock();
        } catch (err) {
            // Fallback for older browsers
            this.fallbackCopy(code.textContent);
        }
    }
    
    fallbackCopy(text) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        
        try {
            document.execCommand('copy');
            this.toast.show('CSS code copied to clipboard!', 'success');
            this.highlightCodeBlock();
        } catch (err) {
            this.toast.show('Failed to copy code!', 'error');
        }
        
        document.body.removeChild(textarea);
    }
    
    highlightCodeBlock() {
        const codeBlock = document.getElementById('cssOutput');
        if (!codeBlock) return;
        
        codeBlock.style.transition = 'background-color 0.3s ease';
        const originalBg = codeBlock.style.backgroundColor;
        codeBlock.style.backgroundColor = 'rgba(102, 126, 234, 0.1)';
        
        setTimeout(() => {
            codeBlock.style.backgroundColor = originalBg;
        }, 1000);
    }
    
    downloadCSS() {
        const code = document.getElementById('cssOutput');
        if (!code) return;
        
        const cssContent = code.textContent;
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
        const filename = `text-styles-${timestamp}.css`;
        
        this.downloadFile(cssContent, filename, 'text/css');
        this.toast.show('CSS file downloaded!', 'success');
    }
    
    downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.style.display = 'none';
        
        document.body.appendChild(link);
        link.click();
        
        // Cleanup
        setTimeout(() => {
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }, 100);
    }
    
    exportAsHTML() {
        const preview = document.getElementById('textPreview');
        if (!preview) return '';
        
        const styles = this.state.getStyles();
        const text = preview.textContent;
        
        let html = '<!DOCTYPE html>\n<html lang="en">\n<head>\n';
        html += '  <meta charset="UTF-8">\n';
        html += '  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n';
        html += '  <title>Styled Text</title>\n';
        html += '  <style>\n';
        html += '    .styled-text {\n';
        
        Object.entries(styles).forEach(([property, value]) => {
            if (value && value !== 'none' && value !== '0' && value !== '0px') {
                const cssProperty = this.camelToKebab(property);
                html += `      ${cssProperty}: ${value};\n`;
            }
        });
        
        html += '    }\n';
        html += '  </style>\n';
        html += '</head>\n<body>\n';
        html += `  <div class="styled-text">${text}</div>\n`;
        html += '</body>\n</html>';
        
        return html;
    }
    
    downloadHTML() {
        const html = this.exportAsHTML();
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
        const filename = `styled-text-${timestamp}.html`;
        
        this.downloadFile(html, filename, 'text/html');
        this.toast.show('HTML file downloaded!', 'success');
    }
    
    exportAsJSON() {
        const styles = this.state.getStyles();
        const preview = document.getElementById('textPreview');
        const text = preview ? preview.textContent : '';
        
        const data = {
            version: '1.0',
            timestamp: new Date().toISOString(),
            text: text,
            styles: styles
        };
        
        return JSON.stringify(data, null, 2);
    }
    
    downloadJSON() {
        const json = this.exportAsJSON();
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
        const filename = `text-styles-${timestamp}.json`;
        
        this.downloadFile(json, filename, 'application/json');
        this.toast.show('JSON file downloaded!', 'success');
    }
    
    importFromJSON(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            
            if (data.styles) {
                Object.entries(data.styles).forEach(([property, value]) => {
                    this.state.updateStyle(property, value);
                });
            }
            
            if (data.text) {
                const preview = document.getElementById('textPreview');
                if (preview) preview.textContent = data.text;
            }
            
            this.toast.show('Styles imported successfully!', 'success');
            return true;
        } catch (error) {
            this.toast.show('Failed to import styles!', 'error');
            return false;
        }
    }
    
    camelToKebab(str) {
        if (str.startsWith('webkit')) {
            str = '-' + str;
        }
        return str.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`);
    }
    
    generateSCSS() {
        const styles = this.state.getStyles();
        let scss = '.your-text-class {\n';
        
        Object.entries(styles).forEach(([property, value]) => {
            if (value && value !== 'none' && value !== '0' && value !== '0px') {
                const cssProperty = this.camelToKebab(property);
                scss += `  ${cssProperty}: ${value};\n`;
            }
        });
        
        scss += '}\n';
        return scss;
    }
    
    downloadSCSS() {
        const scss = this.generateSCSS();
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
        const filename = `text-styles-${timestamp}.scss`;
        
        this.downloadFile(scss, filename, 'text/plain');
        this.toast.show('SCSS file downloaded!', 'success');
    }
}