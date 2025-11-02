// ====== Filter News by Category ======
const filterBtns = document.querySelectorAll(".filter-btn");
const newsCards = document.querySelectorAll(".news-card");

filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        // Update button states
        filterBtns.forEach((b) => {
            b.classList.remove("active");
            b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");

        // Filter articles
        const category = btn.dataset.category;
        newsCards.forEach((card) => {
            const visible =
                category === "all" || card.dataset.category === category;
            card.style.display = visible ? "block" : "none";
        });
    });
});

// ====== Modal Popup for Full News Article ======
const modal = document.getElementById("news-modal");
const modalTitle = document.getElementById("modal-title");
const modalImg = document.getElementById("modal-img");
const modalText = document.getElementById("modal-text");
const modalClose = document.querySelector(".news-modal-close");

function openModal(contentId) {
    const content = document.getElementById(contentId);
    if (!content) return;

    // Populate modal from hidden content
    modalTitle.textContent = content.querySelector("h2")?.textContent || "";
    const imgEl = content.querySelector("img");
    if (imgEl) {
        modalImg.src = imgEl.src;
        modalImg.alt = imgEl.alt;
    } else {
        modalImg.src = "";
        modalImg.alt = "";
    }
    modalText.textContent = content.querySelector("p")?.textContent || "";

    modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
    modal.setAttribute("aria-hidden", "true");
    modalTitle.textContent = "";
    modalImg.src = "";
    modalImg.alt = "";
    modalText.textContent = "";
}

// Event listeners
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.getAttribute("aria-hidden") === "false") {
        closeModal();
    }
});

// Attach click events to "Read More" buttons
const readMoreBtns = document.querySelectorAll(".read-more-btn");
readMoreBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        const modalId = btn.dataset.modalId; // Use data-modal-id from HTML
        openModal(modalId);
    });
});
