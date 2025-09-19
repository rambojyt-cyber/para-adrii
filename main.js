import { gsap } from "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js";
import "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.0/dist/confetti.browser.min.js";

document.addEventListener('DOMContentLoaded', () => {
    const app = {
        elements: {
            sections: document.querySelectorAll('.page-section'),
            giftBtn: document.getElementById('giftBtn'),
            confettiBtn: document.getElementById('confettiBtn'),
            toggleMusicBtn: document.getElementById('toggleMusic'),
            music: document.getElementById('background-music'),
            modal: document.getElementById('flowerModal'),
            modalText: document.getElementById('modal-text'),
            closeBtn: document.querySelector('.close-btn'),
            flowerContainer: document.querySelector('.flower-container'),
            typewriterTextElement: document.getElementById('typewriter-text')
        },
        
        data: {
            acrosticPoem: `A: Adorable, alegre y alma gemela\nD: Deslumbrante, digna y la dueña de mi corazón\nR: Radiante, romántica y un regalo de la vida\nI: Increíble, inspiradora y mi impulso\nA: Amable, asombrosa y mi amor eterno\nN: Natural, noble y mi norte\nA: Auténtica y la amiga más asombrosa`,
            
            flowersData: [
                { message: "Eres la luz de mi vida", note: "Tu presencia lo ilumina todo. No hay día gris contigo." },
                { message: "Siempre estás ahí para mí", note: "Gracias por tu apoyo incondicional, eres mi roca." },
                { message: "Tu sonrisa es mi magia", note: "Ver tu sonrisa es mi mayor felicidad." },
                { message: "Por tu belleza única", note: "Eres única y perfecta, por dentro y por fuera." },
                { message: "Por los momentos inolvidables", note: "Cada segundo a tu lado es un recuerdo preciado." },
                { message: "Por tu gran corazón", note: "Tu bondad me inspira a ser una mejor persona." },
                { message: "¡Feliz 21 de septiembre!", note: "Que este día sea tan radiante y maravilloso como tú." }
            ],
            
            flowerImageUrls: [
                "https://cdn.jsdelivr.net/gh/jmvidal-dev/dia-de-las-flores@main/flor1.png",
                "https://cdn.jsdelivr.net/gh/jmvidal-dev/dia-de-las-flores@main/flor2.png",
                "https://cdn.jsdelivr.net/gh/jmvidal-dev/dia-de-las-flores@main/flor3.png",
                "https://cdn.jsdelivr.net/gh/jmvidal-dev/dia-de-las-flores@main/flor4.png",
                "https://cdn.jsdelivr.net/gh/jmvidal-dev/dia-de-las-flores@main/flor5.png"
            ]
        },

        init() {
            this.preloadImages();
            this.setupEventListeners();
            this.setupScrollAnimations();
            this.createPetals();
            this.animateWelcome();
        },

        preloadImages() {
            this.data.flowerImageUrls.forEach(url => {
                const img = new Image();
                img.src = url;
            });
        },

        setupEventListeners() {
            const { giftBtn, confettiBtn, toggleMusicBtn, closeBtn, modal } = this.elements;
            
            giftBtn.addEventListener('click', () => {
                gsap.to(window, { duration: 1, scrollTo: "#flowers" });
                this.elements.music.play().catch(console.error);
            });

            confettiBtn.addEventListener('click', () => this.triggerConfetti());

            toggleMusicBtn.addEventListener('click', () => this.toggleMusic());

            closeBtn.addEventListener('click', () => this.hideModal());
            modal.addEventListener('click', (event) => {
                if (event.target === modal) this.hideModal();
            });

            document.querySelectorAll('[data-scroll-to]').forEach(button => {
                button.addEventListener('click', (event) => {
                    const sectionId = event.currentTarget.getAttribute('data-scroll-to');
                    gsap.to(window, { duration: 1, scrollTo: `#${sectionId}` });
                });
            });
        },

        setupScrollAnimations() {
            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const section = entry.target;
                        section.classList.add('is-visible');
                        
                        switch(section.id) {
                            case 'flowers':
                                this.createFlowers();
                                break;
                            case 'interactive':
                                this.typewriterEffect(this.data.acrosticPoem);
                                break;
                            case 'goodbye':
                                this.triggerFinalConfetti();
                                break;
                        }
                        observer.unobserve(section);
                    }
                });
            }, { threshold: 0.4 });

            this.elements.sections.forEach(section => observer.observe(section));
        },

        animateWelcome() {
            gsap.from('.fade-in-up', {
                y: 50,
                opacity: 0,
                stagger: 0.3,
                duration: 1.5,
                ease: 'power3.out'
            });
        },

        toggleMusic() {
            const { music, toggleMusicBtn } = this.elements;
            if (music.paused) {
                music.play().catch(console.error);
                toggleMusicBtn.textContent = 'Pausar música';
            } else {
                music.pause();
                toggleMusicBtn.textContent = 'Reproducir música';
            }
        },

        createFlowers() {
            this.elements.flowerContainer.innerHTML = '';
            const flowerCount = window.innerWidth < 600 ? Math.min(this.data.flowersData.length, 4) : this.data.flowersData.length;
            this.data.flowersData.slice(0, flowerCount).forEach((data, index) => {
                const flowerDiv = document.createElement('div');
                flowerDiv.className = 'flower';
                const img = document.createElement('img');
                img.src = this.data.flowerImageUrls[index % this.data.flowerImageUrls.length];
                img.alt = `Flor amarilla ${index + 1}`;
                const tooltip = document.createElement('span');
                tooltip.className = 'flower-tooltip';
                tooltip.textContent = data.message;
                flowerDiv.appendChild(img);
                flowerDiv.appendChild(tooltip);
                this.elements.flowerContainer.appendChild(flowerDiv);
                
                flowerDiv.addEventListener('click', () => {
                    this.showModal(data.note);
                    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 }, colors: ['#FFD700', '#FFEA00', '#E8B923'], shapes: ['circle', 'square'] });
                });

                gsap.from(flowerDiv, {
                    y: 200,
                    opacity: 0,
                    duration: 1,
                    delay: 0.5 + index * 0.2,
                    ease: 'power2.out'
                });
            });
        },

        showModal(text) {
            this.elements.modalText.textContent = text;
            this.elements.modal.style.display = 'flex';
            confetti({ particleCount: 30, spread: 50, origin: { y: 0.5 }, colors: ['#FFD700', '#FFEA00', '#E8B923'], shapes: ['circle'] });
        },

        hideModal() {
            this.elements.modal.style.display = 'none';
        },

        triggerConfetti() {
            confetti({ particleCount: 150, spread: 120, origin: { y: 0.6 }, colors: ['#FFD700', '#FFEA00', '#E8B923', '#FFFACD', '#FFE4E1'], shapes: ['circle', 'square', 'star'] });
        },

        typewriterEffect(text) {
            const lines = text.split('\n');
            let lineIndex = 0;
            
            const typeNextLine = () => {
                if (lineIndex < lines.length) {
                    const currentLine = lines[lineIndex];
                    const p = document.createElement('p');
                    p.className = 'acrostic-line';
                    this.elements.typewriterTextElement.appendChild(p);
                    
                    gsap.to(p, {
                        duration: currentLine.length * 0.08,
                        text: currentLine,
                        ease: 'none',
                        onComplete: () => {
                            gsap.to(p, {
                                duration: 0.3,
                                borderRight: 'none',
                                onComplete: () => {
                                    if (lineIndex < lines.length - 1) {
                                        confetti({ particleCount: 20, spread: 40, origin: { y: 0.6 }, colors: ['#FFD700', '#FFEA00'], shapes: ['circle'] });
                                    }
                                    lineIndex++;
                                    typeNextLine();
                                }
                            });
                        }
                    });
                }
            };
            typeNextLine();
        },

        triggerFinalConfetti() {
            const duration = 15 * 1000;
            const animationEnd = Date.now() + duration;
            const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0, colors: ['#FFD700', '#FFEA00', '#E8B923', '#FFFACD', '#FFE4E1'], shapes: ['circle', 'square', 'star'] };
            function randomInRange(min, max) { return Math.random() * (max - min) + min; }
            const interval = setInterval(() => {
                const timeLeft = animationEnd - Date.now();
                if (timeLeft <= 0) return clearInterval(interval);
                const particleCount = 50 * (timeLeft / duration);
                confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
                confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
            }, 200);
        },

        createPetals() {
            const goodbyeSection = document.getElementById('goodbye');
            for (let i = 0; i < 30; i++) {
                const petal = document.createElement('div');
                petal.className = 'petal';
                petal.style.width = `${Math.random() * 15 + 10}px`;
                petal.style.height = `${Math.random() * 20 + 10}px`;
                petal.style.left = `${Math.random() * 100}vw`;
                petal.style.animationDuration = `${Math.random() * 4 + 6}s`;
                petal.style.animationDelay = `${Math.random() * 5}s`;
                petal.style.transform = `rotate(${Math.random() * 360}deg)`;
                goodbyeSection.appendChild(petal);
            }
        }
    };
    app.init();
});