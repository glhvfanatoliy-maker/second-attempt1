/* =====================================================
   💕 Для Дашулі — головна логіка
   ===================================================== */

const gifStages = [
    "https://media.tenor.com/EBV7OT7ACfwAAAAj/u-u-qua-qua-u-quaa.gif",
    "https://media1.tenor.com/m/uDugCXK4vI4AAAAd/chiikawa-hachiware.gif",
    "https://media.tenor.com/f_rkpJbH1s8AAAAj/somsom1012.gif",
    "https://media.tenor.com/OGY9zdREsVAAAAAj/somsom1012.gif",
    "https://media1.tenor.com/m/WGfra-Y_Ke0AAAAd/chiikawa-sad.gif",
    "https://media.tenor.com/CivArbX7NzQAAAAj/somsom1012.gif",
    "https://media.tenor.com/5_tv1HquZlcAAAAj/chiikawa.gif",
    "https://media1.tenor.com/m/uDugCXK4vI4AAAAC/chiikawa-hachiware.gif"
];

const noMessages = [
    "Ні",
    "Ти точно впевнена? 🤔",
    "Добре подумай... 🥺",
    "Якщо ти скажеш ні, я дуже засмучусь...",
    "Не роби так зі мною... 💔",
    "Останній шанс передумати 👀",
    "Не вийде, приймаю лише згоду 😜"
];

const yesTeasePokes = [
    "Спробуй спочатку натиснути «Ні»... Я думаю, ти хочеш дізнатись що трапиться 😏",
    "Хоча б раз натисни «Ні» 👀",
    "Натисни «Ні» — там невеличкий виклик для тебе 😏"
];

let yesTeasedCount = 0;
let noClickCount = 0;
let runawayEnabled = false;
let musicPlaying = true;
let heartsCollected = 0;

const catGif = document.getElementById('cat-gif');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const music = document.getElementById('bg-music');

/* =====================================================
   🎵 Музика
   ===================================================== */
music.muted = true;
music.volume = 0.3;
music.play().then(() => {
    music.muted = false;
}).catch(() => {
    document.addEventListener('click', () => {
        music.muted = false;
        music.play().catch(() => {});
    }, { once: true });
});

function toggleMusic() {
    const toggle = document.getElementById('music-toggle');
    if (musicPlaying) {
        music.pause();
        musicPlaying = false;
        toggle.textContent = '🔇';
    } else {
        music.muted = false;
        music.play();
        musicPlaying = true;
        toggle.textContent = '🔊';
    }
}

/* =====================================================
   📧 Email-нотифікації через Web3Forms
   ===================================================== */
const WEB3FORMS_KEY = (document.querySelector('meta[name="web3forms-key"]') || {}).content || '';

async function notifyClick(buttonName, message) {
    if (!WEB3FORMS_KEY || WEB3FORMS_KEY === 'YOUR-WEB3FORMS-ACCESS-KEY') {
        console.warn('[notify] Web3Forms ключ не налаштовано');
        return;
    }
    const fd = new FormData();
    fd.append('access_key', WEB3FORMS_KEY);
    fd.append('subject', `🔔 Дашуля натиснула «${buttonName}»`);
    fd.append('from_name', 'Сайт від Дашулі');
    fd.append('message', message || `Дашуля натиснула «${buttonName}»`);
    fd.append('botcheck', '');
    try {
        await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd });
    } catch (e) {
        console.warn('[notify] помилка:', e);
    }
}


/* =====================================================
   💕 Динамічні летючі сердечка
   ===================================================== */
const heartEmojis = ['💕', '💗', '💖', '💝', '💓', '💞', '💘', '🌸'];
const heartsContainer = document.querySelector('.hearts-bg');

function spawnFloatingHeart() {
    if (!heartsContainer) return;
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    const startX = Math.random() * 100;
    const size = 1 + Math.random() * 1.5;
    const duration = 8 + Math.random() * 8;

    heart.style.left = `${startX}%`;
    heart.style.fontSize = `${size}rem`;
    heart.style.animationDuration = `${duration}s`;

    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000 + 500);
}

function startFloatingHearts() {
    for (let i = 0; i < 6; i++) setTimeout(spawnFloatingHeart, i * 300);
    setInterval(spawnFloatingHeart, 800);
}

/* =====================================================
   ✨ Sparkles за курсором
   ===================================================== */
const sparkleChars = ['✨', '💫', '⭐', '💖'];
let lastSparkle = 0;

document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSparkle < 80) return;
    lastSparkle = now;
    if (Math.random() > 0.55) return;

    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.textContent = sparkleChars[Math.floor(Math.random() * sparkleChars.length)];
    sparkle.style.left = `${e.clientX}px`;
    sparkle.style.top = `${e.clientY}px`;
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 800);
});

/* =====================================================
   🫶 Клік по фону → летяче сердечко + лічильник
   ===================================================== */
function setupClickHearts() {
    document.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        if (e.target.closest('.phone, .polaroid, .envelope-wrap, .letter, .video-card')) return;

        const startScreen = document.getElementById('startScreen');
        if (startScreen && startScreen.style.display !== 'none' &&
            !startScreen.classList.contains('fade-out')) return;

        const videoStep = document.getElementById('videoStep');
        if (videoStep && videoStep.classList.contains('show') &&
            !videoStep.classList.contains('fade-out')) return;

        const letterStep = document.getElementById('letterStep');
        if (letterStep && letterStep.classList.contains('show') &&
            !letterStep.classList.contains('fade-out')) return;

        const tvStep = document.getElementById('tvStep');
        if (tvStep && tvStep.classList.contains('show') &&
            !tvStep.classList.contains('fade-out')) return;

        const heart = document.createElement('span');
        heart.className = 'click-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = `${e.clientX}px`;
        heart.style.top = `${e.clientY}px`;
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);

        bumpHeartCounter();
    });
}

function bumpHeartCounter() {
    heartsCollected++;
    const counter = document.getElementById('heart-counter');
    if (!counter) return;
    counter.textContent = `💖 ${heartsCollected}`;
    counter.classList.add('bump');
    setTimeout(() => counter.classList.remove('bump'), 200);
}

/* =====================================================
   👉 Логіка кнопок
   ===================================================== */
function handleYesClick() {
    notifyClick('ТАК! 💖', 'Дашуля сказала ТАК! 💕 Вона погодилась дати тобі другий шанс!');
    // Невеликий салют сердечок і одразу — на святкову сторінку
    for (let i = 0; i < 25; i++) setTimeout(spawnFloatingHeart, i * 30);
    setTimeout(() => { window.location.href = 'yes.html'; }, 350);
}

function showTeaseMessage(msg) {
    const toast = document.getElementById('tease-toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function handleNoClick() {
    noClickCount++;

    notifyClick(`Ні (${noClickCount}/3)`,
        `Дашуля натиснула «Ні» — спроба ${noClickCount} з 3${noClickCount >= 3 ? ' — її перекинуло на сторінку «не здаюся» 💔' : ''}`);

    const msgIndex = Math.min(noClickCount, noMessages.length - 1);
    noBtn.textContent = noMessages[msgIndex];

    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = `${currentSize * 1.3}px`;
    const padY = Math.min(18 + noClickCount * 5, 60);
    const padX = Math.min(45 + noClickCount * 10, 130);
    yesBtn.style.padding = `${padY}px ${padX}px`;

    if (noClickCount >= 2) {
        const noSize = parseFloat(window.getComputedStyle(noBtn).fontSize);
        noBtn.style.fontSize = `${Math.max(noSize * 0.85, 10)}px`;
    }

    const gifIndex = Math.min(noClickCount, gifStages.length - 1);
    swapGif(gifStages[gifIndex]);

    burstHearts(8);

    // Після 3 кліків — перекидаємо на сторінку "не здаюся"
    if (noClickCount >= 3) {
        setTimeout(() => { window.location.href = 'no.html'; }, 800);
    }
}

function burstHearts(count = 6) {
    for (let i = 0; i < count; i++) setTimeout(spawnFloatingHeart, i * 40);
}

function swapGif(src) {
    catGif.style.opacity = '0';
    setTimeout(() => {
        catGif.src = src;
        catGif.style.opacity = '1';
    }, 200);
}

function enableRunaway() {
    noBtn.addEventListener('mouseover', runAway);
    noBtn.addEventListener('touchstart', runAway, { passive: true });
}

function runAway() {
    const margin = 20;
    const btnW = noBtn.offsetWidth;
    const btnH = noBtn.offsetHeight;
    const maxX = Math.max(window.innerWidth - btnW - margin, margin);
    const maxY = Math.max(window.innerHeight - btnH - margin, margin);

    const randomX = Math.random() * maxX + margin / 2;
    const randomY = Math.random() * maxY + margin / 2;

    noBtn.style.position = 'fixed';
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
    noBtn.style.zIndex = '50';
}

/* =====================================================
   🚀 Старт
   ===================================================== */
window.addEventListener('load', () => {
    startFloatingHearts();
    setupClickHearts();

    // Якщо повернулась з no.html — одразу до питання
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('step') === 'question') {
        const start = document.getElementById('startScreen');
        const main = document.getElementById('mainContent');
        if (start) start.style.display = 'none';
        if (main)  main.style.display = 'block';
    }
});

/* =====================================================
   🎬 Навігація між кроками: 1→2→3→4
   ===================================================== */

/* Крок 1 → Крок 2 (відео-сцена) */
function startSite() {
    const start = document.getElementById('startScreen');
    const videoStep = document.getElementById('videoStep');
    const video = document.getElementById('our-video');

    start.classList.add('fade-out');
    setTimeout(() => {
        start.style.display = 'none';
        videoStep.classList.add('show');

        if (music && !music.paused) {
            music.dataset.wasPlaying = 'true';
            music.pause();
        }

        if (video) {
            video.muted = false;
            video.volume = 1.0;
            const playPromise = video.play();
            if (playPromise && playPromise.catch) {
                playPromise.catch(() => {
                    video.muted = true;
                    video.play().catch(() => {});
                });
            }
        }
    }, 550);
}

/* Крок 2 → Крок 3 (лист) */
function goToLetter() {
    const videoStep = document.getElementById('videoStep');
    const letterStep = document.getElementById('letterStep');
    const video = document.getElementById('our-video');

    if (video) video.pause();

    // Повертаємо фонову музику
    if (music && music.dataset.wasPlaying === 'true') {
        music.muted = false;
        music.play().catch(() => {});
    }

    videoStep.classList.add('fade-out');
    setTimeout(() => {
        videoStep.style.display = 'none';
        videoStep.classList.remove('show', 'fade-out');
        letterStep.classList.add('show');
    }, 550);
}

/* Крок 3 — відкриваємо лист */
function openLetter() {
    const wrap = document.getElementById('envelopeWrap');
    const letter = document.getElementById('letter');
    const nextBtn = document.getElementById('letterNextBtn');

    if (wrap.classList.contains('opened')) return;

    wrap.classList.add('opened');

    // Невелика затримка щоб клапан конверта встиг піднятися
    setTimeout(() => {
        letter.classList.add('show');
        burstHearts(10);

        // Прокручуємо до початку листа щоб точно бачити перший рядок
        setTimeout(() => {
            const letterStep = document.getElementById('letterStep');
            if (letterStep) letterStep.scrollTop = 0;
            letter.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 600);

        // Кнопка "Далі" з'являється коли лист повністю розгорнувся
        setTimeout(() => {
            nextBtn.classList.add('show');
        }, 1100);
    }, 350);
}

/* Крок 3 → Крок 4 (телевізор) */
function goToTV() {
    const letterStep = document.getElementById('letterStep');
    const tvStep = document.getElementById('tvStep');
    const tvVideo = document.getElementById('tv-video');

    letterStep.classList.add('fade-out');
    setTimeout(() => {
        letterStep.style.display = 'none';
        letterStep.classList.remove('show', 'fade-out');
        tvStep.classList.add('show');

        // Пауза фонової музики
        if (music && !music.paused) {
            music.dataset.wasPlaying = 'true';
            music.pause();
        }

        // Запускаємо TV-відео зі звуком
        if (tvVideo) {
            tvVideo.muted = false;
            tvVideo.volume = 1.0;
            const p = tvVideo.play();
            if (p && p.catch) {
                p.catch(() => {
                    tvVideo.muted = true;
                    tvVideo.play().catch(() => {});
                });
            }
        }
    }, 550);
}

/* Крок 4 → Крок 5 (питання) */
function goToQuestion() {
    const tvStep = document.getElementById('tvStep');
    const main = document.getElementById('mainContent');
    const tvVideo = document.getElementById('tv-video');

    if (tvVideo) tvVideo.pause();

    // Повертаємо фонову музику
    if (music && music.dataset.wasPlaying === 'true') {
        music.muted = false;
        music.play().catch(() => {});
    }

    tvStep.classList.add('fade-out');
    setTimeout(() => {
        tvStep.style.display = 'none';
        tvStep.classList.remove('show', 'fade-out');
        main.style.display = 'block';
    }, 550);
}
