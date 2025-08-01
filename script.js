document.addEventListener('DOMContentLoaded', function() {
    // Typing effect for header
    const typingMessages = [
        "You are my everything! 💕",
        "Every day with you is a gift! 🎁",
        "You make my heart skip a beat! 💓",
        "I'm so lucky to have you! 🍀",
        "You're absolutely perfect! ✨"
    ];
    
    let messageIndex = 0;
    let charIndex = 0;
    const typingText = document.getElementById('typingText');
    
    function typeMessage() {
        if (charIndex < typingMessages[messageIndex].length) {
            typingText.textContent += typingMessages[messageIndex].charAt(charIndex);
            typingText.classList.add('typing-cursor');
            charIndex++;
            setTimeout(typeMessage, 100);
        } else {
            setTimeout(() => {
                typingText.classList.remove('typing-cursor');
                setTimeout(() => {
                    typingText.textContent = '';
                    charIndex = 0;
                    messageIndex = (messageIndex + 1) % typingMessages.length;
                    typeMessage();
                }, 1000);
            }, 2000);
        }
    }
    
    // Start typing effect after 2 seconds
    setTimeout(typeMessage, 2000);
    
    // Love counter animation
    const loveCounter = document.getElementById('loveCounter');
    let count = 0;
    const targetCount = 1000;
    
    function animateCounter() {
        if (count < targetCount) {
            count += Math.ceil(targetCount / 100);
            loveCounter.textContent = count.toLocaleString();
            setTimeout(animateCounter, 50);
        } else {
            loveCounter.textContent = '∞';
        }
    }
    
    setTimeout(animateCounter, 3000);
    
    // Love letter functionality
    const openLetterBtn = document.getElementById('openLetterBtn');
    const letterContent = document.getElementById('letterContent');
    
    openLetterBtn.addEventListener('click', function() {
        letterContent.classList.add('open');
        openLetterBtn.style.display = 'none';
        
        // Add sparkle effect
        createSparkleEffect();
    });
    
    function createSparkleEffect() {
        for (let i = 0; i < 20; i++) {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.position = 'fixed';
            sparkle.style.left = Math.random() * 100 + 'vw';
            sparkle.style.top = Math.random() * 100 + 'vh';
            sparkle.style.fontSize = '1.5rem';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1000';
            sparkle.style.animation = `sparkleEffect ${Math.random() * 2 + 1}s ease-out forwards`;
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 3000);
        }
    }
    
    // Add sparkle effect animation
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
        @keyframes sparkleEffect {
            0% { opacity: 0; transform: scale(0) rotate(0deg); }
            50% { opacity: 1; transform: scale(1.5) rotate(180deg); }
            100% { opacity: 0; transform: scale(0) rotate(360deg); }
        }
    `;
    document.head.appendChild(sparkleStyle);

    // Surprise button functionality
    const surpriseBtn = document.getElementById('surpriseBtn');
    const surpriseContent = document.getElementById('surpriseContent');
    const hiddenSurprise = document.getElementById('hiddenSurprise');
    
    surpriseBtn.addEventListener('click', function() {
        surpriseContent.classList.add('show');
        surpriseBtn.style.display = 'none';
        
        // Add confetti effect
        createConfetti();
        
        // Play a sweet animation
        animateReasonCards();
        
        // Show hidden surprise after 3 seconds
        setTimeout(() => {
            hiddenSurprise.classList.add('show');
        }, 3000);
    });
    
    // Dance button functionality
    const danceBtn = document.getElementById('danceBtn');
    
    danceBtn.addEventListener('click', function() {
        // Make everything dance
        const elements = document.querySelectorAll('.main-content > *');
        elements.forEach(element => {
            element.classList.add('dance');
        });
        
        // Show surprise modal
        setTimeout(() => {
            document.getElementById('surpriseModal').classList.add('show');
        }, 2000);
        
        // Stop dancing after 5 seconds
        setTimeout(() => {
            elements.forEach(element => {
                element.classList.remove('dance');
            });
        }, 5000);
    });
    
    // Close modal functionality
    const closeModalBtn = document.getElementById('closeModalBtn');
    const surpriseModal = document.getElementById('surpriseModal');
    
    closeModalBtn.addEventListener('click', function() {
        surpriseModal.classList.remove('show');
    });
    
    // Love Game
    const startGameBtn = document.getElementById('startGameBtn');
    const fallingHeart = document.getElementById('fallingHeart');
    const catcher = document.getElementById('catcher');
    const scoreElement = document.getElementById('score');
    let gameActive = false;
    let score = 0;
    let heartPosition = { x: 50, y: -30 };
    let catcherPosition = 50;
    
    startGameBtn.addEventListener('click', function() {
        if (!gameActive) {
            startGame();
        }
    });
    
    function startGame() {
        gameActive = true;
        score = 0;
        scoreElement.textContent = score;
        startGameBtn.textContent = 'Playing...';
        startGameBtn.disabled = true;
        
        // Reset positions
        heartPosition = { x: Math.random() * 80 + 10, y: -30 };
        catcherPosition = 50;
        
        gameLoop();
        
        // End game after 30 seconds
        setTimeout(() => {
            endGame();
        }, 30000);
    }
    
    function gameLoop() {
        if (!gameActive) return;
        
        // Move heart down
        heartPosition.y += 2;
        
        // Check if heart reached bottom
        if (heartPosition.y > 170) {
            // Check if caught
            if (Math.abs(heartPosition.x - catcherPosition) < 15) {
                score++;
                scoreElement.textContent = score;
                createMiniConfetti();
            }
            
            // Reset heart position
            heartPosition = { x: Math.random() * 80 + 10, y: -30 };
        }
        
        // Update positions
        fallingHeart.style.left = heartPosition.x + '%';
        fallingHeart.style.top = heartPosition.y + 'px';
        catcher.style.left = catcherPosition + '%';
        
        requestAnimationFrame(gameLoop);
    }
    
    function endGame() {
        gameActive = false;
        startGameBtn.textContent = 'Start Game';
        startGameBtn.disabled = false;
        
        if (score > 5) {
            alert(`Amazing! You caught ${score} hearts! You're as good at catching hearts as you are at stealing mine! 💕`);
        } else {
            alert(`You caught ${score} hearts! Don't worry, you've already caught the most important one - mine! 💖`);
        }
    }
    
    function createMiniConfetti() {
        for (let i = 0; i < 10; i++) {
            const confetti = document.createElement('div');
            confetti.innerHTML = '💖';
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '50vh';
            confetti.style.fontSize = '1rem';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '1000';
            confetti.style.animation = `miniConfetti ${Math.random() * 2 + 1}s ease-out forwards`;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 3000);
        }
    }
    
    // Add mini confetti animation
    const miniConfettiStyle = document.createElement('style');
    miniConfettiStyle.textContent = `
        @keyframes miniConfetti {
            0% { opacity: 1; transform: translateY(0) scale(1); }
            100% { opacity: 0; transform: translateY(-100px) scale(0.5); }
        }
    `;
    document.head.appendChild(miniConfettiStyle);
    
    // Mouse movement for game
    document.addEventListener('mousemove', function(e) {
        if (gameActive) {
            const gameArea = document.querySelector('.game-area');
            const rect = gameArea.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const gameWidth = rect.width;
            catcherPosition = (mouseX / gameWidth) * 100;
            catcherPosition = Math.max(5, Math.min(95, catcherPosition));
        }
    });
    
    // Love meter animation
    const loveMeter = document.getElementById('loveMeter');
    
    function animateLoveMeter() {
        loveMeter.style.width = '100%';
    }
    
    // Start love meter animation when it comes into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateLoveMeter();
            }
        });
    });
    
    observer.observe(loveMeter);

    // Create confetti effect
    function createConfetti() {
        const colors = ['#ff6b6b', '#ee5a24', '#d63384', '#667eea', '#764ba2'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            createConfettiPiece(colors[Math.floor(Math.random() * colors.length)]);
        }
    }
    
    function createConfettiPiece(color) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = color;
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;
        
        document.body.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 5000);
    }
    
    // Add confetti animation to CSS dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes confettiFall {
            to {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Animate reason cards
    function animateReasonCards() {
        const cards = document.querySelectorAll('.reason-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.animation = 'pulse 0.6s ease';
            }, index * 200);
        });
    }
    
    // Add pulse animation
    const pulseStyle = document.createElement('style');
    pulseStyle.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(pulseStyle);
    
    // Add interactive hover effects to hearts
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach(heart => {
        heart.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.5) rotate(15deg)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        heart.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Add click effect to sparkles
    const sparkles = document.querySelectorAll('.sparkle');
    sparkles.forEach(sparkle => {
        sparkle.addEventListener('click', function() {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'sparkle 1s ease-in-out';
            }, 10);
        });
    });
    
    // Add typing effect to the main message
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }
    
    // Smooth scroll reveal animation
    function revealOnScroll() {
        const reveals = document.querySelectorAll('.message-section, .photo-section, .footer-section');
        
        reveals.forEach(reveal => {
            const windowHeight = window.innerHeight;
            const elementTop = reveal.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                reveal.style.opacity = '1';
                reveal.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Initialize reveal elements
    const revealElements = document.querySelectorAll('.message-section, .photo-section, .footer-section');
    revealElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
    });
    
    // Add scroll event listener
    window.addEventListener('scroll', revealOnScroll);
    
    // Initial reveal check
    revealOnScroll();
    
    // Add romantic background music toggle (optional)
    let musicPlaying = false;
    
    // Create a subtle click sound effect
    function playClickSound() {
        // Create audio context for a gentle click sound
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    }
    
    // Add click sound to interactive elements
    document.querySelectorAll('button, .reason-card, .photo-frame').forEach(element => {
        element.addEventListener('click', playClickSound);
    });
    
    // Add a special message that appears after some time
    setTimeout(() => {
        const specialMessage = document.createElement('div');
        specialMessage.innerHTML = `
            <div style="
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(45deg, #ff6b6b, #ee5a24);
                color: white;
                padding: 15px 20px;
                border-radius: 10px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 1000;
                animation: slideIn 0.5s ease;
                cursor: pointer;
            ">
                💕 You're amazing! 💕
            </div>
        `;
        
        const slideInStyle = document.createElement('style');
        slideInStyle.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(slideInStyle);
        
        document.body.appendChild(specialMessage);
        
        // Remove the message after 5 seconds
        setTimeout(() => {
            specialMessage.style.animation = 'slideOut 0.5s ease forwards';
            const slideOutStyle = document.createElement('style');
            slideOutStyle.textContent = `
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(slideOutStyle);
            
            setTimeout(() => {
                if (specialMessage.parentNode) {
                    specialMessage.parentNode.removeChild(specialMessage);
                }
            }, 500);
        }, 5000);
        
    }, 10000); // Appears after 10 seconds
    
    // Random surprise messages
    const surpriseMessages = [
        "You're absolutely gorgeous! 😍",
        "I'm thinking about you! 💭",
        "You make me smile! 😊",
        "You're my favorite person! 👑",
        "I love your laugh! 😄"
    ];
    
    function showRandomMessage() {
        const message = surpriseMessages[Math.floor(Math.random() * surpriseMessages.length)];
        const messageDiv = document.createElement('div');
        messageDiv.innerHTML = `
            <div style="
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: linear-gradient(45deg, #ff6b6b, #ee5a24);
                color: white;
                padding: 20px 30px;
                border-radius: 15px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                z-index: 1500;
                animation: messagePopup 3s ease forwards;
                font-size: 1.2rem;
                font-weight: bold;
                text-align: center;
            ">
                ${message}
            </div>
        `;
        
        const messagePopupStyle = document.createElement('style');
        messagePopupStyle.textContent = `
            @keyframes messagePopup {
                0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
                20% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
                80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
            }
        `;
        document.head.appendChild(messagePopupStyle);
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 3000);
    }
    
    // Show random messages every 15 seconds
    setInterval(showRandomMessage, 15000);
    
    // First random message after 20 seconds
    setTimeout(showRandomMessage, 20000);
});