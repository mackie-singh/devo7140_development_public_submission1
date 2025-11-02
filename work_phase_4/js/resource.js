import { fetchGetData } from "./modules/getData.js";

// ===== CONFIGURATION =====
const API_CONFIG = {
    studentNumber: "s4584039",
    uqcloudZoneId: "e4d6f983",
    endpoint:
        "https://damp-castle-86239-1b70ee448fbd.herokuapp.com/decoapi/genericproduct/",
};

const headers = {
    student_number: API_CONFIG.studentNumber,
    uqcloud_zone_id: API_CONFIG.uqcloudZoneId,
};

// ===== SAMPLE EXPLORE RESOURCES (Static) =====
const exploreResources = [
    {
        title: "Building Your Online Portfolio",
        description:
            "Tips for creating a stunning digital portfolio that showcases your best work.",
        category: "business",
        type: "article",
        level: "beginner",
    },
    {
        title: "Grant Opportunities for Creators",
        description:
            "A comprehensive list of funding programs and grants available for artists.",
        category: "funding",
        type: "guide",
        level: "all",
    },
    {
        title: "Lighting for Photography Basics",
        description:
            "Learn how to improve lighting in your photos with simple techniques.",
        category: "education",
        type: "video",
        level: "beginner",
    },
    {
        title: "Collaboration Tools for Teams",
        description:
            "Best free tools for managing creative collaborations remotely.",
        category: "business",
        type: "article",
        level: "intermediate",
    },
    {
        title: "Digital Painting Basics",
        description:
            "A beginner-friendly tutorial on using Procreate for digital art.",
        category: "art",
        type: "video",
        level: "beginner",
    },
    {
        title: "Music Production on a Budget",
        description:
            "Create professional-sounding tracks without expensive equipment.",
        category: "music",
        type: "course",
        level: "intermediate",
    },
    {
        title: "Creative Writing Prompts",
        description:
            "100+ prompts to overcome writer's block and spark creativity.",
        category: "writing",
        type: "guide",
        level: "all",
    },
    {
        title: "Social Media Marketing Guide",
        description:
            "Learn how to grow your following authentically across platforms.",
        category: "marketing",
        type: "article",
        level: "intermediate",
    },
];

// ===== SELECT ELEMENTS =====
const exploreGrid = document.getElementById("explore-grid");
const myResourcesGrid = document.getElementById("my-resources-grid");
const savedGrid = document.getElementById("saved-grid");
const searchInput = document.getElementById("search-bar");
const categoryFilter = document.getElementById("filter-category");
const typeFilter = document.getElementById("filter-type");
const levelFilter = document.getElementById("filter-level");
const addResourceBtn = document.getElementById("addResourceBtn");
const addResourceModal = document.getElementById("addResourceModal");
const closeBtn = addResourceModal?.querySelector(".close-btn");
const addForm = document.getElementById("addResourceForm");

// Global arrays
let myResources = [];
let savedResources = [];

// ===== LOCAL STORAGE FOR SAVED RESOURCES =====
function loadSavedResources() {
    const saved = localStorage.getItem("savedResources");
    return saved ? JSON.parse(saved) : [];
}

function saveSavedResources(resources) {
    localStorage.setItem("savedResources", JSON.stringify(resources));
}

// ===== DISPLAY RESOURCES =====
function displayResources(
    resources,
    gridElement,
    showSaveBtn = false,
    showUnsaveBtn = false
) {
    gridElement.innerHTML = "";

    if (resources.length === 0) {
        gridElement.innerHTML = `<p style="text-align:center; color: var(--text-color);">No resources found.</p>`;
        return;
    }

    resources.forEach((res, index) => {
        const card = document.createElement("div");
        card.classList.add("resource-card");

        // Handle both API and static resource formats
        const title = res.title || res.product_name || "Untitled Resource";
        const description =
            res.description ||
            res.product_description ||
            "No description available.";
        const category = res.category || res.product_info1 || "Uncategorized";
        const type = res.type || res.product_info2 || "Unknown";
        const level = res.level || res.product_info3 || "All";

        let actionButton = "";
        if (showSaveBtn) {
            actionButton = `<button class="save-btn" data-index="${index}" aria-label="Save resource">💾 Save</button>`;
        } else if (showUnsaveBtn) {
            actionButton = `<button class="unsave-btn" data-index="${index}" aria-label="Unsave resource">🗑️ Unsave</button>`;
        }

        card.innerHTML = `
            <h3>${title}</h3>
            <p>${description}</p>
            <span><strong>Category:</strong> ${category}</span><br>
            <span><strong>Type:</strong> ${type}</span><br>
            <span><strong>Level:</strong> ${level}</span>
            ${actionButton}
        `;
        gridElement.appendChild(card);
    });

    // Add event listeners for save buttons
    if (showSaveBtn) {
        gridElement.querySelectorAll(".save-btn").forEach((btn) => {
            btn.addEventListener("click", (e) => {
                const index = parseInt(e.target.dataset.index);
                saveResource(resources[index]);
            });
        });
    }

    // Add event listeners for unsave buttons
    if (showUnsaveBtn) {
        gridElement.querySelectorAll(".unsave-btn").forEach((btn) => {
            btn.addEventListener("click", (e) => {
                const index = parseInt(e.target.dataset.index);
                unsaveResource(index);
            });
        });
    }
}

// ===== SAVE/UNSAVE RESOURCE =====
function saveResource(resource) {
    // Check if already saved
    const alreadySaved = savedResources.some(
        (saved) =>
            (saved.title || saved.product_name) ===
            (resource.title || resource.product_name)
    );

    if (alreadySaved) {
        alert("⚠️ This resource is already saved!");
        return;
    }

    savedResources.push(resource);
    saveSavedResources(savedResources);
    alert("✅ Resource saved!");
    filterAndDisplayAll();
}

function unsaveResource(index) {
    savedResources.splice(index, 1);
    saveSavedResources(savedResources);
    filterAndDisplayAll();
}

// ===== FILTER RESOURCES =====
function filterResourcesArray(resources) {
    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedType = typeFilter.value;
    const selectedLevel = levelFilter.value;

    return resources.filter((res) => {
        const title = (res.title || res.product_name || "").toLowerCase();
        const description = (
            res.description ||
            res.product_description ||
            ""
        ).toLowerCase();
        const category = (
            res.category ||
            res.product_info1 ||
            ""
        ).toLowerCase();
        const type = (res.type || res.product_info2 || "").toLowerCase();
        const level = (res.level || res.product_info3 || "").toLowerCase();

        const matchesSearch =
            title.includes(searchValue) || description.includes(searchValue);
        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory.toLowerCase();
        const matchesType =
            selectedType === "all" || type === selectedType.toLowerCase();
        const matchesLevel =
            selectedLevel === "all" || level === selectedLevel.toLowerCase();

        return matchesSearch && matchesCategory && matchesType && matchesLevel;
    });
}

// ===== FILTER AND DISPLAY ALL SECTIONS =====
function filterAndDisplayAll() {
    const filteredExplore = filterResourcesArray(exploreResources);
    const filteredMy = filterResourcesArray(myResources);
    const filteredSaved = filterResourcesArray(savedResources);

    displayResources(filteredExplore, exploreGrid, true, false);
    displayResources(filteredMy, myResourcesGrid, false, false);
    displayResources(filteredSaved, savedGrid, false, true);
}

// ===== LOAD MY RESOURCES FROM API =====
async function loadMyResources() {
    myResourcesGrid.innerHTML = `<p style="text-align:center; color: var(--text-color);">Loading your resources...</p>`;

    const data = await fetchGetData(API_CONFIG.endpoint, headers);

    if (!data) {
        myResourcesGrid.innerHTML = `<p style="text-align:center; color: var(--text-color);">Unable to load resources. Please try again later.</p>`;
        return;
    }

    // Filter to show only resources from your zone
    myResources = Array.isArray(data)
        ? data.filter((item) => item.website_code === API_CONFIG.uqcloudZoneId)
        : [];

    filterAndDisplayAll();
}

// ===== EVENT LISTENERS FOR FILTERS =====
if (searchInput) searchInput.addEventListener("input", filterAndDisplayAll);
if (categoryFilter)
    categoryFilter.addEventListener("change", filterAndDisplayAll);
if (typeFilter) typeFilter.addEventListener("change", filterAndDisplayAll);
if (levelFilter) levelFilter.addEventListener("change", filterAndDisplayAll);

// ===== ADD RESOURCE MODAL LOGIC =====
if (addResourceBtn && addResourceModal && closeBtn) {
    addResourceBtn.addEventListener("click", () => {
        addResourceModal.style.display = "flex";
    });

    closeBtn.addEventListener("click", () => {
        addResourceModal.style.display = "none";
    });

    window.addEventListener("click", (event) => {
        if (event.target === addResourceModal) {
            addResourceModal.style.display = "none";
        }
    });
}

// ===== HANDLE ADD RESOURCE FORM =====
if (addForm) {
    addForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Show loading state
        const submitBtn = addForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        submitBtn.textContent = "Publishing...";
        submitBtn.disabled = true;

        // Create a new form with mapped field names for the API
        const apiForm = new FormData();
        apiForm.append(
            "product_name",
            document.getElementById("resourceTitle").value
        );
        apiForm.append("product_owner", "CreatorLink Community");
        apiForm.append(
            "product_description",
            document.getElementById("resourceDescription").value
        );
        apiForm.append(
            "product_info1",
            document.getElementById("resourceCategory").value
        );
        apiForm.append(
            "product_info2",
            document.getElementById("resourceType").value
        );
        apiForm.append(
            "product_info3",
            document.getElementById("resourceLevel").value
        );

        // Submit to API
        try {
            const response = await fetch(API_CONFIG.endpoint, {
                method: "POST",
                headers: headers,
                body: apiForm,
            });

            const data = await response.json();
            const success =
                response.ok && (data.status === "success" || data.id);

            if (success) {
                alert("✅ Resource published successfully!");
                addForm.reset();
                addResourceModal.style.display = "none";
                await loadMyResources();
            } else {
                alert(
                    `❌ ${
                        data.message ||
                        "Failed to publish resource. Please try again."
                    }`
                );
            }
        } catch (error) {
            alert(
                "❌ Network error. Please check your connection and try again."
            );
            console.error("Error submitting resource:", error);
        }

        // Restore button state
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
    });
}

// ===== INITIALIZE PAGE =====
document.addEventListener("DOMContentLoaded", () => {
    savedResources = loadSavedResources();
    loadMyResources();
    filterAndDisplayAll();
});
