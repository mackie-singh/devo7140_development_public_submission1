import { fetchGetData } from "./modules/getData.js";

// ===== CONFIGURATION =====
const API_CONFIG = {
    studentNumber: "s4584039",
    uqcloudZoneId: "e4d6f983",
    endpoint:
        "https://damp-castle-86239-1b70ee448fbd.herokuapp.com/decoapi/genericevent/",
};

const headers = {
    student_number: API_CONFIG.studentNumber,
    uqcloud_zone_id: API_CONFIG.uqcloudZoneId,
};

const GENERIC_EVENT_IMAGE = {
    src: "assets/event_photos/genericphoto.webp",
    alt: "event banner image used as a placeholder for events without photos. Features a cartoon image of a woman creating content",
    credit: "https://learn.g2.com/content-creator ",
};
// ===== SAMPLE POPULAR EVENTS (Static) =====
const popularEvents = [
    {
        event_name: "Workshop: Building Your Online Portfolio",
        description:
            "Join us for a free virtual workshop on creative presentation and showcasing your best work.",
        location: "Online",
        organiser: "Creative Collective",
        event_type: "workshop",
        date_time: "2025-11-10T18:00:00",
        genericevent_photo: "assets/event_photos/portfolioworkshop.jpg",
        alt: "event banner image of woman with clipboard and whiteboard running an online workshop",
        image_credit:
            "https://www.pizzatime.xyz/post/creative-ideas-virtual-workshop",
    },
    {
        event_name: "Art Jam Sydney",
        description:
            "Collaborative art session for all levels. Bring your own tools and meet fellow artists!",
        location: "Sydney",
        organiser: "Sydney Arts Hub",
        event_type: "art",
        date_time: "2025-11-15T14:00:00",
        genericevent_photo: "assets/event_photos/artevent.jpg",
        alt: "event banner image of a painting workshop focusing on a painting of a tree on a small canvas",
        image_credit:
            "https://www.eventbrite.com.au/d/australia--brisbane-city/art/",
    },
    {
        event_name: "Open Mic Melbourne",
        description:
            "Meet musicians and perform live at this casual night meetup. All genres welcome!",
        location: "Melbourne",
        organiser: "Melbourne Music Network",
        event_type: "music",
        date_time: "2025-11-20T19:30:00",
        genericevent_photo: "assets/event_photos/openmic.webp",
        alt: "event banner image of a mic with blurred stage lights in the background",
        image_credit:
            "https://thethirddraft.medium.com/what-is-an-open-mic-really-f37cdd65c3e3",
    },
    {
        event_name: "Writers Unite",
        description:
            "A collaborative writing event focused on short fiction and creative storytelling.",
        location: "Online",
        organiser: "Writers Guild",
        event_type: "writing",
        date_time: "2025-11-22T16:00:00",
        genericevent_photo: "assets/event_photos/writingevent.jpg",
        alt: "event banner image of a womans hand writing on a book with a grassy background",
        image_credit: "https://artsacad.net/the-benefits-of-creative-writing/ ",
    },
    {
        event_name: "Creative Connections Brisbane",
        description:
            "Meet local creators and discuss collaboration opportunities over coffee.",
        location: "Brisbane",
        organiser: "Brisbane Creative Network",
        event_type: "networking",
        date_time: "2025-11-30T10:00:00",
        genericevent_photo: "assets/event_photos/connectionsevent.avif",
        alt: "event banner image of a community enjoying some food and talking with eachother",
        image_credit:
            "https://lifestyle.howstuffworks.com/event-planning/10-community-event-ideas.htm",
    },
    {
        event_name: "Digital Art Festival",
        description:
            "Celebrate digital creativity with exhibitions, workshops, and live demonstrations.",
        location: "Perth",
        organiser: "Perth Digital Arts",
        event_type: "festival",
        date_time: "2025-12-05T11:00:00",
        genericevent_photo: "assets/event_photos/artfestival.jpg",
        alt: "event banner image of an indoor art exhibit with people talking and looking at art",
        image_credit:
            "https://www.yarn.com.au/blogs/yarn-in-the-community/brisbane-street-art-festival-2022-first-nations-live-murals-exhibitions-panels-and-workshops-to-look-out-for?srsltid=AfmBOoqcTAIruPrcMFzo88zD8e_jnK38_iOryskmqHPX1950AbXNfKx9",
    },
];

// ===== SELECT ELEMENTS =====
const popularGrid = document.getElementById("popular-events-grid");
const myEventsGrid = document.getElementById("my-events-grid");
const savedGrid = document.getElementById("saved-events-grid");
const searchInput = document.getElementById("search-events");
const categoryFilter = document.getElementById("filter-category");
const cityFilter = document.getElementById("filter-city");
const dateFilter = document.getElementById("filter-date");
const addEventBtn = document.getElementById("addEventBtn");
const addEventModal = document.getElementById("addEventModal");
const closeBtn = addEventModal?.querySelector(".close-btn");
const addForm = document.getElementById("addEventForm");

// Global arrays
let myEvents = [];
let savedEvents = [];

// ===== LOCAL STORAGE FOR SAVED EVENTS =====
function loadSavedEvents() {
    const saved = localStorage.getItem("savedEvents");
    return saved ? JSON.parse(saved) : [];
}

function saveSavedEvents(events) {
    localStorage.setItem("savedEvents", JSON.stringify(events));
}

// ===== FORMAT DATE FOR DISPLAY =====
function formatDate(dateString) {
    if (!dateString) return "Date TBA";
    const date = new Date(dateString);
    return date.toLocaleString("en-AU", {
        dateStyle: "medium",
        timeStyle: "short",
    });
}

// ===== DISPLAY EVENTS =====
function displayEvents(
    events,
    gridElement,
    showSaveBtn = false,
    showUnsaveBtn = false
) {
    gridElement.innerHTML = "";

    if (events.length === 0) {
        gridElement.innerHTML = `<p style="text-align:center; color: var(--text-color);">No events found.</p>`;
        return;
    }

    events.forEach((event, index) => {
        const card = document.createElement("div");
        card.classList.add("event-card");

        const title = event.event_name || "Untitled Event";
        const description = event.description || "No description available.";
        const location = event.location || "Location TBA";
        const organiser = event.organiser || "Anonymous";
        const eventType = event.event_type || "Event";
        const dateTime = formatDate(event.date_time);
        const photo = event.genericevent_photo || GENERIC_EVENT_IMAGE.src;
        const altText = event.alt_text || GENERIC_EVENT_IMAGE.alt;
        const imageCredit = event.image_credit || GENERIC_EVENT_IMAGE.credit;
        let actionButton = "";
        if (showSaveBtn) {
            actionButton = `<button class="save-btn" data-index="${index}" aria-label="Save event">💾 Save</button>`;
        } else if (showUnsaveBtn) {
            actionButton = `<button class="unsave-btn" data-index="${index}" aria-label="Remove event">🗑️ Remove</button>`;
        }

        card.innerHTML = `
    <img 
        src="${photo}" 
        alt="${altText}" 
        onerror="this.src='${GENERIC_EVENT_IMAGE.src}'"  
    />
    <p class="image-credit">📸 ${imageCredit}</p>
    <div class="event-info">
        <h3>${title}</h3>
        <p>${description}</p>
        <span>📍 ${location}</span><br>
        <span>🎭 ${eventType}</span><br>
        <span>🗓️ ${dateTime}</span><br>
        <span>👤 ${organiser}</span>
        ${actionButton}
    </div>
`;
        gridElement.appendChild(card);
    });

    // Add event listeners for save buttons
    if (showSaveBtn) {
        gridElement.querySelectorAll(".save-btn").forEach((btn) => {
            btn.addEventListener("click", (e) => {
                const index = parseInt(e.target.dataset.index);
                saveEvent(events[index]);
            });
        });
    }

    // Add event listeners for unsave buttons
    if (showUnsaveBtn) {
        gridElement.querySelectorAll(".unsave-btn").forEach((btn) => {
            btn.addEventListener("click", (e) => {
                const index = parseInt(e.target.dataset.index);
                unsaveEvent(index);
            });
        });
    }
}

// ===== SAVE/UNSAVE EVENT =====
function saveEvent(event) {
    // Check if already saved
    const alreadySaved = savedEvents.some(
        (saved) =>
            saved.event_name === event.event_name &&
            saved.date_time === event.date_time
    );

    if (alreadySaved) {
        alert("⚠️ This event is already saved!");
        return;
    }

    savedEvents.push(event);
    saveSavedEvents(savedEvents);
    alert("✅ Event saved!");
    filterAndDisplayAll();
}

function unsaveEvent(index) {
    savedEvents.splice(index, 1);
    saveSavedEvents(savedEvents);
    filterAndDisplayAll();
}

// ===== FILTER EVENTS =====
function filterEventsArray(events) {
    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedCity = cityFilter.value;
    const selectedDate = dateFilter.value;

    return events.filter((event) => {
        const title = (event.event_name || "").toLowerCase();
        const description = (event.description || "").toLowerCase();
        const category = (event.event_type || "").toLowerCase();
        const location = (event.location || "").toLowerCase();
        const eventDate = event.date_time ? event.date_time.split("T")[0] : "";

        const matchesSearch =
            title.includes(searchValue) || description.includes(searchValue);
        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory.toLowerCase();
        const matchesCity =
            selectedCity === "all" ||
            location.includes(selectedCity.toLowerCase());
        const matchesDate = !selectedDate || eventDate === selectedDate;

        return matchesSearch && matchesCategory && matchesCity && matchesDate;
    });
}

// ===== FILTER AND DISPLAY ALL SECTIONS =====
function filterAndDisplayAll() {
    const filteredPopular = filterEventsArray(popularEvents);
    const filteredMy = filterEventsArray(myEvents);
    const filteredSaved = filterEventsArray(savedEvents);

    displayEvents(filteredPopular, popularGrid, true, false);
    displayEvents(filteredMy, myEventsGrid, false, false);
    displayEvents(filteredSaved, savedGrid, false, true);
}

// ===== LOAD MY EVENTS FROM API =====
async function loadMyEvents() {
    myEventsGrid.innerHTML = `<p style="text-align:center; color: var(--text-color);">Loading your events...</p>`;

    const data = await fetchGetData(API_CONFIG.endpoint, headers);

    if (!data) {
        myEventsGrid.innerHTML = `<p style="text-align:center; color: var(--text-color);">Unable to load events. Please try again later.</p>`;
        return;
    }

    // Filter to show only events from your zone
    myEvents = Array.isArray(data)
        ? data.filter((item) => item.website_code === API_CONFIG.uqcloudZoneId)
        : [];

    filterAndDisplayAll();
}

// ===== EVENT LISTENERS FOR FILTERS =====
if (searchInput) searchInput.addEventListener("input", filterAndDisplayAll);
if (categoryFilter)
    categoryFilter.addEventListener("change", filterAndDisplayAll);
if (cityFilter) cityFilter.addEventListener("change", filterAndDisplayAll);
if (dateFilter) dateFilter.addEventListener("change", filterAndDisplayAll);

// ===== ADD EVENT MODAL LOGIC =====
if (addEventBtn && addEventModal && closeBtn) {
    addEventBtn.addEventListener("click", () => {
        addEventModal.style.display = "flex";
    });

    closeBtn.addEventListener("click", () => {
        addEventModal.style.display = "none";
    });

    window.addEventListener("click", (event) => {
        if (event.target === addEventModal) {
            addEventModal.style.display = "none";
        }
    });
}

// ===== HANDLE ADD EVENT FORM =====
if (addForm) {
    addForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Show loading state
        const submitBtn = addForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        submitBtn.textContent = "Publishing...";
        submitBtn.disabled = true;

        // Create FormData with proper date format
        const apiForm = new FormData(addForm);

        // Convert datetime-local to required format (YYYY-MM-DD HH:MM)
        const dateTimeInput = document.getElementById("eventDateTime").value;
        if (dateTimeInput) {
            const formattedDateTime = dateTimeInput.replace("T", " ");
            apiForm.set("date_time", formattedDateTime);
        }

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
                alert("✅ Event published successfully!");
                addForm.reset();
                addEventModal.style.display = "none";
                await loadMyEvents();
            } else {
                // Show detailed error messages
                let errorMsg = "Failed to publish event:\n";
                if (typeof data === "object") {
                    Object.keys(data).forEach((key) => {
                        errorMsg += `${key}: ${data[key]}\n`;
                    });
                } else {
                    errorMsg += data.message || "Unknown error";
                }
                alert(`❌ ${errorMsg}`);
            }
        } catch (error) {
            alert(
                "❌ Network error. Please check your connection and try again."
            );
            console.error("Error submitting event:", error);
        }

        // Restore button state
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
    });
}

// ===== INITIALIZE PAGE =====
document.addEventListener("DOMContentLoaded", () => {
    savedEvents = loadSavedEvents();
    loadMyEvents();
    filterAndDisplayAll();
});
