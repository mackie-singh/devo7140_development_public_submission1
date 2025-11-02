// modules/account.js
export function initAccountForm(container) {
    const accountForm = container.querySelector("#accountForm");
    if (!accountForm) return;

    accountForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const fullName = container.querySelector("#fullName")?.value || "";
        const email = container.querySelector("#email")?.value || "";
        const location = container.querySelector("#location")?.value || "";
        const visibility = container.querySelector("#visibility")?.value || "public";

        console.log("Account Details:", { fullName, email, location, visibility });
        alert("Account changes saved! (Demo)");
    });
}
