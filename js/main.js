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
const savedIds = [];
const savedCount = document.querySelector("#savedCount");

tourList.addEventListener("click", (event)=>{
    const btn = event.target.closest(".save-btn");
    if(!btn) return;

    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");
    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);

    if(isSaved){
        savedIds.push(id);
    } else {
        savedIds.splice(savedIds.indexOf(id), 1);
    }
    savedCount.textContent = savedIds.length;
});