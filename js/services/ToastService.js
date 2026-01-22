// Toast Service - Manages toast notifications
export class ToastService {
    constructor() {
        this.container = null;
        this.toasts = [];
        this.maxToasts = 5;
        this.defaultDuration = 3000;
    }
    
    init() {
        this.container = document.getElementById('toastContainer');
        if (!this.container) {
            console.error('Toast container not found!');
        }
    }
    
    show(message, type = 'info', duration = this.defaultDuration) {
        if (!this.container) {
            this.init();
        }
        
        // Remove oldest toast if limit reached
        if (this.toasts.length >= this.maxToasts) {
            this.remove(this.toasts[0]);
        }
        
        const toast = this.createToast(message, type);
        this.container.appendChild(toast);
        this.toasts.push(toast);
        
        // Auto remove after duration
        if (duration > 0) {
            setTimeout(() => {
                this.remove(toast);
            }, duration);
        }
        
        // Animate in
        requestAnimationFrame(() => {
            toast.style.animation = 'slideInRight 0.3s ease';
        });
        
        return toast;
    }
    
    createToast(message, type) {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icon = this.getIcon(type);
        const iconElement = document.createElement('i');
        iconElement.className = icon;
        
        const messageElement = document.createElement('div');
        messageElement.className = 'toast-message';
        messageElement.textContent = message;
        
        const closeButton = document.createElement('button');
        closeButton.className = 'toast-close';
        closeButton.innerHTML = '<i class="fas fa-times"></i>';
        closeButton.onclick = () => this.remove(toast);
        
        toast.appendChild(iconElement);
        toast.appendChild(messageElement);
        toast.appendChild(closeButton);
        
        return toast;
    }
    
    getIcon(type) {
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };
        
        return icons[type] || icons.info;
    }
    
    remove(toast) {
        if (!toast || !toast.parentElement) return;
        
        // Animate out
        toast.style.animation = 'slideOutRight 0.3s ease';
        
        setTimeout(() => {
            if (toast.parentElement) {
                toast.parentElement.removeChild(toast);
            }
            
            // Remove from array
            const index = this.toasts.indexOf(toast);
            if (index > -1) {
                this.toasts.splice(index, 1);
            }
        }, 300);
    }
    
    success(message, duration) {
        return this.show(message, 'success', duration);
    }
    
    error(message, duration) {
        return this.show(message, 'error', duration);
    }
    
    warning(message, duration) {
        return this.show(message, 'warning', duration);
    }
    
    info(message, duration) {
        return this.show(message, 'info', duration);
    }
    
    clear() {
        this.toasts.forEach(toast => this.remove(toast));
        this.toasts = [];
    }
    
    showProgress(message, type = 'info') {
        const toast = this.show(message, type, 0);
        
        // Add progress bar
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: absolute;
            bottom: 0;
            left: 0;
            height: 3px;
            width: 0%;
            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
            transition: width 0.3s ease;
        `;
        toast.style.position = 'relative';
        toast.appendChild(progressBar);
        
        return {
            toast,
            setProgress: (percent) => {
                progressBar.style.width = `${percent}%`;
            },
            complete: () => {
                progressBar.style.width = '100%';
                setTimeout(() => this.remove(toast), 500);
            },
            error: () => {
                toast.classList.add('error');
                toast.querySelector('i').className = 'fas fa-exclamation-circle';
                setTimeout(() => this.remove(toast), 2000);
            }
        };
    }
    
    showLoading(message) {
        const toast = this.show(message, 'info', 0);
        
        // Add spinner
        const spinner = document.createElement('div');
        spinner.className = 'spinner';
        toast.insertBefore(spinner, toast.firstChild);
        
        return {
            toast,
            update: (newMessage) => {
                const messageElement = toast.querySelector('.toast-message');
                if (messageElement) {
                    messageElement.textContent = newMessage;
                }
            },
            success: (newMessage) => {
                toast.classList.remove('info');
                toast.classList.add('success');
                spinner.remove();
                const icon = document.createElement('i');
                icon.className = 'fas fa-check-circle';
                toast.insertBefore(icon, toast.firstChild);
                if (newMessage) {
                    const messageElement = toast.querySelector('.toast-message');
                    if (messageElement) {
                        messageElement.textContent = newMessage;
                    }
                }
                setTimeout(() => this.remove(toast), 2000);
            },
            error: (newMessage) => {
                toast.classList.remove('info');
                toast.classList.add('error');
                spinner.remove();
                const icon = document.createElement('i');
                icon.className = 'fas fa-exclamation-circle';
                toast.insertBefore(icon, toast.firstChild);
                if (newMessage) {
                    const messageElement = toast.querySelector('.toast-message');
                    if (messageElement) {
                        messageElement.textContent = newMessage;
                    }
                }
                setTimeout(() => this.remove(toast), 2000);
            },
            close: () => {
                this.remove(toast);
            }
        };
    }
    
    confirm(message, onConfirm, onCancel) {
        const toast = this.show(message, 'warning', 0);
        
        // Remove default close button
        const closeBtn = toast.querySelector('.toast-close');
        if (closeBtn) closeBtn.remove();
        
        // Add confirm/cancel buttons
        const buttonContainer = document.createElement('div');
        buttonContainer.style.cssText = `
            display: flex;
            gap: 0.5rem;
            margin-top: 0.5rem;
        `;
        
        const confirmBtn = document.createElement('button');
        confirmBtn.textContent = 'Confirm';
        confirmBtn.className = 'btn-primary';
        confirmBtn.style.cssText = 'padding: 0.25rem 0.75rem; font-size: 0.875rem;';
        confirmBtn.onclick = () => {
            if (onConfirm) onConfirm();
            this.remove(toast);
        };
        
        const cancelBtn = document.createElement('button');
        cancelBtn.textContent = 'Cancel';
        cancelBtn.className = 'btn-secondary';
        cancelBtn.style.cssText = 'padding: 0.25rem 0.75rem; font-size: 0.875rem;';
        cancelBtn.onclick = () => {
            if (onCancel) onCancel();
            this.remove(toast);
        };
        
        buttonContainer.appendChild(confirmBtn);
        buttonContainer.appendChild(cancelBtn);
        toast.appendChild(buttonContainer);
        
        return toast;
    }
}