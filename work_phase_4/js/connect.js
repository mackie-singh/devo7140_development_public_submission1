document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".connect-btn");
    const form = document.getElementById("messageForm");

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            alert(
                `You are now connected with ${
                    btn.parentElement.querySelector("h2").textContent
                }!`
            );
        });
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const recipient = document.getElementById("recipient").value;
        const message = document.getElementById("message").value;

        alert(`Message sent to ${recipient}:\n"${message}"`);
        form.reset();
    });
});
