// Configuração geral
let currentSection = 0;
const sections = [
    'introSection',
    'youSection',
    'storySection',
    'letterSection',
    'memorySection',
    'feelingsSection',
    'impactSection',
    'finalSection'
];

// Inicializar ao carregar a página
document.addEventListener('DOMContentLoaded', function() {
    initializeParticles();
    startTypingAnimation();
    playBackgroundMusic();
    showSection(0);
});

// Mostrar seção específica
function showSection(index) {
    // Esconder todas as seções
    sections.forEach((sectionId, i) => {
        const section = document.getElementById(sectionId);
        if (i === index) {
            section.style.display = 'flex';
            section.style.opacity = '0';
            setTimeout(() => {
                section.style.transition = 'opacity 1.5s ease-in-out';
                section.style.opacity = '1';
            }, 10);
        } else {
            section.style.display = 'none';
        }
    });
    
    currentSection = index;
    window.scrollTo(0, 0);
}

// Navegar para próxima seção
function nextSection() {
    if (currentSection < sections.length - 1) {
        showSection(currentSection + 1);
    }
}

// PARTÍCULAS FLUTUANTES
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

// EFEITO DE DIGITAÇÃO
function startTypingAnimation() {
    const letterText = `Eu não sei exatamente quando você virou tão importante assim…

Mas um dia eu percebi que pensar em você já era parte da minha rotina.

E não era saudade comum… era vontade de você perto.

Você se tornou meu refúgio, minha paz, meu motivo de sorrir.

Cada mensagem sua ilumina meu dia.

Cada momento com você é um presente que eu guardo no coração.

Você não é apenas alguém na minha vida…

Você é a razão pela qual minha vida faz sentido.`;

    const typingElement = document.getElementById('typingText');
    let index = 0;
    let isTyping = false;

    // Observar quando a seção de carta fica visível
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !isTyping) {
                isTyping = true;
                typeText();
            }
        });
    });

    const letterSection = document.getElementById('letterSection');
    observer.observe(letterSection);

    function typeText() {
        if (index < letterText.length) {
            typingElement.textContent += letterText.charAt(index);
            index++;
            setTimeout(typeText, 30);
        }
    }
}

// EXPANDIR CAPÍTULOS
function expandChapter(element) {
    const textElement = element.querySelector('.chapter-text');
    
    // Fechar outros capítulos
    document.querySelectorAll('.chapter').forEach(chapter => {
        if (chapter !== element) {
            chapter.querySelector('.chapter-text').classList.add('hidden');
        }
    });
    
    // Alternar capítulo atual
    textElement.classList.toggle('hidden');
}

// MÚSICA DE FUNDO
function playBackgroundMusic() {
    const audio = document.getElementById('bgMusic');
    if (audio) {
        audio.volume = 0.3;
        audio.play().catch(err => {
            console.log('Autoplay bloqueado pelo navegador. Usuário pode clicar para tocar.');
        });
    }
}

// CHUVA DE CORAÇÕES
function triggerHeartRain() {
    const duration = 3000; // 3 segundos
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
    
    // Efeito de brilho intenso
    const finalSection = document.getElementById('finalSection');
    finalSection.style.boxShadow = 'inset 0 0 100px rgba(255, 77, 109, 0.8)';
    
    setTimeout(() => {
        finalSection.style.boxShadow = 'none';
    }, duration);
}

// Animação de palavras de sentimentos
document.addEventListener('DOMContentLoaded', function() {
    const feelingWords = document.querySelectorAll('.feeling-word');
    
    feelingWords.forEach((word, index) => {
        word.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.15) rotate(5deg)';
        });
        
        word.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
});

// Responsividade
window.addEventListener('resize', function() {
    // Reajustar partículas em redimensionamento
    if (window.innerWidth <= 768) {
        const particles = document.querySelectorAll('.particle');
        if (particles.length > 10) {
            for (let i = 10; i < particles.length; i++) {
                particles[i].remove();
            }
        }
    }
});

// Suporte a navegação por teclado
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowRight' || event.key === ' ') {
        nextSection();
    }
});

// Adicionar efeito de scroll suave
document.documentElement.style.scrollBehavior = 'smooth';
