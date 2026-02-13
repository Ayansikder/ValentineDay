// Hardcoded date: November 18, 2025
const meetingDate = new Date('2025-11-23T00:00:00').getTime();

// Falling Hearts Animation
function createFallingHeart() {
    const container = document.getElementById('fallingHeartsContainer');
    const heart = document.createElement('div');
    heart.className = 'falling-heart';
    heart.innerHTML = '❤️';
    
    // Random horizontal position
    const randomLeft = Math.random() * 100;
    heart.style.left = randomLeft + '%';
    
    // Random animation duration (3-7 seconds)
    const duration = 3 + Math.random() * 4;
    heart.style.animationDuration = duration + 's';
    
    // Random delay
    const delay = Math.random() * 0.5;
    heart.style.animationDelay = delay + 's';
    
    container.appendChild(heart);
    
    // Remove element after animation completes
    setTimeout(() => {
        heart.remove();
    }, (duration + delay) * 1000);
}

// Start creating falling hearts continuously
window.addEventListener('DOMContentLoaded', () => {
    // Create hearts every 500ms
    setInterval(createFallingHeart, 500);
});

// Update counter every second without needing refresh
function updateCounter() {
    const now = new Date().getTime();
    const difference = now - meetingDate;

    // Calculate time units
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // Update the display
    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
}

// Set the date input to the hardcoded date and disable it
function setHardcodedDate() {
    const startDateInput = document.getElementById('startDate');
    startDateInput.value = '2025-11-23';
    startDateInput.disabled = true;
}

// Initialize counter and set interval to update every second
window.addEventListener('DOMContentLoaded', () => {
    setHardcodedDate();
    updateCounter(); // Initial call
    setInterval(updateCounter, 1000); // Update every second
    
    // Initialize slider - show first slide
    showSlide(slideIndex);
});

// Gallery Slider Functions
let slideIndex = 1;

function changeSlide(n) {
    showSlide(slideIndex += n);
}

function currentSlide(n) {
    showSlide(slideIndex = n);
}

function showSlide(n) {
    const slides = document.getElementsByClassName('slide');
    const dots = document.getElementsByClassName('dot');

    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }

    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
    }
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove('active');
    }

    slides[slideIndex - 1].classList.add('active');
    dots[slideIndex - 1].classList.add('active');
}

// Quiz Functions
let currentQuestion = 1;
let score = 0;

function checkAnswer(element, isCorrect) {
    if (isCorrect) {
        element.classList.add('correct');
        score++;
    } else {
        element.classList.add('incorrect');
    }

    // Disable all options
    const options = element.parentElement.querySelectorAll('.option');
    options.forEach(opt => opt.disabled = true);

    // Show next button or result
    setTimeout(() => {
        if (currentQuestion < 3) {
            document.getElementById(`quiz-${currentQuestion}`).classList.add('hidden');
            currentQuestion++;
            document.getElementById(`quiz-${currentQuestion}`).classList.remove('hidden');
        } else {
            showQuizResult();
        }
    }, 1000);
}

function showQuizResult() {
    document.getElementById(`quiz-${currentQuestion}`).classList.add('hidden');
    document.getElementById('quiz-result').classList.remove('hidden');

    const messages = [
        "Oh no! Better luck next time! 😅",
        "Good try! You know me pretty well! 😊",
        "Perfect! You know me so well! 😍"
    ];

    document.getElementById('resultMessage').textContent = messages[score] || messages[2];
}

function resetQuiz() {
    currentQuestion = 1;
    score = 0;
    document.getElementById('quiz-1').classList.remove('hidden');
    document.getElementById('quiz-result').classList.add('hidden');

    // Reset all options
    const options = document.querySelectorAll('.option');
    options.forEach(opt => {
        opt.disabled = false;
        opt.classList.remove('correct', 'incorrect');
    });
}

// Random Message Generator
const messages = [
    "You are my greatest love story! 💕",
    "Every day with you is a blessing! 🙏",
    "You make my heart skip a beat! 💓",
    "I fall in love with you more each day! 😍",
    "You are my everything! 💖",
    "Forever isn't long enough with you! 💑",
    "My heart chose you before my mind did! 💗"
];

function generateRandomMessage() {
    const randomIndex = Math.floor(Math.random() * messages.length);
    alert(messages[randomIndex]);
}

// Love Facts
const loveFacts = [
    "Love strengthens your immune system and reduces stress. Science confirms that love is the best medicine!",
    "When you're in love, your brain releases chemicals that make you feel happy, such as dopamine and serotonin.",
    "People in love have higher levels of nerve growth factor, which can enhance memory.",
    "Couples who laugh together stay together longer according to relationship experts.",
    "Love can reduce physical pain. Studies show that being in love with someone can actually decrease pain perception.",
    "When you hold hands with someone you love, your heart rates synchronize over time.",
    "Love at first sight is real! It takes only 0.2 seconds for your brain to fall for someone.",
    "Couples who kiss daily have better oral hygiene than those who don't!"
];

let currentFact = 0;

function generateLoveFact() {
    currentFact = (currentFact + 1) % loveFacts.length;
    document.getElementById('factText').textContent = loveFacts[currentFact];
}

// Date Ideas Spinner
function spinDateIdea() {
    const spinner = document.getElementById('dateSpinner');
    const ideas = spinner.querySelectorAll('.idea');

    // Reset previous active
    ideas.forEach(idea => idea.classList.remove('active'));

    // Add spinning animation
    spinner.classList.add('spinning');

    // Stop spinning and show result
    setTimeout(() => {
        spinner.classList.remove('spinning');
        const randomIndex = Math.floor(Math.random() * ideas.length);
        ideas[randomIndex].classList.add('active');
        alert(`Let's go: ${ideas[randomIndex].textContent}! 🎡`);
    }, 1000);
}

// Love Calculator
function calculateLove() {
    const name1 = document.getElementById('name1').value;
    const name2 = document.getElementById('name2').value;

    if (!name1 || !name2) {
        alert('Please enter both names!');
        return;
    }

    const combined = (name1 + name2).toLowerCase();
    const lovePercentage = Math.floor((combined.length * 33 + combined.charCodeAt(0) * 7) % 100);

    document.getElementById('lovePercentage').textContent = lovePercentage + '%';

    const messages = {
        100: "Perfect match! You're soulmates! 💕",
        99: "Absolutely perfect! 💕",
        90: "Amazing compatibility! 💖",
        80: "Great match! 💕",
        70: "Good potential! 💓",
        50: "Interesting match! 💗",
        0: "It's complicated! 😄"
    };

    let message = messages[0];
    if (lovePercentage >= 90) message = messages[99];
    else if (lovePercentage >= 80) message = messages[90];
    else if (lovePercentage >= 70) message = messages[80];
    else if (lovePercentage >= 50) message = messages[70];

    document.getElementById('loveMessage').textContent = message;
    document.getElementById('loveBar').style.width = lovePercentage + '%';
    document.getElementById('calcResult').classList.remove('hidden');
}

// Music Player
let isPlaying = false;
let currentSongIndex = 0;

const playlist = [
    { title: "His Voice", artist: "Me...", file: "music/HisVoice.mp3" },
    { title: "Our Love Song", artist: "My Wife...", file: "music/HerVoice.mpeg" }
];

// ensure default index is 0 and audio element is pointed to first song when initializing
window.addEventListener('DOMContentLoaded', () => {
    setHardcodedDate();
    updateCounter(); // Initial call
    setInterval(updateCounter, 1000); // Update every second
    
    // Initialize slider - show first slide
    showSlide(slideIndex);

    // set audio src/title for default song
    playSong(currentSongIndex);
});

function togglePlay(btn) {
    // `btn` is the button element passed from the onclick handler
    const audio = document.getElementById('audioPlayer');
    isPlaying = !isPlaying;

    if (isPlaying) {
        btn.innerHTML = '<i class="fas fa-pause"></i>';
        audio.play().catch(() => {});
        updateProgress();
    } else {
        btn.innerHTML = '<i class="fas fa-play"></i>';
        audio.pause();
    }
}

function playSong(index) {
    currentSongIndex = index;
    const audio = document.getElementById('audioPlayer');
    const song = playlist[index];
    
    // update the source and make sure the player loads it
    audio.src = song.file;
    audio.load();

    document.getElementById('songTitle').textContent = song.title;
    document.getElementById('artistName').textContent = song.artist;
    
    isPlaying = true;
    audio.play().catch(() => {
        // ignore play errors (e.g. user hasn't interacted with page yet)
    });
    
    const btn = document.getElementById('playPauseBtn');
    if (btn) btn.innerHTML = '<i class="fas fa-pause"></i>';
    
    updateProgress();
}

function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % playlist.length;
    playSong(currentSongIndex);
}

function previousSong() {
    currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
    playSong(currentSongIndex);
}

function updateProgress() {
    if (isPlaying) {
        const audio = document.getElementById('audioPlayer');
        const progress = document.getElementById('progress');
        
        if (audio.duration) {
            const percent = (audio.currentTime / audio.duration) * 100;
            progress.style.width = percent + '%';
        }
        
        requestAnimationFrame(updateProgress);
    }
}

// Scroll to Section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Confetti effect (optional enhancement)
function createConfetti() {
    const container = document.getElementById('confettiContainer');
    if (!container) return;

    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = ['#ff1744', '#ff6b9d', '#ff69b4', '#ffb6c1', '#ffc0cb'][Math.floor(Math.random() * 5)];
        confetti.style.borderRadius = '50%';
        confetti.style.animation = `fall ${2 + Math.random() * 2}s ease-in forwards`;
        container.appendChild(confetti);

        setTimeout(() => confetti.remove(), 4000);
    }
}

// Call confetti on page load
window.addEventListener('load', createConfetti);
