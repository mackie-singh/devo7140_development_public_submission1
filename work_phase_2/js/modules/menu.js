// js/modules/menu.js
/*Code generated and refined using AI (ChatGPT)*/
export function initNavbarToggle(toggleSelector, menuSelector) {
    const toggleButton = document.querySelector(toggleSelector);
    const menu = document.querySelector(menuSelector);

    if (!toggleButton || !menu) return;

    toggleButton.addEventListener("click", function () {
        const isExpanded = toggleButton.getAttribute("aria-expanded") === "true";
        toggleButton.setAttribute("aria-expanded", String(!isExpanded));
        menu.classList.toggle("active");
    });
}