// modules/profile.js
export function initProfileUpload(container) {
    const profileImageUpload = container.querySelector("#profileImageUpload");
    const profileImagePreview = container.querySelector("#profileImagePreview");
    const triggerUpload = container.querySelector("#triggerUpload");

    if (!profileImageUpload || !profileImagePreview || !triggerUpload) return;

    // Open file picker when button clicked
    triggerUpload.addEventListener("click", () => {
        profileImageUpload.click();
    });

    // Handle image preview
    profileImageUpload.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            profileImagePreview.src = URL.createObjectURL(file);
            profileImagePreview.alt = `Profile image preview of ${file.name}`;
        }
    });
}
