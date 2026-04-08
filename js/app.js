// List of image URLs
const images = [
    "../images/12.jpg",
    "../images/20.jpg",
    "../images/30.jpg",
    "../images/50.jpg",
    "../images/70.jpg",
    "../images/80.jpg",
    "../images/90.jpg",
    "../images/110.jpg"
];

let currentIndex = 0;
const imgElement = document.getElementById("gallery-img");
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Function to update the image on screen
function updateImage() {
    // Step 1: Add the fade-out class (starts the 0.5s transition)
    imgElement.classList.add('fade-out');

    // Step 2: Wait for the image to become invisible (matching your CSS timing)
    setTimeout(() => {
        // Change the source while the image is hidden
        imgElement.src = images[currentIndex];

        // Step 3: Once the new image starts loading, remove the class to fade back in
        // If you remove the .fade-out class too early, the browser might show a "blank" box or a loading icon while the new image downloads. img.onload ensures the new image is ready before it starts fading back into view.
        imgElement.onload = () => {
            imgElement.classList.remove('fade-out');
        };
    }, 300); // 300ms is a sweet spot for a 0.5s transition
}



/* ====== First Approach ====== */
// Next Button Logic
// nextBtn.addEventListener('click', () => {
//     currentIndex++;
//     if (currentIndex >= images.length) {
//         currentIndex = 0; // Loop to first image
//     }
//     updateImage();
// });

// Previous Button Logic
// prevBtn.addEventListener('click', () => {
//     currentIndex--;
//     if (currentIndex < 0) {
//         currentIndex = images.length - 1; // Loop to last image
//     }
//     updateImage();
// });



/* ====== 2nd Approach ====== */
// Move to the next image, looping back to the start
nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    updateImage();
});

// Move to the previous image, looping to the end
prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateImage();
});