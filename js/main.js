//dark mode button
const themeBtn = document.querySelector("#theme-toggle");
themeBtn.addEventListener("click",()=>{
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", goDark);
});


// save buttons
const saveButtons = document.querySelectorAll(".saved-btn");
saveButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const isSaved = button.getAttribute("aria-expanded") === "true";
        if (isSaved) {
            button.setAttribute("aria-expanded", "false");
            button.textContent = "Save";
        } else {
            button.setAttribute("aria-expanded", "true");
            button.textContent = "Saved";
        }
    });
});
