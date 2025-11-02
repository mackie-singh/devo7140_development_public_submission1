document.addEventListener("DOMContentLoaded", function() {
    const backBtn = document.getElementById("return-btn");
    if (backBtn) { 
        backBtn.addEventListener("click", function() {
            history.back();
        });
    }
});