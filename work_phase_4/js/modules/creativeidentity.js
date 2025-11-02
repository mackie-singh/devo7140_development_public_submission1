// modules/creativeidentity.js
export function initCreativeIdentity(container) {
    const rolesInput = container.querySelector("#roles");
    const interestContainer = container.querySelector("#interestContainer");
    const newInterestInput = container.querySelector("#newInterest");
    const addInterestBtn = container.querySelector("#addInterestBtn");

    if (!interestContainer || !newInterestInput || !addInterestBtn) return;

    addInterestBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const interest = newInterestInput.value.trim();
        if (!interest) return;

        const span = document.createElement("span");
        span.className = "interest-chip";
        span.textContent = interest;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "×";
        removeBtn.className = "remove-interest";
        removeBtn.addEventListener("click", () => span.remove());

        span.appendChild(removeBtn);
        interestContainer.appendChild(span);

        newInterestInput.value = "";
    });
}
