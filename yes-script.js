/* =====================================================
   🎉 Святкова сторінка
   ===================================================== */

let musicPlaying = false;

const heartEmojis = ['💕', '💗', '💖', '💝', '💓', '💞', '💘', '🌸'];
const sparkleChars = ['✨', '💫', '⭐', '💖'];
const heartsContainer = document.querySelector('.hearts-bg');

window.addEventListener('load', () => {
    launchConfetti();
    startFloatingHearts();
    setupSparkles();
    setupClickHearts();

    // Автоплей музики (можна, бо користувач прийшов сюди кліком)
    const music = document.getElementById('bg-music');
    music.volume = 0.35;
    music.play().catch(() => {});
    musicPlaying = true;
    document.getElementById('music-toggle').textContent = '🔊';
});

/* =====================================================
   🎊 Конфеті
   ===================================================== */
function launchConfetti() {
    const colors = ['#ff69b4', '#ff1493', '#ff85a2', '#ffb3c1', '#ffdf00', '#fff', '#ff6347'];
    const duration = 7000;
    const end = Date.now() + duration;

    // Перший великий вибух
    confetti({
        particleCount: 180,
        spread: 110,
        origin: { x: 0.5, y: 0.3 },
        colors,
        scalar: 1.1
    });

    // Бічні гармати
    const interval = setInterval(() => {
        if (Date.now() > end) {
            clearInterval(interval);
            return;
        }
        confetti({ particleCount: 40, angle:  60, spread: 60, origin: { x: 0,   y: 0.65 }, colors });
        confetti({ particleCount: 40, angle: 120, spread: 60, origin: { x: 1,   y: 0.65 }, colors });
    }, 280);

    // Сердечка-конфеті після першого вибуху
    setTimeout(() => {
        confetti({
            particleCount: 70,
            spread: 100,
            origin: { y: 0.5 },
            colors: ['#ff1493', '#ff69b4', '#ffb3c1'],
            shapes: ['circle']
        });
    }, 1000);
}

/* =====================================================
   💕 Летючі сердечка
   ===================================================== */
function spawnFloatingHeart() {
    if (!heartsContainer) return;
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    const startX = Math.random() * 100;
    const size = 1.2 + Math.random() * 1.5;
    const duration = 7 + Math.random() * 8;

    heart.style.left = `${startX}%`;
    heart.style.fontSize = `${size}rem`;
    heart.style.animationDuration = `${duration}s`;

    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000 + 500);
}

function startFloatingHearts() {
    for (let i = 0; i < 10; i++) setTimeout(spawnFloatingHeart, i * 200);
    setInterval(spawnFloatingHeart, 600);
}

/* =====================================================
   ✨ Sparkles за курсором
   ===================================================== */
let lastSparkle = 0;
function setupSparkles() {
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastSparkle < 80) return;
        lastSparkle = now;
        if (Math.random() > 0.55) return;

        const sparkle = document.createElement('span');
        sparkle.className = 'sparkle';
        sparkle.textContent = sparkleChars[Math.floor(Math.random() * sparkleChars.length)];
        sparkle.style.left = `${e.clientX}px`;
        sparkle.style.top  = `${e.clientY}px`;
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 800);
    });
}

/* =====================================================
   💖 Клік по фону → сердечко
   ===================================================== */
function setupClickHearts() {
    document.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;

        const heart = document.createElement('span');
        heart.className = 'click-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = `${e.clientX}px`;
        heart.style.top  = `${e.clientY}px`;
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);

        // Невеликий вибух конфеті від кліку
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 12,
                spread: 50,
                origin: {
                    x: e.clientX / window.innerWidth,
                    y: e.clientY / window.innerHeight
                },
                colors: ['#ff1493', '#ff69b4', '#ffb3c1', '#fff'],
                scalar: 0.8
            });
        }
    });
}

/* =====================================================
   🎵 Музика
   ===================================================== */
function toggleMusic() {
    const music = document.getElementById('bg-music');
    const toggle = document.getElementById('music-toggle');
    if (musicPlaying) {
        music.pause();
        musicPlaying = false;
        toggle.textContent = '🔇';
    } else {
        music.play();
        musicPlaying = true;
        toggle.textContent = '🔊';
    }
}
