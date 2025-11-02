// nav.js — Accessible Mobile Navigation Menu

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");
    const overlay = document.getElementById("menu-overlay");
    const submenuToggles = document.querySelectorAll(".submenu-toggle");

    // --- Main Menu Toggle ---
    function openMenu() {
        menuToggle.setAttribute("aria-expanded", "true");
        mobileMenu.classList.add("active");
        overlay.classList.add("active");
    }

    function closeMenu() {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileMenu.classList.remove("active");
        overlay.classList.remove("active");
    }

    menuToggle.addEventListener("click", () => {
        const expanded = menuToggle.getAttribute("aria-expanded") === "true";
        expanded ? closeMenu() : openMenu();
    });

    overlay.addEventListener("click", closeMenu);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeMenu();
    });

    // --- Submenu Toggles ---
    submenuToggles.forEach((toggle) => {
        const submenu = toggle.nextElementSibling; // <ul class="submenu">

        toggle.addEventListener("click", () => {
            const expanded = toggle.getAttribute("aria-expanded") === "true";
            toggle.setAttribute("aria-expanded", !expanded);
            submenu.classList.toggle("active");
        });
    });
});
