// modules/portfoliogallery.js
export function initPortfolioGallery(container) {
    const galleryGrid = container.querySelector("#galleryGrid");
    const uploadButton = container.querySelector("#portfolioUploadBtn");
    const portfolioImageUpload = container.querySelector(
        "#portfolioImageUpload"
    );
    const studentNumber = "s4584039";
    const uqcloudZoneId = "e4d6f983";

    if (!portfolioImageUpload || !galleryGrid || !uploadButton) return;

    // Helper: render an image element
    function addImage(src, alt = "Portfolio Image") {
        const img = document.createElement("img");
        img.src = src;
        img.alt = alt;
        img.className = "gallery-item";
        galleryGrid.appendChild(img);
        return img;
    }

    // 1️⃣ Fetch posts from API
    async function loadPosts() {
        galleryGrid.innerHTML = ""; // Clear existing images
        try {
            const response = await fetch(
                "https://damp-castle-86239-1b70ee448fbd.herokuapp.com/decoapi/multiphotopost/",
                {
                    headers: {
                        student_number: studentNumber,
                        uqcloud_zone_id: uqcloudZoneId,
                    },
                }
            );

            if (!response.ok) throw new Error("Failed to fetch posts");

            const posts = await response.json();

            posts.forEach((post) => {
                ["photo1", "photo2", "photo3", "photo4", "photo5"].forEach(
                    (key) => {
                        if (post[key]) addImage(post[key], post.post_title);
                    }
                );
            });
        } catch (err) {
            console.error("Error loading portfolio posts:", err);
        }
    }

    // Initial load
    loadPosts();

    // Feedback element
    let feedback = container.querySelector(".upload-feedback");
    if (!feedback) {
        feedback = document.createElement("p");
        feedback.className = "upload-feedback";
        galleryGrid.parentNode.appendChild(feedback);
    }

    // 2️⃣ Trigger file input when button is clicked
    uploadButton.addEventListener("click", () => {
        portfolioImageUpload.click();
    });

    // 3️⃣ Handle new uploads
    portfolioImageUpload.addEventListener("change", async (e) => {
        const files = Array.from(e.target.files);
        if (!files.length) return;

        // Show temporary previews immediately
        const tempPreviews = files.map((file) =>
            addImage(URL.createObjectURL(file), file.name)
        );

        // Prepare FormData
        const formData = new FormData();
        const displayName =
            container.querySelector("#displayName")?.value || "Anonymous";
        formData.append("author_name", displayName);
        formData.append("post_title", "Portfolio Upload");
        formData.append("description", "Uploaded via CreatorLink portfolio");

        files.forEach((file, index) => {
            formData.append(`photo${index + 1}`, file);
        });

        feedback.textContent = "Uploading...";

        try {
            const response = await fetch(
                "https://damp-castle-86239-1b70ee448fbd.herokuapp.com/decoapi/multiphotopost/",
                {
                    method: "POST",
                    headers: {
                        student_number: studentNumber,
                        uqcloud_zone_id: uqcloudZoneId,
                    },
                    body: formData,
                }
            );

            const data = await response.json();

            if (response.ok) {
                feedback.textContent = "Portfolio uploaded successfully!";
                await loadPosts(); // Refresh gallery
            } else {
                feedback.textContent =
                    "Upload failed: " + (data.message || JSON.stringify(data));
            }

            console.log("API Response:", data);
        } catch (err) {
            feedback.textContent = "Error uploading: " + err.message;
        }

        // Reset file input
        portfolioImageUpload.value = "";
    });
}
