// portfolio.js
import { initProfileUpload } from "./modules/profile.js";
import { initAccountForm } from "./modules/account.js";
import { initCreativeIdentity } from "./modules/creativeidentity.js";
import { initPortfolioGallery } from "./modules/portfoliogallery.js";
import { initSocialLinks } from "./modules/sociallinks.js";

document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector("main.container");
    if (!container) return;

    initProfileUpload(container);
    initAccountForm(container);
    initCreativeIdentity(container);
    initPortfolioGallery(container);
    initSocialLinks(container);
});
