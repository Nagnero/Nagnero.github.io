const profileImages = document.querySelectorAll("img[data-fallback]");

profileImages.forEach((image) => {
    image.addEventListener("error", () => {
        const fallback = image.dataset.fallback;
        if (fallback && !image.src.includes(fallback)) {
            image.src = fallback;
        }
    });
});

const filterGroups = document.querySelectorAll("[data-filter-group]");

filterGroups.forEach((group) => {
    const buttons = Array.from(group.querySelectorAll("[data-filter]"));
    const targetSelector = group.dataset.target;

    if (!targetSelector || buttons.length === 0) {
        return;
    }

    const cards = Array.from(document.querySelectorAll(targetSelector));

    const applyFilter = (filterValue) => {
        buttons.forEach((button) => {
            const isActive = button.dataset.filter === filterValue;
            button.classList.toggle("is-active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });

        cards.forEach((card) => {
            const categories = (card.dataset.categories || "")
                .split(/\s+/)
                .filter(Boolean);
            const shouldShow = filterValue === "all" || categories.includes(filterValue);
            card.hidden = !shouldShow;
        });
    };

    const initialFilter =
        buttons.find((button) => button.classList.contains("is-active"))?.dataset.filter || "all";

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            applyFilter(button.dataset.filter || "all");
        });
    });

    applyFilter(initialFilter);
});
