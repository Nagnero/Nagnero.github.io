const themeToggle = document.getElementById("themeToggle");
const profileImage = document.getElementById("profileImage");
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");

if (profileImage) {
    profileImage.addEventListener("error", () => {
        const fallback = profileImage.dataset.fallback;
        if (fallback && !profileImage.src.includes(fallback)) {
            profileImage.src = fallback;
        }
    });
}

const storedTheme = localStorage.getItem("portfolio-theme");
const initialTheme = storedTheme || "light";
document.body.classList.toggle("theme-light", initialTheme === "light");

const syncThemeLabel = () => {
    if (!themeToggle) {
        return;
    }

    const isDark = !document.body.classList.contains("theme-light");
    themeToggle.setAttribute("aria-pressed", String(isDark));
    const label = themeToggle.querySelector(".toggle-label");
    if (label) {
        label.textContent = isDark ? "Dark Mode" : "Light Mode";
    }
};

syncThemeLabel();

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("theme-light");
        const nextTheme = document.body.classList.contains("theme-light") ? "light" : "dark";
        localStorage.setItem("portfolio-theme", nextTheme);
        syncThemeLabel();
    });
}

if (sidebar && sidebarToggle) {
    sidebarToggle.addEventListener("click", () => {
        const isOpen = sidebar.classList.toggle("sidebar--open");
        sidebarToggle.setAttribute("aria-expanded", String(isOpen));
    });
}
