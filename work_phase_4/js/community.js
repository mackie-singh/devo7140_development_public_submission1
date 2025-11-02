// ====== ELEMENT REFERENCES ======
const typeFilter = document.getElementById("filter-type");
const cityFilter = document.getElementById("filter-city");
const culturalFilter = document.getElementById("filter-cultural"); // updated
const searchBar = document.getElementById("search-bar");
const creatorCards = document.querySelectorAll(".creator-card");

// ====== FILTER FUNCTION ======
function applyFilters() {
    const typeValue = typeFilter.value.toLowerCase();
    const cityValue = cityFilter.value.toLowerCase();
    const culturalValue = culturalFilter.value.toLowerCase();
    const searchValue = searchBar.value.toLowerCase();

    creatorCards.forEach((card) => {
        const matchesType =
            typeValue === "all" || card.dataset.category?.toLowerCase() === typeValue;
        const matchesCity =
            cityValue === "all" || card.dataset.city?.toLowerCase() === cityValue;
        const matchesCultural =
            culturalValue === "all" || card.dataset.cultural?.toLowerCase() === culturalValue;
        const matchesSearch = card.textContent.toLowerCase().includes(searchValue);

        card.style.display =
            matchesType && matchesCity && matchesCultural && matchesSearch
                ? "block"
                : "none";
    });
}

// ====== EVENT LISTENERS FOR FILTERS ======
[typeFilter, cityFilter, culturalFilter, searchBar].forEach((element) => {
    element.addEventListener("input", applyFilters);
});

// ====== GALLERY POPUP LOGIC ======
const galleryModal = document.createElement("div");
galleryModal.classList.add("gallery-modal");
galleryModal.innerHTML = `
  <div class="gallery-overlay"></div>
  <div class="gallery-content">
    <span class="close-btn">&times;</span>
    <h2 class="gallery-creator-name"></h2>
    <div class="gallery-grid"></div>
  </div>
`;
document.body.appendChild(galleryModal);

const galleryOverlay = galleryModal.querySelector(".gallery-overlay");
const closeBtn = galleryModal.querySelector(".close-btn");
const galleryCreatorName = galleryModal.querySelector(".gallery-creator-name");
const galleryGrid = galleryModal.querySelector(".gallery-grid");

function openGallery(images, creatorName) {
    galleryCreatorName.textContent = creatorName;
    galleryGrid.innerHTML = "";

    if (images.length > 0) {
        images.forEach((imgSrc) => {
            const img = document.createElement("img");
            img.src = imgSrc;
            img.alt = `${creatorName} work`;
            img.loading = "lazy";
            galleryGrid.appendChild(img);
        });
    } else {
        const msg = document.createElement("p");
        msg.textContent = "No portfolio images available.";
        msg.style.gridColumn = "1 / -1";
        msg.style.textAlign = "center";
        galleryGrid.appendChild(msg);
    }

    galleryModal.classList.add("active");
}

function closeGallery() {
    galleryModal.classList.remove("active");
}

closeBtn.addEventListener("click", closeGallery);
galleryOverlay.addEventListener("click", closeGallery);
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeGallery();
});

// ====== CONNECT & PORTFOLIO BUTTON LOGIC ======
creatorCards.forEach((card) => {
    const connectBtn = card.querySelector(".connect-btn");
    const portfolioBtn = card.querySelector(".portfolio-btn");

    // Connect button logic
    connectBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (connectBtn.classList.contains("pending") || connectBtn.classList.contains("connected")) {
            resetConnectButton(connectBtn);
        } else {
            connectBtn.classList.add("pending");
            connectBtn.classList.remove("connect", "connected");
            connectBtn.textContent = "⌛ Request Pending";

            setTimeout(() => {
                if (connectBtn.classList.contains("pending")) {
                    connectBtn.classList.remove("pending");
                    connectBtn.classList.add("connected");
                    connectBtn.textContent = "✅ Unfriend";
                }
            }, 1500);
        }
    });

    // Portfolio button logic
    portfolioBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const imageList = card.dataset.gallery ? card.dataset.gallery.split(",") : [];
        const creatorName = card.querySelector("h3")?.textContent.trim() || "Creator";
        openGallery(imageList, creatorName);
    });
});

// ===== Helper function to reset connect button =====
function resetConnectButton(btn) {
    btn.classList.remove("pending", "connected");
    btn.classList.add("connect");
    btn.textContent = "Connect";
}
