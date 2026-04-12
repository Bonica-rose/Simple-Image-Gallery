// List of image URLs
const images = [
    "../images/butterfly.jpg",
    "../images/eagle.jpg",
    "../images/horses.jpg",
    "../images/landscape.jpg",
    "../images/leopard.jpg",
    "../images/mountain.jpg",
    "../images/nature.jpeg",
    "../images/rays.jpg",
    "../images/sunset.jpeg"
];

let currentIndex = 0;
const imgElement = document.getElementById("gallery-img");
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Function to update the image on screen
function updateImage() {
    // Step 1: Add the fade-out class to start the fade-out transition
    imgElement.classList.add('fade-out');

    // Step 2: Wait for the image to become invisible (matching your CSS timing)
    setTimeout(() => { 
        // Step 3: Once the new image starts loading, remove the class to fade back in
        // If you remove the .fade-out class too early, the browser might show a "blank" box or a loading icon while the new image downloads. img.onload ensures the new image is ready before it starts fading back into view.
        imgElement.onload = () => {
            imgElement.classList.remove('fade-out');
        };

        // Change the source while the image is hidden
        imgElement.src = images[currentIndex];
        imgElement.alt = "Gallery Image " + (currentIndex + 1);
    }, 500); 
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

document.addEventListener('keydown', (e) => {
    if (e.key === "ArrowLeft") prevBtn.click();
    if (e.key === "ArrowRight") nextBtn.click();
});