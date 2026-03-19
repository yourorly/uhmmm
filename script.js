// Navigation logic
function nextPage(pageNumber) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    // Show the target page
    document.getElementById(`sec-${pageNumber}`).classList.add('active');
}

// Interactive Game: Heart avoids the mouse
const heart = document.getElementById('heart');

heart.addEventListener('mouseover', () => {
    // Define a padding so it doesn't touch the very edge
    const padding = 1; 
    
    // Get the usable width and height
    const maxWidth = window.innerWidth - padding;
    const maxHeight = window.innerHeight - padding;

    // Generate random coordinates within the safe zone
    // Math.max(padding, ...) ensures it doesn't go off the left/top side
    const newX = Math.max(padding, Math.floor(Math.random() * maxWidth));
    const newY = Math.max(padding, Math.floor(Math.random() * maxHeight));

    heart.style.left = `${newX}px`;
    heart.style.top = `${newY}px`;
});

// Envelope logic
function openLetter() {
    document.querySelector('.envelope-wrapper').classList.toggle('open');
    // Reveal the next button after she opens the letter
    setTimeout(() => {
        document.getElementById('after-letter').classList.remove('hidden');
    }, 1000);
}

// Function for the final "Yes" click
function acceptApology() {
    document.querySelector('.btn-group').classList.add('hidden');
    document.querySelector('#sec-7 h2').classList.add('hidden');
    
    const finalMsg = document.getElementById('final-message');
    finalMsg.classList.remove('hidden');
    
    gsap.from("#final-message", { scale: 0.5, opacity: 0, duration: 1 });

    // Trigger Heart Rain
    for (let i = 0; i < 30; i++) {
        createHeart();
    }
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-fall');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    heart.style.opacity = Math.random();
    document.body.appendChild(heart);

    // Remove heart after animation
    setTimeout(() => { heart.remove(); }, 5000);
}

// Function to show the sad GIF if No is clicked
function showSadGif() {
    document.getElementById('question-area').classList.add('hidden');
    document.getElementById('sad-overlay').classList.remove('hidden');
}

// Function to go back from the sad GIF to the question
function retryApology() {
    document.getElementById('sad-overlay').classList.add('hidden');
    document.getElementById('question-area').classList.remove('hidden');
    
    // Reset the "No" button position so it's not stuck off-screen
    const btn = document.getElementById('no-button');
    btn.style.left = '50%'; 
    btn.style.top = '50%';
    btn.style.transform = 'translate(-50%, -50%)';
}

// Ensure moveNoButton doesn't conflict with the retry position
function moveNoButton() {
    const btn = document.getElementById('no-button');
    btn.style.transform = 'none'; // Remove the centering transform
    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 150);
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
}