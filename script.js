// Image Carousel Logic
const images = [
    "images/image1.png",
    "images/black.jpg",
    "images/Astronaut.jpg"
];

let currentIndex = 0;
const carouselImage = document.getElementById('carouselImage');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex === 0) ? images.length - 1 : currentIndex - 1;
    carouselImage.src = images[currentIndex];
});

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex === images.length - 1) ? 0 : currentIndex + 1;
    carouselImage.src = images[currentIndex];
});

// Random Joke Generator Logic
const jokeBtn = document.getElementById('jokeBtn');
const jokeText = document.getElementById('jokeText');

jokeBtn.addEventListener('click', async () => {
    jokeText.textContent = "Loading joke...";
    try {
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        const data = await response.json();
        jokeText.textContent = `${data.setup} - ${data.punchline}`;
    } catch (error) {
        jokeText.textContent = "Failed to fetch joke!";
    }
});
