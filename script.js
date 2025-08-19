// Select the ads wrapper
const adsWrapper = document.getElementById("adsWrapper");

// Get all ads
const ads = document.querySelectorAll(".ad");
let currentIndex = 0; // Start with the first ad

// Function to update ad classes and move the ads dynamically
function updateAds() {
  ads.forEach((ad, index) => {
    ad.classList.remove("active", "adjacent", "hidden"); // Clear all classes

    if (index === currentIndex) {
      ad.classList.add("active"); // Center active ad
    } else if (index === currentIndex - 1 || index === currentIndex + 1) {
      ad.classList.add("adjacent"); // Blurry adjacent ads
    } else {
      ad.classList.add("hidden"); // Hide all other ads
    }
  });

  // Circular navigation for adjacent ads
  if (currentIndex === 0) {
    ads[ads.length - 1].classList.add("adjacent"); // Left neighbor for the first ad
  } else if (currentIndex === ads.length - 1) {
    ads[0].classList.add("adjacent"); // Right neighbor for the last ad
  }

  // Calculate and update the position of the ads wrapper
  const offset = (currentIndex - 1) * -300; // Adjust the width of a single ad if different
  adsWrapper.style.transform = `translateX(${offset}px)`;
  adsWrapper.style.transition = "transform 0.15s ease-in-out"; // Smooth animation
}

// Function to move to the next ad
function nextAd() {
  currentIndex = (currentIndex + 1) % ads.length; // Increment and loop back
  updateAds();
}

// Initialize the ads
updateAds();

// Automatically move to the next ad every 5 seconds
setInterval(nextAd, 3000);
