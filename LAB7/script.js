// 4. AUTOMATIC SLIDESHOW LOGIC (Section 7.4)
let slideIndex = 0;

function showSlides() {
    let slides = document.getElementsByClassName("slide");
    
    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    
    // Increment slide index and reset if needed
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    
    // Display current slide
    if (slides.length > 0) {
        slides[slideIndex - 1].style.display = "block";
    }
    
    // Change image every 3 seconds
    setTimeout(showSlides, 3000);
}

// Run interactive components once DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
    
    // Start slideshow
    showSlides();

    // 6. PROGRESS BAR LOGIC (Section 7.6)
    const progressBar = document.getElementById("progress-bar");
    const increaseButton = document.getElementById("increase-progress");
    const resetButton = document.getElementById("reset-progress");
    let progress = 0;

    increaseButton.addEventListener("click", function () {
        if (progress < 100) {
            progress += 10;
            progressBar.style.width = progress + "%";
            progressBar.textContent = progress + "%";
        } else {
            alert("Progress is complete!");
        }
    });

    resetButton.addEventListener("click", function () {
        progress = 0;
        progressBar.style.width = "0%";
        progressBar.textContent = "0%";
    });

    // 7. COLLAPSIBLE SECTION LOGIC (Section 7.7)
    const collapsibles = document.querySelectorAll(".collapsible");
    
    collapsibles.forEach(function (button) {
        button.addEventListener("click", function () {
            const content = this.nextElementSibling;
            if (content.style.display === "block") {
                content.style.display = "none";
            } else {
                content.style.display = "block";
            }
        });
    });

});
