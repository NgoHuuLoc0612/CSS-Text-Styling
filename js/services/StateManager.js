// State Manager - Manages application state
export class StateManager {
    constructor() {
        this.state = {
            styles: this.getDefaultStyles(),
            history: [],
            historyIndex: -1,
            maxHistory: 50
        };
        
        this.listeners = [];
    }
    
    getDefaultStyles() {
        return {
            fontFamily: 'Arial, sans-serif',
            fontSize: '16px',
            fontWeight: '400',
            fontStyle: 'normal',
            textTransform: 'none',
            textDecoration: 'none',
            textAlign: 'left',
            lineHeight: '1.5',
            letterSpacing: '0px',
            wordSpacing: '0px',
            color: '#333333',
            backgroundColor: 'transparent',
            background: 'transparent',
            textShadow: 'none',
            webkitTextStrokeWidth: '0px',
            webkitTextStrokeColor: '#000000',
            opacity: '1',
            transform: 'rotate(0deg)',
            animation: 'none'
        };
    }
    
    getStyles() {
        return { ...this.state.styles };
    }
    
    getStyle(property) {
        return this.state.styles[property];
    }
    
    updateStyle(property, value) {
        // Save to history before updating
        this.saveToHistory();
        
        // Update style
        this.state.styles[property] = value;
        
        // Notify listeners
        this.notifyListeners('styleUpdate', { property, value });
    }
    
    updateStyles(styles) {
        this.saveToHistory();
        
        Object.entries(styles).forEach(([property, value]) => {
            this.state.styles[property] = value;
        });
        
        this.notifyListeners('stylesUpdate', styles);
    }
    
    reset() {
        this.saveToHistory();
        this.state.styles = this.getDefaultStyles();
        this.notifyListeners('reset');
    }
    
    getDefaults() {
        return this.getDefaultStyles();
    }
    
    // History management
    saveToHistory() {
        // Remove any history after current index
        this.state.history = this.state.history.slice(0, this.state.historyIndex + 1);
        
        // Add current state to history
        this.state.history.push({ ...this.state.styles });
        
        // Limit history size
        if (this.state.history.length > this.state.maxHistory) {
            this.state.history.shift();
        } else {
            this.state.historyIndex++;
        }
    }
    
    canUndo() {
        return this.state.historyIndex > 0;
    }
    
    canRedo() {
        return this.state.historyIndex < this.state.history.length - 1;
    }
    
    undo() {
        if (!this.canUndo()) return false;
        
        this.state.historyIndex--;
        this.state.styles = { ...this.state.history[this.state.historyIndex] };
        this.notifyListeners('undo', this.state.styles);
        
        return true;
    }
    
    redo() {
        if (!this.canRedo()) return false;
        
        this.state.historyIndex++;
        this.state.styles = { ...this.state.history[this.state.historyIndex] };
        this.notifyListeners('redo', this.state.styles);
        
        return true;
    }
    
    clearHistory() {
        this.state.history = [{ ...this.state.styles }];
        this.state.historyIndex = 0;
    }
    
    // Event system
    subscribe(callback) {
        this.listeners.push(callback);
        
        // Return unsubscribe function
        return () => {
            const index = this.listeners.indexOf(callback);
            if (index > -1) {
                this.listeners.splice(index, 1);
            }
        };
    }
    
    notifyListeners(event, data) {
        this.listeners.forEach(callback => {
            callback(event, data);
        });
    }
    
    // Serialization
    serialize() {
        return JSON.stringify({
            styles: this.state.styles,
            version: '1.0'
        });
    }
    
    deserialize(json) {
        try {
            const data = JSON.parse(json);
            if (data.styles) {
                this.state.styles = { ...this.getDefaultStyles(), ...data.styles };
                this.notifyListeners('deserialize', this.state.styles);
                return true;
            }
        } catch (error) {
            console.error('Failed to deserialize state:', error);
        }
        return false;
    }
    
    // Local storage persistence
    save(key = 'css-text-styling-state') {
        try {
            localStorage.setItem(key, this.serialize());
            return true;
        } catch (error) {
            console.error('Failed to save state:', error);
            return false;
        }
    }
    
    load(key = 'css-text-styling-state') {
        try {
            const data = localStorage.getItem(key);
            if (data) {
                return this.deserialize(data);
            }
        } catch (error) {
            console.error('Failed to load state:', error);
        }
        return false;
    }
    
    clear(key = 'css-text-styling-state') {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Failed to clear state:', error);
            return false;
        }
    }
    
    // State validation
    validate() {
        const required = Object.keys(this.getDefaultStyles());
        const current = Object.keys(this.state.styles);
        
        // Check if all required properties exist
        const missing = required.filter(prop => !current.includes(prop));
        
        if (missing.length > 0) {
            console.warn('Missing style properties:', missing);
            
            // Add missing properties with defaults
            missing.forEach(prop => {
                this.state.styles[prop] = this.getDefaultStyles()[prop];
            });
            
            return false;
        }
        
        return true;
    }
    
    // Comparison
    hasChanges() {
        const defaults = this.getDefaultStyles();
        return Object.keys(this.state.styles).some(key => {
            return this.state.styles[key] !== defaults[key];
        });
    }
    
    getDifferences() {
        const defaults = this.getDefaultStyles();
        const differences = {};
        
        Object.keys(this.state.styles).forEach(key => {
            if (this.state.styles[key] !== defaults[key]) {
                differences[key] = {
                    current: this.state.styles[key],
                    default: defaults[key]
                };
            }
        });
        
        return differences;
    }
    
    // Clone
    clone() {
        const cloned = new StateManager();
        cloned.state.styles = { ...this.state.styles };
        return cloned;
    }
}