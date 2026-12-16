document.addEventListener("DOMContentLoaded", function () {
    // 1. Keep footer copyright year up to date
    const footerYearEl = document.getElementById("footerYear");
    if (footerYearEl) {
        const currentYear = new Date().getFullYear();
        if (currentYear > 2026) {
            footerYearEl.textContent = "2026-" + currentYear;
        }
    }

    // 2. Close mobile navbar after tapping a link and update active link state
    const navCollapseEl = document.getElementById("resortNav");
    const navLinks = document.querySelectorAll(".pp-navbar .nav-link");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.forEach(function (item) {
                item.classList.remove("active");
                item.removeAttribute("aria-current");
            });
            link.classList.add("active");
            link.setAttribute("aria-current", "page");

            if (navCollapseEl && navCollapseEl.classList.contains("show")) {
                const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
                bsCollapse.hide();
            }
        });
    });

    // 3. Pre-select room in booking form when a room's "Book" button is clicked
    const roomSelectEl = document.getElementById("roomType");
    const bookButtons = document.querySelectorAll(".select-room-btn");

    bookButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const roomName = btn.getAttribute("data-room");
            if (roomSelectEl && roomName) {
                roomSelectEl.value = roomName;
            }
        });
    });

    // 4. Close offer modal smoothly when "Enquire Now" is clicked
    const offerModalEl = document.getElementById("offerModal");
    const claimOfferBtn = document.getElementById("claimOfferBtn");
    if (offerModalEl && claimOfferBtn) {
        claimOfferBtn.addEventListener("click", function () {
            const modalInstance = bootstrap.Modal.getInstance(offerModalEl);
            if (modalInstance) {
                modalInstance.hide();
            }
        });
    }

    // 5. Bootstrap 5 form validation + success alert
    const bookingForm = document.getElementById("bookingForm");
    const enquiryAlert = document.getElementById("enquiryAlert");

    if (bookingForm) {
        bookingForm.addEventListener("submit", function (event) {
            event.preventDefault();
            event.stopPropagation();

            if (!bookingForm.checkValidity()) {
                bookingForm.classList.add("was-validated");
                return;
            }

            bookingForm.classList.add("was-validated");
            if (enquiryAlert) {
                enquiryAlert.classList.remove("d-none");
                enquiryAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
            bookingForm.reset();
            bookingForm.classList.remove("was-validated");
        });
    }
});