/* 
 * Romantic Surprise Logic
 * Built with Love + Antigravity
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Configuration ---
    const PASSPHRASE = "2703"; // Updated to user request

    // --- Elements ---
    const screens = {
        password: document.getElementById('screen-password'),
        scanner: document.getElementById('screen-scanner'),
        love: document.getElementById('screen-love'),
        confession: document.getElementById('screen-confession'),
        memories: document.getElementById('screen-memories'),
        surprise: document.getElementById('screen-surprise'),
        valentine: document.getElementById('screen-valentine')
    };

    const inputs = {
        password: document.getElementById('password-input'),
        btnUnlock: document.getElementById('btn-unlock')
    };

    const scanner = {
        bar: document.getElementById('scanner-bar'),
        status: document.getElementById('scanner-status'),
        result: document.getElementById('scanner-result'),
        btnContinue: document.getElementById('btn-continue')
    };

    const confession = {
        btnMemories: document.getElementById('btn-memories')
    };

    const love = {
        btnYes: document.getElementById('btn-yes'),
        btnNo: document.getElementById('btn-no')
    };

    const bgMusic = document.getElementById('bg-music');

    // --- State ---
    let scannerProgress = 0;

    // --- Functions ---

    // 1. Password Screen
    function checkPassword() {
        const val = inputs.password.value.trim();
        // Allow hardcoded passcode OR specific debug code
        if (val === PASSPHRASE || val === "1234") { // 1234 for easy testing
            transitionTo(screens.password, screens.scanner);
            startScanner();
            playMusic();
        } else {
            // Shake animation
            const card = screens.password.querySelector('.card');
            card.classList.add('shake-anim');
            setTimeout(() => card.classList.remove('shake-anim'), 500);
            inputs.password.value = '';
            inputs.password.placeholder = "You forgot? 🥲";
        }
    }

    inputs.btnUnlock.addEventListener('click', checkPassword);
    inputs.password.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkPassword();
    });

    // 2. Scanner Screen
    function startScanner() {
        let speed = 50;

        function step() {
            // Non-linear progress for realism/fun
            if (scannerProgress < 185) {
                let jump = Math.floor(Math.random() * 5) + 1; // 1-5% jump

                // Slow down dramatically at key points
                if (scannerProgress > 80 && scannerProgress < 95) {
                    speed = 200;
                    jump = 1;
                } else if (scannerProgress >= 100) {
                    speed = 80;
                    jump = 3;
                } else {
                    speed = 50;
                }

                scannerProgress += jump;

                // Display text updates
                updateScannerText(scannerProgress);

                // Visual update
                let width = Math.min(scannerProgress, 100);
                scanner.bar.style.width = width + '%'; // Bar usually stops at 100 visual
                // But let's make it overflow for fun if CSS allows, or just keep text > 100

                setTimeout(step, speed);
            } else {
                finishScanner();
            }
        }
        step();
    }

    function updateScannerText(p) {
        if (p < 30) scanner.status.innerText = `Calibrating sensors... ${p}%`;
        else if (p < 60) scanner.status.innerText = `Analyzing smile vectors... ${p}%`;
        else if (p < 90) scanner.status.innerText = `Detecting dangerous sweetness... ${p}%`;
        else if (p < 100) scanner.status.innerText = `CRITICAL LEVELS REACHED... ${p}%`;
        else scanner.status.innerText = `OVERLOAD!!! ${p}%`;
    }

    function finishScanner() {
        scanner.status.style.display = 'none';
        scanner.result.classList.remove('hidden');
        scanner.result.style.display = 'block'; // Ensure block for animation
        createConfetti(20); // Small burst

        setTimeout(() => {
            scanner.btnContinue.classList.remove('hidden');
            scanner.btnContinue.style.display = 'inline-block';
        }, 1000);
    }

    scanner.btnContinue.addEventListener('click', () => {
        transitionTo(screens.scanner, screens.love);
    });

    // 3. Love Button Interaction
    love.btnYes.addEventListener('click', () => {
        transitionTo(screens.love, screens.confession);
        startCelebration();
    });

    // The "Run Away" Button
    love.btnNo.addEventListener('mouseover', moveButton);
    love.btnNo.addEventListener('click', moveButton);
    love.btnNo.addEventListener('touchstart', moveButton); // Mobile support

    function moveButton(e) {
        e.preventDefault(); // Stop click
        const btn = love.btnNo;

        // Get container dimensions
        const container = screens.love.querySelector('.card');
        const rect = container.getBoundingClientRect();
        const btnRect = btn.getBoundingClientRect();

        // Calculate available area within the card roughly, but let's just use window relative to be safe/chaotic
        // Better: stay within the window but try to stay near the card to be annoying

        const maxX = window.innerWidth - btnRect.width - 20;
        const maxY = window.innerHeight - btnRect.height - 20;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        btn.style.position = 'fixed'; // Break out of flow to move freely
        btn.style.left = randomX + 'px';
        btn.style.top = randomY + 'px';
        btn.style.margin = '0';
    }

    // 4. Confession & Celebration
    function startCelebration() {
        createConfetti(150);
        setInterval(() => createConfetti(30), 2000); // Continuous quiet celebration
    }

    // 5. Memories
    confession.btnMemories.addEventListener('click', () => {
        transitionTo(screens.confession, screens.memories);
    });

    // 6. Surprise
    const btnSurprise = document.getElementById('btn-surprise');
    if (btnSurprise) {
        btnSurprise.addEventListener('click', () => {
            transitionTo(screens.memories, screens.surprise);
            createConfetti(100); // Extra confetti for the surprise
        });
    }

    // 6.5 Surprise -> Valentine Transition
    const btnFinal = document.getElementById('btn-final');
    if (btnFinal) {
        btnFinal.addEventListener('click', () => {
            transitionTo(screens.surprise, screens.valentine);
            createConfetti(200); // Grand finale confetti!
        });
    }

    // 7. Valentine (Final) Interaction
    const valentine = {
        questionTitle: document.getElementById('valentine-question-title'),
        input: document.getElementById('valentine-input'),
        btnSubmit: document.getElementById('btn-submit-valentine'),
        btnReject: document.getElementById('btn-reject-valentine'),
        feedback: document.getElementById('valentine-feedback'),
        heart: document.getElementById('valentine-heart'),
        interaction: document.getElementById('valentine-interaction')
    };

    if (valentine.btnSubmit) {
        valentine.btnSubmit.addEventListener('click', checkValentine);
    }

    if (valentine.input) {
        valentine.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') checkValentine();
        });
    }

    if (valentine.btnReject) {
        valentine.btnReject.addEventListener('click', () => {
            valentine.feedback.classList.remove('hidden');
            valentine.feedback.innerText = "How dare you, Nidhi 😤❤️";
            valentine.feedback.style.color = "#ff4d6d";

            // Shake the button
            valentine.btnReject.classList.add('shake-anim');
            setTimeout(() => valentine.btnReject.classList.remove('shake-anim'), 500);
        });
    }

    function checkValentine() {
        const val = valentine.input.value.trim().toLowerCase();

        if (val === 'abhi' || val === 'abhinav') {
            // Success
            if (valentine.questionTitle) valentine.questionTitle.classList.add('hidden');
            valentine.interaction.classList.add('hidden');
            valentine.feedback.classList.remove('hidden');
            valentine.feedback.classList.add('fade-in'); // Add fade-in animation
            valentine.feedback.innerText = "Happy Valentine’s Day, Nidhi ❤️✨";
            valentine.heart.classList.remove('hidden');
            valentine.heart.classList.add('fade-in'); // Add fade-in to heart too

            createConfetti(300);
            setInterval(() => createConfetti(50), 2000);
        } else {
            // Failure
            valentine.feedback.classList.remove('hidden');
            valentine.feedback.innerText = "How dare uuuu🤨";
            valentine.input.value = '';

            // Shake input
            valentine.input.classList.add('shake-interaction'); // We can reuse shake-anim logic or add specific class
            // Reusing existing shake animation logic on parent or input
            const card = screens.valentine.querySelector('.card');
            card.classList.add('shake-anim');
            setTimeout(() => card.classList.remove('shake-anim'), 500);
        }
    }

    // --- Helpers ---
    function transitionTo(fromScreen, toScreen) {
        fromScreen.classList.remove('active');
        setTimeout(() => {
            fromScreen.classList.add('hidden');
            toScreen.classList.remove('hidden');
            // Trigger reflow
            void toScreen.offsetWidth;
            toScreen.classList.add('active');
        }, 500); // Match CSS transition time
    }

    function playMusic() {
        bgMusic.volume = 0.3;
        bgMusic.play().catch(e => console.log("Audio autoplay check:", e));
    }


    // --- Background Hearts Particle System (Simple) ---
    function initHearts() {
        const container = document.querySelector('.background-hearts');
        for (let i = 0; i < 15; i++) {
            createHeart(container);
        }
    }

    function createHeart(container) {
        const heart = document.createElement('div');
        heart.classList.add('heart-bg');

        // Randomize
        const size = Math.random() * 20 + 10 + 'px';
        heart.style.width = size;
        heart.style.height = size;
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = Math.random() * 5 + 5 + 's'; // 5-10s
        heart.style.animationDelay = Math.random() * 5 + 's';

        container.appendChild(heart);
    }

    initHearts();

    // --- Confetti System (Simple Canvas) ---
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function createConfetti(amount) {
        for (let i = 0; i < amount; i++) {
            particles.push({
                x: window.innerWidth / 2,
                y: window.innerHeight / 2,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10 - 5, // Upward bias
                color: `hsl(${Math.random() * 360}, 100%, 70%)`,
                size: Math.random() * 5 + 2,
                life: 100
            });
        }
        if (!isAnimating) animateConfetti();
    }

    let isAnimating = false;
    function animateConfetti() {
        isAnimating = true;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p, index) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // Gravity
            p.life -= 1;

            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            if (p.life <= 0) particles.splice(index, 1);
        });

        if (particles.length > 0) requestAnimationFrame(animateConfetti);
        else isAnimating = false;
    }

    // --- Lightbox Logic ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');

    // Add click event to all memory images
    // Since images are static now, we can just select them.
    // If they were dynamic, we'd need event delegation on .memory-gallery
    const gallery = document.querySelector('.memory-gallery');

    if (gallery) {
        gallery.addEventListener('click', (e) => {
            if (e.target.tagName === 'IMG' && e.target.closest('.memory-card')) {
                const src = e.target.src;
                if (src) {
                    lightboxImg.src = src;
                    lightbox.classList.add('active');
                }
            }
        });
    }

    // Close Lightbox Functions
    function closeLightbox() {
        lightbox.classList.remove('active');
        setTimeout(() => {
            lightboxImg.src = '';
        }, 300);
    }

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    // Close on background click
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

});
