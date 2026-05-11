// Estado do site
let currentScreen = 'intro';
let currentPath = null;
let isPlaying = false;

// Elementos
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicStatus = document.getElementById('musicStatus');

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    initializeParticles();
    setupMusicControl();
    showScreen('intro');
});

// NAVEGAÇÃO ENTRE TELAS
function showScreen(screenName) {
    // Esconder todas as telas
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Mostrar tela desejada
    const screen = document.getElementById(screenName + 'Screen');
    if (screen) {
        screen.classList.add('active');
        currentScreen = screenName;
    }

    window.scrollTo(0, 0);
}

function goToChoices() {
    showScreen('choices');
}

function selectPath(path) {
    currentPath = path;
    showScreen(path);
    updateMusicForPath(path);
}

function goToFinal() {
    showScreen('final');
}

function restart() {
    currentPath = null;
    showScreen('intro');
    stopMusic();
}

// CONTROLE DE MÚSICA
function setupMusicControl() {
    musicToggle.addEventListener('click', toggleMusic);
}

function toggleMusic() {
    if (isPlaying) {
        stopMusic();
    } else {
        playMusic();
    }
}

function playMusic() {
    bgMusic.play().then(() => {
        isPlaying = true;
        updateMusicUI();
    }).catch(err => {
        console.log('Autoplay bloqueado:', err);
        musicStatus.textContent = 'Clique para tocar';
    });
}

function stopMusic() {
    bgMusic.pause();
    isPlaying = false;
    updateMusicUI();
}

function updateMusicUI() {
    if (isPlaying) {
        musicToggle.style.background = 'rgba(255, 77, 109, 0.3)';
        musicToggle.style.borderColor = 'var(--color-red)';
        musicToggle.style.color = 'var(--color-red)';
        musicStatus.textContent = '🎵 Tocando';
    } else {
        musicToggle.style.background = 'rgba(255, 182, 193, 0.2)';
        musicToggle.style.borderColor = 'var(--color-pink)';
        musicToggle.style.color = 'var(--color-pink)';
        musicStatus.textContent = 'Pausado';
    }
}

function updateMusicForPath(path) {
    // Reiniciar música quando muda de caminho
    if (isPlaying) {
        bgMusic.currentTime = 0;
        bgMusic.play();
    }
}

// PARTÍCULAS
function initializeParticles() {
    const container = document.getElementById('particlesContainer');
    const particleCount = window.innerWidth > 768 ? 20 : 10;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle heart';
        particle.textContent = '💖';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
        container.appendChild(particle);
    }
}

// EFEITO FINAL - CHUVA DE CORAÇÕES
function triggerFinal() {
    const duration = 3000;
    const heartCount = 50;

    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart-rain';
            heart.textContent = '❤️';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 2 + 1) + 'rem';
            heart.style.opacity = Math.random() * 0.7 + 0.3;
            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 3000);
        }, i * 30);
    }

    // Efeito de brilho
    const finalScreen = document.getElementById('finalScreen');
    finalScreen.style.boxShadow = 'inset 0 0 100px rgba(255, 77, 109, 0.8)';

    setTimeout(() => {
        finalScreen.style.boxShadow = 'none';
    }, duration);
}

// NAVEGAÇÃO POR TECLADO
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        restart();
    }
});

// RESPONSIVIDADE
window.addEventListener('resize', function() {
    if (window.innerWidth <= 768) {
        const particles = document.querySelectorAll('.particle');
        if (particles.length > 10) {
            for (let i = 10; i < particles.length; i++) {
                particles[i].remove();
            }
        }
    }
});
