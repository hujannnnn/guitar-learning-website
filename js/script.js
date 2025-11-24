// Feature 1: Progress Tracker
const checkboxes = document.querySelectorAll('.checkbox');
const progressText = document.getElementById('progress-text');
const progressFill = document.getElementById('progress-fill');

function updateProgress() {
    let checkedCount = 0;
    
    checkboxes.forEach(function(checkbox) {
        if (checkbox.checked) {
            checkedCount = checkedCount + 1;
        }
    });
    
    let percentage = (checkedCount / 5) * 100;
    
    if (progressText) {
        progressText.textContent = checkedCount + ' of 5 completed';
    }
    
    if (progressFill) {
        progressFill.style.width = percentage + '%';
    }
}

checkboxes.forEach(function(checkbox) {
    checkbox.addEventListener('change', updateProgress);
});

// Feature 2: Guitar Parts Slider
const slides = [
    {
        title: 'Headstock',
        text: 'The top of the guitar where the tuning pegs are located. You turn these pegs to tune each string to the correct pitch.'
    },
    {
        title: 'Neck',
        text: 'The long, thin part of the guitar. Your fretting hand moves along the neck to create different notes and chords.'
    },
    {
        title: 'Frets',
        text: 'Metal strips embedded in the neck. Pressing strings between frets changes their pitch. Guitars typically have 19-24 frets.'
    },
    {
        title: 'Body',
        text: 'The large hollow (acoustic) or solid (electric) part of the guitar. It amplifies the sound of the vibrating strings.'
    },
    {
        title: 'Bridge',
        text: 'Located on the body, the bridge holds the strings in place and transfers their vibration to the body.'
    },
    {
        title: 'Sound Hole',
        text: 'The circular opening in acoustic guitars that projects sound. Electric guitars have pickups instead.'
    }
];

let currentSlide = 0;

const slideTitle = document.getElementById('slide-title');
const slideText = document.getElementById('slide-text');
const slideNumber = document.getElementById('slide-number');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

function showSlide() {
    if (slideTitle && slideText && slideNumber) {
        slideTitle.textContent = slides[currentSlide].title;
        slideText.textContent = slides[currentSlide].text;
        slideNumber.textContent = (currentSlide + 1) + ' / ' + slides.length;
    }
}

if (prevBtn) {
    prevBtn.addEventListener('click', function() {
        currentSlide = currentSlide - 1;
        if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }
        showSlide();
    });
}

if (nextBtn) {
    nextBtn.addEventListener('click', function() {
        currentSlide = currentSlide + 1;
        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }
        showSlide();
    });
}

showSlide();

// Feature 3: Interactive Guitar
const guitarStrings = document.querySelectorAll('.guitar-string');
const playingMessage = document.getElementById('playing-message');

function playString(stringElement) {
    const note = stringElement.getAttribute('data-note');
    const audio = document.getElementById('audio-' + note);
    
    if (audio) {
        audio.currentTime = 0;
        audio.play();
    }
    
    stringElement.classList.add('playing');
    
    if (playingMessage) {
        const stringLabel = stringElement.querySelector('.string-label').textContent;
        playingMessage.textContent = 'Playing: ' + stringLabel;
    }
    
    setTimeout(function() {
        stringElement.classList.remove('playing');
    }, 300);
}

guitarStrings.forEach(function(string) {
    string.addEventListener('click', function() {
        playString(this);
    });
});

// Keyboard controls for guitar
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    guitarStrings.forEach(function(string) {
        const stringKey = string.getAttribute('data-key');
        if (key === stringKey) {
            playString(string);
        }
    });
});

// Feature 4: Chord Details Toggle
function toggleDetails(button) {
    const details = button.nextElementSibling;
    
    if (details.style.display === 'none') {
        details.style.display = 'block';
        button.textContent = 'Hide Details';
    } else {
        details.style.display = 'none';
        button.textContent = 'Show Details';
    }
}

// Smooth scrolling
const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

console.log('Guitar Basics website loaded successfully!');