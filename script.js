const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const question = document.getElementById('question');
const image = document.getElementById('display-image');

let noCount = 0;

// Array of messages to show as she tries to click "No"
const messages = [
    "Are you sure?",
    "Really sure??",
    "Think again! 🥺",
    "Last chance...",
    "You're breaking my heart 💔",
    "I'm gonna cry...",
    "OK now you're just playing",
    "Just click Yes already! 😂"
];

function moveButton() {
    // 1. Teleport the "No" button
    // We use window dimensions to ensure it stays in the visible area
    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;
    
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';

    // 2. Update text and grow the "Yes" button
    if (noCount < messages.length) {
        question.innerHTML = messages[noCount];
    }
    
    noCount++;
    const newScale = 1 + (noCount * 0.25); // Increases size by 25% each miss
    yesBtn.style.transform = `scale(${newScale})`;
}

// Event Listeners for both Mouse (PC) and Touch (Mobile)
noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Stop the click from registering
    moveButton();
});

// The Success Event
yesBtn.addEventListener('click', () => {
    question.innerHTML = "YAY!!! See you on the 14th! ❤️✨";
    // Celebrate with a new GIF
    image.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHJreXFieXJ6ZzR0bmZ6amZ6amZ6amZ6amZ6amZ6amZ6amZ6amZ6JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/l41lH4ADRtAYnGsLe/giphy.gif";
    
    // Hide the No button and reset the Yes button scale
    noBtn.style.display = 'none';
    yesBtn.style.transform = "scale(1)";
    yesBtn.style.display = "none"; // Hide yes button after click
});