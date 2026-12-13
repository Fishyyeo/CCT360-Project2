//dark mode button
const themeBtn = document.querySelector("#theme-toggle");

themeBtn.addEventListener("click",()=>{
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
        themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
        themeBtn.setAttribute("aria-pressed", goDark);
});

//containers-recipes
const container = document.getElementById("recipe-card");
container.innerHTML = recipes.map(recipe => `
    <!-- Recipe cards-->
    <div class="col-12 md:col-6 lg:col-4">
        <div class="card h-100">
            <div class="card-body d-flex flex-column align-items-right">
                <img src="${recipe.image}"
                     class="card-img w-100"
                     alt="${recipe.title}">
                <h5 class="mt-2 mb-0">
                    ${recipe.title}
                </h5>
                    <p class="card-text fg-2">
                    ${recipe.description}
                </p>
            </div>

<!--Save n more details buttons-->
    <div class="d-flex gap-2 justify-content-center pb-8">
        <button type="button" class="btn-solid theme-primary" data-bs-toggle="dialog" data-bs-target="#browniedialog">More Details</button>
            <button type="button" class="btn-outline theme-secondary saved-btn" aria-controls="saved-count" aria-expanded="false">Save</button>
            </div>
        </div>
    </div>
`).join("");

// save buttons + count
let savedCount = 0;
    const saveButtons = document.querySelectorAll(".saved-btn");
    const savedDisplay = document.getElementById("saved-count");

    saveButtons.forEach((button) => {
            button.addEventListener("click", () => {
        const isSaved = button.getAttribute("aria-expanded") === "true";
        if (isSaved) {
            savedCount--;
            button.setAttribute("aria-expanded", "false");
            button.textContent = "Save";
        } else {
            savedCount++;
            button.setAttribute("aria-expanded", "true");
            button.textContent = "Saved";
        }
        savedDisplay.textContent = savedCount;
    });
});

//The character counter function?
const inquirymessage = document.getElementById('Forminqtext');
const charcounter = document.getElementById('charCount');
inquirymessage.addEventListener('input', function() {
    let count = inquirymessage.value.length;
    charcounter.textContent = count;
});
