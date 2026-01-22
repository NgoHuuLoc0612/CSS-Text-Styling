// Animation Controller - Manages text animations
export class AnimationController {
    constructor(state) {
        this.state = state;
        this.preview = null;
        this.currentAnimation = 'none';
    }
    
    init() {
        this.preview = document.getElementById('textPreview');
        console.log('Animation Controller initialized');
    }
    
    applyAnimation(animationName) {
        if (!this.preview) return;
        
        // Remove previous animation classes
        this.removeAllAnimations();
        
        if (animationName === 'none') {
            this.currentAnimation = 'none';
            return;
        }
        
        // Apply new animation
        this.currentAnimation = animationName;
        
        // Add animation class
        const animationClass = `animate-${animationName}`;
        this.preview.classList.add(animationClass);
        
        // For one-time animations, remove class after animation completes
        if (this.isOneTimeAnimation(animationName)) {
            this.preview.addEventListener('animationend', () => {
                this.preview.classList.remove(animationClass);
            }, { once: true });
        }
        
        // Update state
        this.state.updateStyle('animation', animationName);
    }
    
    removeAllAnimations() {
        if (!this.preview) return;
        
        const animationClasses = Array.from(this.preview.classList)
            .filter(cls => cls.startsWith('animate-'));
        
        animationClasses.forEach(cls => {
            this.preview.classList.remove(cls);
        });
    }
    
    isOneTimeAnimation(name) {
        const oneTimeAnimations = [
            'fadeIn', 'slideInLeft', 'slideInRight', 'slideInUp', 'slideInDown',
            'zoomIn', 'bounceIn', 'rotateIn', 'flipInX', 'flipInY',
            'shake', 'swing', 'rubberBand', 'wobble', 'jello', 'flash'
        ];
        
        return oneTimeAnimations.includes(name);
    }
    
    isLoopAnimation(name) {
        const loopAnimations = [
            'bounce', 'pulse', 'rotate', 'glow', 'neonGlow', 'heartBeat'
        ];
        
        return loopAnimations.includes(name);
    }
    
    replayAnimation() {
        if (!this.preview || this.currentAnimation === 'none') return;
        
        const animationClass = `animate-${this.currentAnimation}`;
        
        // Remove and re-add to trigger replay
        this.preview.classList.remove(animationClass);
        
        // Force reflow
        void this.preview.offsetWidth;
        
        // Re-add class
        this.preview.classList.add(animationClass);
    }
    
    setAnimationDuration(duration) {
        if (!this.preview) return;
        
        this.preview.style.animationDuration = `${duration}ms`;
    }
    
    setAnimationDelay(delay) {
        if (!this.preview) return;
        
        this.preview.style.animationDelay = `${delay}ms`;
    }
    
    setAnimationIterationCount(count) {
        if (!this.preview) return;
        
        this.preview.style.animationIterationCount = count === 'infinite' ? 'infinite' : count;
    }
    
    pauseAnimation() {
        if (!this.preview) return;
        
        this.preview.style.animationPlayState = 'paused';
    }
    
    resumeAnimation() {
        if (!this.preview) return;
        
        this.preview.style.animationPlayState = 'running';
    }
    
    getCurrentAnimation() {
        return this.currentAnimation;
    }
    
    getAnimationList() {
        return [
            { value: 'none', label: 'None', type: 'none' },
            { value: 'fadeIn', label: 'Fade In', type: 'entrance' },
            { value: 'slideInLeft', label: 'Slide In Left', type: 'entrance' },
            { value: 'slideInRight', label: 'Slide In Right', type: 'entrance' },
            { value: 'slideInUp', label: 'Slide In Up', type: 'entrance' },
            { value: 'slideInDown', label: 'Slide In Down', type: 'entrance' },
            { value: 'zoomIn', label: 'Zoom In', type: 'entrance' },
            { value: 'bounceIn', label: 'Bounce In', type: 'entrance' },
            { value: 'rotateIn', label: 'Rotate In', type: 'entrance' },
            { value: 'flipInX', label: 'Flip In X', type: 'entrance' },
            { value: 'flipInY', label: 'Flip In Y', type: 'entrance' },
            { value: 'bounce', label: 'Bounce', type: 'loop' },
            { value: 'pulse', label: 'Pulse', type: 'loop' },
            { value: 'shake', label: 'Shake', type: 'attention' },
            { value: 'swing', label: 'Swing', type: 'attention' },
            { value: 'rubberBand', label: 'Rubber Band', type: 'attention' },
            { value: 'wobble', label: 'Wobble', type: 'attention' },
            { value: 'jello', label: 'Jello', type: 'attention' },
            { value: 'heartBeat', label: 'Heart Beat', type: 'loop' },
            { value: 'flash', label: 'Flash', type: 'attention' },
            { value: 'glow', label: 'Glow', type: 'loop' },
            { value: 'neonGlow', label: 'Neon Glow', type: 'loop' }
        ];
    }
    
    createCustomAnimation(name, keyframes) {
        // Dynamically create animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ${name} {
                ${keyframes}
            }
            .animate-${name} {
                animation: ${name} 1s ease;
            }
        `;
        document.head.appendChild(style);
    }
    
    applyGSAPAnimation(type) {
        if (!this.preview || !window.gsap) return;
        
        const animations = {
            fadeIn: () => {
                gsap.fromTo(this.preview, 
                    { opacity: 0 },
                    { opacity: 1, duration: 1 }
                );
            },
            slideUp: () => {
                gsap.fromTo(this.preview,
                    { y: 50, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
                );
            },
            scale: () => {
                gsap.fromTo(this.preview,
                    { scale: 0, opacity: 0 },
                    { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' }
                );
            },
            rotate: () => {
                gsap.fromTo(this.preview,
                    { rotation: -180, opacity: 0 },
                    { rotation: 0, opacity: 1, duration: 1, ease: 'elastic.out(1, 0.5)' }
                );
            }
        };
        
        if (animations[type]) {
            animations[type]();
        }
    }
}