/* =====================================================
   🎁 Сторінка вибору подарунка — відправка через Web3Forms
   ===================================================== */

// 🎵 Музика
let musicPlaying = true;
const music = document.getElementById('bg-music');

if (music) {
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
}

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

// 💕 Летючі сердечка (як на головній)
const heartEmojis = ['💕', '💗', '💖', '💝', '💓', '💞', '💘', '🌸'];
const heartsContainer = document.querySelector('.hearts-bg');

function spawnFloatingHeart() {
    if (!heartsContainer) return;
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${1 + Math.random() * 1.5}rem`;
    heart.style.animationDuration = `${8 + Math.random() * 8}s`;
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 16500);
}

window.addEventListener('load', () => {
    for (let i = 0; i < 6; i++) setTimeout(spawnFloatingHeart, i * 300);
    setInterval(spawnFloatingHeart, 800);
});

// 📤 Відправка форми через Web3Forms
const form = document.getElementById('giftForm');
const status = document.getElementById('form-status');
const submitBtn = form ? form.querySelector('.gift-submit-btn') : null;

if (form) {
    // Беремо ключ з meta-тегу — щоб не дублювати в HTML
    const META_KEY = (document.querySelector('meta[name="web3forms-key"]') || {}).content || '';
    const hiddenAccessKey = form.querySelector('input[name="access_key"]');
    if (META_KEY && hiddenAccessKey) {
        hiddenAccessKey.value = META_KEY;
    }

    // Показуємо назву обраного файлу
    const photoInput = document.getElementById('photo');
    const fileChosen = document.getElementById('fileChosen');
    if (photoInput && fileChosen) {
        photoInput.addEventListener('change', () => {
            const f = photoInput.files && photoInput.files[0];
            if (f) {
                const sizeKB = (f.size / 1024).toFixed(0);
                fileChosen.textContent = `📎 ${f.name} (${sizeKB} KB)`;
                fileChosen.classList.add('has-file');
            } else {
                fileChosen.textContent = 'Файл не вибрано';
                fileChosen.classList.remove('has-file');
            }
        });
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Підставляємо ключ із meta — на випадок якщо змінився
        if (META_KEY && hiddenAccessKey) {
            hiddenAccessKey.value = META_KEY;
        }

        // Перевіряємо що щось обрано/написано
        const formData = new FormData(form);
        const wish = (formData.get('custom_wish') || '').trim();
        const photoFile = formData.get('photo');
        const hasPhoto = photoFile && photoFile.size > 0;
        const giftCount = ['gift_1', 'gift_2', 'gift_3', 'gift_4']
            .filter(k => formData.get(k)).length;

        if (!wish && !hasPhoto && giftCount === 0) {
            status.className = 'form-status error';
            status.textContent = 'Обери хоча б один варіант, напиши побажання або додай фото 🌸';
            return;
        }

        // Перевірка access_key
        const accessKey = formData.get('access_key');
        if (!accessKey || accessKey === 'YOUR-WEB3FORMS-ACCESS-KEY') {
            status.className = 'form-status error';
            status.textContent = '⚠️ Сайт ще не налаштований. Перевір web3forms-key в meta-тегу.';
            return;
        }

        status.className = 'form-status loading';
        status.textContent = 'Відправляю... 💌';
        submitBtn.disabled = true;

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (response.ok && data.success) {
                status.className = 'form-status success';
                status.innerHTML = '✅ Готово! Я вже отримав твоє повідомлення 💖';
                form.querySelectorAll('input, textarea, button').forEach(el => el.disabled = true);
                // Салют сердечок
                for (let i = 0; i < 30; i++) setTimeout(spawnFloatingHeart, i * 50);
            } else {
                throw new Error(data.message || 'Невідома помилка');
            }
        } catch (err) {
            status.className = 'form-status error';
            status.textContent = '😢 Не вдалося відправити: ' + (err.message || 'спробуй пізніше');
            submitBtn.disabled = false;
        }
    });
}
