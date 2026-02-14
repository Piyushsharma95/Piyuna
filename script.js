// Screen Management
let currentScreen = 0;
const screens = ['initial-screen', 'letter-screen', 'love-screen', 'memories-screen', 'final-screen'];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeCanvas();
    setupEventListeners();
    setupMusicPlayer();
    setupInteractiveReasons();
});

// Music Player Logic
function setupMusicPlayer() {
    const musicToggle = document.getElementById('music-toggle');
    const audio = document.getElementById('bg-music');
    let isPlaying = false;

    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            musicToggle.classList.remove('playing');
        } else {
            audio.play().catch(e => console.log("Audio play failed, user interaction needed first."));
            musicToggle.classList.add('playing');
        }
        isPlaying = !isPlaying;
    });
}

// Interactive Reasons Logic
function setupInteractiveReasons() {
    const hearts = document.querySelectorAll('.reason-heart');
    const display = document.getElementById('reason-display');

    hearts.forEach(heart => {
        heart.addEventListener('click', () => {
            const reason = heart.getAttribute('data-reason');

            // Add click effect
            createHeartBurst(window.event.clientX, window.event.clientY);

            // Text effect
            display.classList.remove('active');
            setTimeout(() => {
                display.textContent = reason;
                display.classList.add('active');
            }, 300);

            // Scale heart
            heart.style.transform = 'scale(1.5) rotate(20deg)';
            setTimeout(() => heart.style.transform = '', 500);
        });
    });
}

// Canvas for Floating Hearts
function initializeCanvas() {
    const canvas = document.getElementById('hearts-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const hearts = [];
    const heartCount = 30;

    class Heart {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + Math.random() * 100;
            this.size = Math.random() * 20 + 10;
            this.speed = Math.random() * 1 + 0.5;
            this.opacity = Math.random() * 0.5 + 0.3;
            this.wobble = Math.random() * 2;
            this.wobbleSpeed = Math.random() * 0.05 + 0.01;
        }

        update() {
            this.y -= this.speed;
            this.wobble += this.wobbleSpeed;

            if (this.y + this.size < 0) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = `hsl(${330 + Math.sin(this.wobble) * 20}, 100%, 70%)`;

            const x = this.x + Math.sin(this.wobble) * 20;
            const y = this.y;
            const size = this.size;

            // Draw heart shape
            ctx.beginPath();
            ctx.moveTo(x, y + size / 4);
            ctx.bezierCurveTo(x, y, x - size / 2, y - size / 2, x - size / 2, y + size / 4);
            ctx.bezierCurveTo(x - size / 2, y + size / 2, x, y + size, x, y + size * 1.2);
            ctx.bezierCurveTo(x, y + size, x + size / 2, y + size / 2, x + size / 2, y + size / 4);
            ctx.bezierCurveTo(x + size / 2, y - size / 2, x, y, x, y + size / 4);
            ctx.fill();
            ctx.restore();
        }
    }

    // Create hearts
    for (let i = 0; i < heartCount; i++) {
        hearts.push(new Heart());
    }

    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        hearts.forEach(heart => {
            heart.update();
            heart.draw();
        });

        requestAnimationFrame(animate);
    }

    animate();

    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Event Listeners
function setupEventListeners() {
    document.getElementById('start-btn').addEventListener('click', (e) => {
        transitionToScreen(1);
        createHeartBurst(e.clientX, e.clientY);
        // Start music on first interaction
        const audio = document.getElementById('bg-music');
        const musicToggle = document.getElementById('music-toggle');
        if (!musicToggle.classList.contains('playing')) {
            audio.play().then(() => musicToggle.classList.add('playing')).catch(err => console.log("Auto-play error"));
        }
    });

    document.getElementById('next-btn').addEventListener('click', (e) => {
        transitionToScreen(2);
        createHeartBurst(e.clientX, e.clientY);
    });

    document.getElementById('final-btn').addEventListener('click', (e) => {
        transitionToScreen(3);
        createHeartBurst(e.clientX, e.clientY);
    });

    document.getElementById('to-promises-btn').addEventListener('click', (e) => {
        transitionToScreen(4);
        createHeartBurst(e.clientX, e.clientY);
    });
}

// Screen Transition
function transitionToScreen(screenIndex) {
    const currentScreenEl = document.getElementById(screens[currentScreen]);
    const nextScreenEl = document.getElementById(screens[screenIndex]);

    // Trigger confetti
    createConfetti();

    currentScreenEl.style.animation = 'fadeOut 0.5s forwards';

    setTimeout(() => {
        currentScreenEl.classList.remove('active');
        nextScreenEl.classList.add('active');
        currentScreen = screenIndex;

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 500);
}

// Add fade out animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        to {
            opacity: 0;
            transform: scale(0.95);
        }
    }
`;
document.head.appendChild(style);

// Heart Burst Effect on Click
function createHeartBurst(x, y) {
    const burstContainer = document.createElement('div');
    burstContainer.style.position = 'fixed';
    burstContainer.style.left = x + 'px';
    burstContainer.style.top = y + 'px';
    burstContainer.style.pointerEvents = 'none';
    burstContainer.style.zIndex = '9999';
    document.body.appendChild(burstContainer);

    for (let i = 0; i < 12; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '💕';
        heart.style.position = 'absolute';
        heart.style.fontSize = '20px';
        heart.style.animation = `burstHeart 1s ease-out forwards`;
        heart.style.animationDelay = `${i * 0.05}s`;

        const angle = (360 / 12) * i;
        const distance = 100;
        heart.style.setProperty('--angle', angle + 'deg');
        heart.style.setProperty('--distance', distance + 'px');

        burstContainer.appendChild(heart);
    }

    // Add animation
    const burstStyle = document.createElement('style');
    burstStyle.textContent = `
        @keyframes burstHeart {
            0% {
                transform: translate(-50%, -50%) rotate(0deg) translateY(0) scale(0);
                opacity: 1;
            }
            100% {
                transform: translate(-50%, -50%) rotate(720deg) translateY(var(--distance)) scale(1);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(burstStyle);

    setTimeout(() => {
        document.body.removeChild(burstContainer);
    }, 2000);
}

// Add sparkles on mouse move
let sparkleTimeout;
document.addEventListener('mousemove', (e) => {
    clearTimeout(sparkleTimeout);
    sparkleTimeout = setTimeout(() => {
        if (Math.random() > 0.7) {
            createSparkle(e.clientX, e.clientY);
        }
    }, 50);
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '9999';
    sparkle.style.fontSize = '20px';
    sparkle.style.animation = 'sparkleEffect 1s ease-out forwards';
    document.body.appendChild(sparkle);

    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
        @keyframes sparkleEffect {
            0% {
                transform: translate(-50%, -50%) scale(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translate(-50%, -50%) scale(1.5) rotate(180deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(sparkleStyle);

    setTimeout(() => {
        if (document.body.contains(sparkle)) {
            document.body.removeChild(sparkle);
        }
    }, 1000);
}

// Add romantic quotes that appear randomly
const romanticQuotes = [
    "Every love story is beautiful, but ours is my favorite 💕",
    "You are my today and all of my tomorrows 🌹",
    "In a sea of people, my eyes will always search for you ✨",
    "You are the finest, loveliest, tenderest person I have ever known 💖",
    "I love you not only for what you are, but for what I am when I am with you 💝"
];

// Show random quote periodically (only on final screen)
setInterval(() => {
    if (currentScreen === 3) {
        showFloatingQuote();
    }
}, 8000);

function showFloatingQuote() {
    const quote = romanticQuotes[Math.floor(Math.random() * romanticQuotes.length)];
    const quoteEl = document.createElement('div');
    quoteEl.textContent = quote;
    quoteEl.style.position = 'fixed';
    quoteEl.style.top = '20%';
    quoteEl.style.left = '50%';
    quoteEl.style.transform = 'translateX(-50%)';
    quoteEl.style.background = 'linear-gradient(135deg, rgba(255, 0, 110, 0.9), rgba(214, 40, 40, 0.9))';
    quoteEl.style.color = 'white';
    quoteEl.style.padding = '20px 40px';
    quoteEl.style.borderRadius = '50px';
    quoteEl.style.fontSize = '1.2rem';
    quoteEl.style.fontFamily = "'Playfair Display', serif";
    quoteEl.style.fontStyle = 'italic';
    quoteEl.style.zIndex = '10000';
    quoteEl.style.boxShadow = '0 10px 40px rgba(255, 0, 110, 0.5)';
    quoteEl.style.animation = 'floatQuote 6s ease-in-out forwards';
    quoteEl.style.pointerEvents = 'none';
    quoteEl.style.textAlign = 'center';
    quoteEl.style.maxWidth = '80%';

    const quoteStyle = document.createElement('style');
    quoteStyle.textContent = `
        @keyframes floatQuote {
            0% {
                opacity: 0;
                transform: translateX(-50%) translateY(20px);
            }
            10%, 90% {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
            100% {
                opacity: 0;
                transform: translateX(-50%) translateY(-20px);
            }
        }
    `;
    document.head.appendChild(quoteStyle);

    document.body.appendChild(quoteEl);

    setTimeout(() => {
        if (document.body.contains(quoteEl)) {
            document.body.removeChild(quoteEl);
        }
    }, 6000);
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        if (currentScreen < screens.length - 1) {
            const buttons = ['start-btn', 'next-btn', 'final-btn'];
            const btn = document.getElementById(buttons[currentScreen]);
            if (btn) {
                btn.click();
            }
        }
    }
});

// Love Confetti Effect
function createConfetti() {
    const confettiContainer = document.getElementById('confetti-container');
    const emojis = ['💕', '❤️', '💖', '🌹', '💝', '💗', '💘', '✨', '💞', '🥰', '💋', '🌺', '🎀', '🌸', '💟'];
    const confettiCount = 30;

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            confetti.style.animationDelay = Math.random() * 0.5 + 's';

            confettiContainer.appendChild(confetti);

            setTimeout(() => {
                if (confettiContainer.contains(confetti)) {
                    confettiContainer.removeChild(confetti);
                }
            }, 5000);
        }, i * 100);
    }
}

console.log('%c💕 Made with love for Sapna 💕', 'color: #ff006e; font-size: 20px; font-weight: bold; text-shadow: 0 0 10px rgba(255, 0, 110, 0.5);');
