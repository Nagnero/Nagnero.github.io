const SIDEBAR_TEMPLATE = `
            <div class="sidebar__profile">
                <div class="avatar-frame">
                    <img
                        id="profileImage"
                        src="assets/images/profile.jpg"
                        data-fallback="assets/images/profile-placeholder.svg"
                        alt="Sunwoo Yeon profile photo"
                    >
                </div>
                <div class="sidebar__profile-copy">
                    <h1>Sunwoo Yeon</h1>
                    <p class="sidebar__headline">M.S. Student</p>
                </div>
                <div class="sidebar__meta" aria-label="Profile summary">
                    <div class="sidebar__meta-item">
                        <span class="sidebar__meta-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zm0 2.27L18.74 9 12 12.73 5.26 9 12 5.27zM6 14v2.5C6 18.43 8.69 20 12 20s6-1.57 6-3.5V14l-6 3.27L6 14z"/></svg>
                        </span>
                        <span>Computer Engineering</span>
                    </div>
                    <div class="sidebar__meta-item">
                        <span class="sidebar__meta-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24"><path d="M12 2 3 6v2h18V6l-9-4zm-7 8v8H3v2h18v-2h-2v-8h-2v8h-3v-8h-2v8H9v-8H7zm12 0v8H5v-8h12z"/></svg>
                        </span>
                        <span>Kwangwoon University</span>
                    </div>
                    <div class="sidebar__meta-item">
                        <span class="sidebar__meta-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.04 6.02 11.88 6.28 12.17a1 1 0 0 0 1.44 0C12.98 20.88 19 14.04 19 9a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5z"/></svg>
                        </span>
                        <span>Seoul, South Korea</span>
                    </div>
                </div>
            </div>

            <div class="sidebar__social">
                <a href="https://github.com/Nagnero" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.42-4.04-1.42a3.19 3.19 0 0 0-1.34-1.76c-1.1-.75.08-.73.08-.73a2.52 2.52 0 0 1 1.84 1.24 2.57 2.57 0 0 0 3.51 1 2.57 2.57 0 0 1 .77-1.61c-2.67-.3-5.47-1.34-5.47-5.95a4.66 4.66 0 0 1 1.24-3.23 4.32 4.32 0 0 1 .12-3.18s1-.32 3.3 1.23a11.38 11.38 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23a4.32 4.32 0 0 1 .12 3.18 4.65 4.65 0 0 1 1.24 3.23c0 4.62-2.8 5.64-5.48 5.94a2.88 2.88 0 0 1 .82 2.23v3.3c0 .32.22.7.83.58A12 12 0 0 0 12 .5z"/></svg>
                </a>
                <a href="https://www.linkedin.com/in/sunwoo-yeon/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5A2.48 2.48 0 1 0 5 8.46 2.48 2.48 0 0 0 4.98 3.5zM3 9h4v12H3zm7 0h3.83v1.71h.05A4.2 4.2 0 0 1 17.66 8c4 0 4.74 2.63 4.74 6.05V21h-4v-6.16c0-1.47-.03-3.36-2.05-3.36s-2.36 1.6-2.36 3.25V21h-4z"/></svg>
                </a>
                <a href="https://scholar.google.com/citations?user=vTkGUPUAAAAJ" target="_blank" rel="noreferrer" aria-label="Google Scholar" title="Google Scholar">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.242 13.769 0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"/></svg>
                </a>
                <a href="https://bcml.kw.ac.kr/" target="_blank" rel="noreferrer" aria-label="Lab" title="Lab">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 2v2l.01.01L10 10.59 4.69 19.8A1.5 1.5 0 0 0 6 22h12a1.5 1.5 0 0 0 1.3-2.2L14 10.59V4h.01V2zm2 8.53 4.29 7.47H7.71z"/></svg>
                </a>
                <a href="mailto:davidyeon123@naver.com" aria-label="Email" title="davidyeon123@naver.com">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 2v.4l8 5 8-5V6H4zm16 2.75-7.47 4.67a1 1 0 0 1-1.06 0L4 8.75V18h16V8.75z"/></svg>
                </a>
            </div>

            <nav class="menu" aria-label="Portfolio navigation">
                <a class="menu__item" data-nav="about" href="about.html">
                    <span class="menu__icon">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5z"/></svg>
                    </span>
                    <span>About Me</span>
                </a>
                <a class="menu__item" data-nav="publications" href="publications.html">
                    <span class="menu__icon">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2V5a2 2 0 0 1 2-2zm0 4v2h10V7zm0 4v2h10v-2z"/></svg>
                    </span>
                    <span>Publications</span>
                </a>
                <a class="menu__item" data-nav="projects" href="projects.html">
                    <span class="menu__icon">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.7 16.7 4 12l4.7-4.7L10.1 8.7 6.8 12l3.3 3.3zm6.6 0-1.4-1.4 3.3-3.3-3.3-3.3 1.4-1.4L20 12zm-6.1 2.1L12 5h2l-2.8 13.8z"/></svg>
                    </span>
                    <span>Projects</span>
                </a>
            </nav>

            <div class="sidebar__footer">
                <button class="mode-toggle" id="themeToggle" type="button" aria-pressed="true">
                    <span class="toggle-dot"></span>
                    <span class="toggle-label">Dark Mode</span>
                </button>
            </div>
`;

function renderSidebar() {
    const host = document.getElementById("sidebar");
    if (!host) return;
    host.innerHTML = SIDEBAR_TEMPLATE;
    const activePage = document.body.dataset.page;
    if (activePage) {
        const link = host.querySelector(`[data-nav="${activePage}"]`);
        if (link) link.classList.add("is-active");
    }
}

renderSidebar();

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
document.documentElement.classList.toggle("theme-light", initialTheme === "light");

const syncThemeLabel = () => {
    if (!themeToggle) {
        return;
    }

    const isDark = !document.documentElement.classList.contains("theme-light");
    themeToggle.setAttribute("aria-pressed", String(isDark));
    const label = themeToggle.querySelector(".toggle-label");
    if (label) {
        label.textContent = isDark ? "Light Mode" : "Dark Mode";
    }
};

syncThemeLabel();

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.documentElement.classList.toggle("theme-light");
        const nextTheme = document.documentElement.classList.contains("theme-light") ? "light" : "dark";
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
