// ==========================================
// 웹 명함 & 이력서 — 인터랙션 컨트롤러
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

    // ===== 1. 카드 전환(플립) 제어 =====
    const toggleBtn = document.getElementById('view-toggle-btn');
    const cardInner = document.getElementById('card-inner');
    const cardWrapper = document.getElementById('card-wrapper');
    const btnText = toggleBtn.querySelector('.btn-text');
    const btnIcon = toggleBtn.querySelector('.btn-icon i');

    toggleBtn.addEventListener('click', () => {
        cardInner.classList.toggle('is-flipped');
        cardWrapper.classList.toggle('flipped');

        const isFlipped = cardInner.classList.contains('is-flipped');

        if (isFlipped) {
            btnText.textContent = '명함 보기';
            btnIcon.className = 'fa-solid fa-address-card';
            // 이력서가 보일 때 스킬 바와 fade-in 트리거
            setTimeout(() => {
                animateSkillBars();
                observeFadeInSections();
            }, 500);
        } else {
            btnText.textContent = '이력서 보기';
            btnIcon.className = 'fa-solid fa-file-invoice';
            resetSkillBars();
        }
    });

    // ===== 2. 타이핑 효과 =====
    const typingElement = document.getElementById('typing-text');
    const phrases = [
        '사무자동화 전문가',
        'AI 에이전트 컨트롤러',
        '자재 관리 스페셜리스트',
        'Prompt Engineer'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40;
        } else {
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 80;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 2000; // 완성 후 잠시 대기
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 400; // 다음 문구 시작 전 짧은 대기
        }

        setTimeout(typeEffect, typingSpeed);
    }

    typeEffect();

    // ===== 3. 스킬 바 애니메이션 =====
    function animateSkillBars() {
        const fills = document.querySelectorAll('.skill-fill');
        fills.forEach((fill, i) => {
            const targetWidth = fill.getAttribute('data-width');
            setTimeout(() => {
                fill.style.width = targetWidth + '%';
            }, i * 100);
        });
    }

    function resetSkillBars() {
        const fills = document.querySelectorAll('.skill-fill');
        fills.forEach(fill => {
            fill.style.width = '0%';
        });
    }

    // ===== 4. 스크롤 Fade-In (IntersectionObserver) =====
    function observeFadeInSections() {
        const sections = document.querySelectorAll('.fade-in-section');
        const resumeBody = document.querySelector('.resume-body');

        if (!resumeBody) return;

        // IntersectionObserver를 resume-body 스크롤 컨테이너에 바인딩
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            root: resumeBody,
            threshold: 0.15
        });

        sections.forEach(section => {
            section.classList.remove('visible');
            observer.observe(section);
        });
    }

    // ===== 5. 마우스 추적 배경 글로우 =====
    const bgGlow = document.getElementById('bg-glow');
    if (bgGlow) {
        document.addEventListener('mousemove', (e) => {
            bgGlow.style.left = e.clientX + 'px';
            bgGlow.style.top = e.clientY + 'px';
        });
    }

    // ===== 6. 파티클 배경 (Canvas) =====
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const PARTICLE_COUNT = 50;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Particle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 1.5 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.3;
                this.speedY = (Math.random() - 0.5) * 0.3;
                this.opacity = Math.random() * 0.4 + 0.1;
                this.fadeSpeed = Math.random() * 0.005 + 0.002;
                this.fadingIn = true;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.fadingIn) {
                    this.opacity += this.fadeSpeed;
                    if (this.opacity >= 0.5) this.fadingIn = false;
                } else {
                    this.opacity -= this.fadeSpeed;
                    if (this.opacity <= 0) this.reset();
                }

                // 화면 밖으로 나가면 재생성
                if (this.x < -10 || this.x > canvas.width + 10 ||
                    this.y < -10 || this.y > canvas.height + 10) {
                    this.reset();
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(148, 163, 184, ${this.opacity})`;
                ctx.fill();
            }
        }

        // 파티클 초기화
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            particles.push(new Particle());
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animateParticles);
        }

        animateParticles();
    }

    // ===== 7. 이력서 스크롤 시 버튼 투명도 조절 =====
    const resumeBody = document.querySelector('.resume-body');
    if (resumeBody) {
        resumeBody.addEventListener('scroll', () => {
            if (resumeBody.scrollTop > 60) {
                toggleBtn.style.opacity = '0.4';
            } else {
                toggleBtn.style.opacity = '1';
            }
        });

        toggleBtn.addEventListener('mouseenter', () => toggleBtn.style.opacity = '1');
        toggleBtn.addEventListener('mouseleave', () => {
            if (cardInner.classList.contains('is-flipped') && resumeBody.scrollTop > 60) {
                toggleBtn.style.opacity = '0.4';
            }
        });
    }
});
