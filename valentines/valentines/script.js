// Create floating hearts in background
function createFloatingHearts() {
    const heartsBg = document.getElementById('heartsBg');
    const hearts = ['💕', '❤️', '💖', '💗', '💓', '💘', '💝', '♥️'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heartsBg.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, 7000);
    }, 300);
}

// Heart explosion effect
function createHeartExplosion() {
    const explosion = document.getElementById('heartExplosion');
    const hearts = ['💕', '❤️', '💖', '💗', '💓', '💘', '💝', '♥️', '🌹', '✨'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'explosion-heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = Math.random() * 100 + 'vh';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            explosion.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 2000);
        }, i * 50);
    }
}

// No button behavior - runs away!
function setupNoButton() {
    const noBtn = document.getElementById('noBtn');
    let runAwayCount = 0;
    
    noBtn.addEventListener('mouseover', () => {
        runAwayCount++;
        
        if (runAwayCount < 5) {
            // Move button to random position
            const maxX = window.innerWidth - noBtn.offsetWidth - 50;
            const maxY = window.innerHeight - noBtn.offsetHeight - 50;
            const randomX = Math.random() * maxX;
            const randomY = Math.random() * maxY;
            
            noBtn.style.position = 'fixed';
            noBtn.style.left = randomX + 'px';
            noBtn.style.top = randomY + 'px';
            noBtn.style.zIndex = '1000';
        } else {
            // After 5 attempts, make it smaller
            noBtn.style.transform = 'scale(' + (1 - runAwayCount * 0.1) + ')';
            if (runAwayCount > 8) {
                noBtn.style.display = 'none';
            }
        }
    });
    
    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        noBtn.textContent = 'Are you sure? 🥺';
        setTimeout(() => {
            noBtn.textContent = 'Please say yes! 💕';
        }, 1000);
    });
}

// Yes button click handler
function setupYesButton() {
    const yesBtn = document.getElementById('yesBtn');
    const mainPage = document.getElementById('mainPage');
    const celebrationPage = document.getElementById('celebrationPage');
    
    yesBtn.addEventListener('click', () => {
        // Create heart explosion
        createHeartExplosion();
        
        // Transition to celebration page
        setTimeout(() => {
            mainPage.style.display = 'none';
            celebrationPage.classList.remove('hidden');
            
            // More hearts!
            createHeartExplosion();
        }, 500);
    });
}

// Date button click - show memory popup
function setupDateButton() {
    const dateBtn = document.getElementById('dateBtn');
    const memoryPopup = document.getElementById('memoryPopup');
    const closeMemory = document.getElementById('closeMemory');
    
    dateBtn.addEventListener('click', () => {
        memoryPopup.classList.remove('hidden');
        createHeartExplosion();
    });
    
    closeMemory.addEventListener('click', () => {
        memoryPopup.classList.add('hidden');
    });
    
    // Close popup when clicking outside
    memoryPopup.addEventListener('click', (e) => {
        if (e.target === memoryPopup) {
            memoryPopup.classList.add('hidden');
        }
    });
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    setupNoButton();
    setupYesButton();
    setupDateButton();
});
