// ==========================================
// 1. AUTOMATIC SLIDESHOW (Fixed)
// ==========================================
let slideIndex = 0;

function showSlides() {
    // Fixed class selector from "slides" to "slide"
    const slides = document.getElementsByClassName("slide");

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Fixed zero-based index (slideIndex - 1)
    if (slides.length > 0) {
        slides[slideIndex - 1].style.display = "block";
    }

    // Fixed callback reference (showSlides without parentheses)
    setTimeout(showSlides, 3000);
}

// Start slideshow
showSlides();

// ==========================================
// 2. VOLUNTEER PROGRESS BAR (Fixed & Extended)
// ==========================================
let progress = 0;
const bar = document.getElementById("bar");
const joinBtn = document.getElementById("join"); // Fixed ID casing from "Join" to "join"
const resetBtn = document.getElementById("reset");
const statusMsg = document.getElementById("status-msg");

joinBtn.addEventListener("click", function () {
    // Fixed condition so progress stops at 100%
    if (progress < 100) {
        progress += 10;
        bar.style.width = progress + "%"; // Fixed missing "%" unit
        bar.textContent = progress + "%"; // Display percentage text inside bar
    }

    // Check if registration reached 100%
    if (progress === 100) {
        statusMsg.textContent = "Registration full!";
        joinBtn.disabled = true;
    }
});

// Reset button functionality
resetBtn.addEventListener("click", function () {
    progress = 0;
    bar.style.width = "0%";
    bar.textContent = "0%";
    statusMsg.textContent = "";
    joinBtn.disabled = false;
});

// ==========================================
// 3. INDEPENDENT COLLAPSIBLE FAQs (Fixed & Extended)
// ==========================================
// Fixed class selector (".collapsible") and used querySelectorAll for multiple FAQs
const collapsibleButtons = document.querySelectorAll(".collapsible");

collapsibleButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        // Target only the answer panel immediately following the clicked button
        const panel = this.nextElementSibling;

        // Fixed strict equality check (===) instead of assignment (=)
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});