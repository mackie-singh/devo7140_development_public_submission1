// modules/sociallinks.js
export function initSocialLinks(container) {
    const socialLinksSection = container.querySelector(".social-links");
    if (!socialLinksSection) return;

    const saveBtn = socialLinksSection.querySelector(".info-save-btn");
    saveBtn?.addEventListener("click", (e) => {
        e.preventDefault();
        const urls = Array.from(socialLinksSection.querySelectorAll("input[type='url']"))
            .map((input) => input.value.trim())
            .filter(Boolean);

        console.log("Social Links:", urls);
        alert("Social links saved! (Demo)");
    });
}
