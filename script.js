// Step 1: Switch screens from Intro to Envelope
function startSurprise() {
    document.getElementById('introBox').classList.add('hidden');
    document.getElementById('envelopeWrapper').classList.remove('hidden');
    
    // Smooth particle background effect start
    setInterval(createParticle, 400);
}

// Step 2: Open Envelope & Handle Animations
function revealCard() {
    const envelope = document.querySelector('.envelope');
    const hintText = document.getElementById('hintText');
    
    if (!envelope.classList.contains('open')) {
        envelope.classList.add('open');
        hintText.innerText = "You are the best teacher ever! 🌸";
        
        // Multi-particle bursts on open
        for(let i = 0; i < 15; i++) {
            setTimeout(createParticle, i * 80);
        }
    }
}

// Particle Engine (Hearts & Flowers)
function createParticle() {
    const container = document.getElementById('animationContainer');
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Mixture of beautiful elements
    const icons = ['❤️', '🌸', '✨', '💖', '🌹', '🌷'];
    particle.innerText = icons[Math.floor(Math.random() * icons.length)];
    
    const randomLeft = Math.random() * 100;
    const randomSize = Math.random() * 18 + 14; // Sizes between 14px and 32px
    const randomDuration = Math.random() * 3 + 4; // Floating timing
    
    particle.style.left = `${randomLeft}vw`;
    particle.style.fontSize = `${randomSize}px`;
    particle.style.animationDuration = `${randomDuration}s`;
    
    container.appendChild(particle);
    
    // Garbage collection (Clean memory)
    setTimeout(() => {
        particle.remove();
    }, randomDuration * 1000);
}