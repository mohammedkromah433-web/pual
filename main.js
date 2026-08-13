document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("jobSearch");

    if (!searchInput) return;

    searchInput.addEventListener("input", function () {
        const query = this.value.toLowerCase().trim();
        const jobCards = document.querySelectorAll(".job-card");

        jobCards.forEach(card => {
            const searchData = card.getAttribute("data-search") || "";
            if (searchData.includes(query) || query === "") {
                card.style.display = "";          // show
            } else {
                card.style.display = "none";      // hide
            }
        });
    });
});




document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("categorySearch");
    const searchBtn = document.getElementById("searchBtn");

    if (!searchInput) return;

    function filterCategories() {
        const query = searchInput.value.toLowerCase().trim();
        const items = document.querySelectorAll(".category-item");

        items.forEach(item => {
            const searchData = item.getAttribute("data-search") || "";
            if (searchData.includes(query) || query === "") {
                item.style.display = "";
            } else {
                item.style.display = "none";
            }
        });
    }

    // Live search while typing
    searchInput.addEventListener("input", filterCategories);

    // Filter when clicking the Search button
    if (searchBtn) {
        searchBtn.addEventListener("click", filterCategories);
    }

    // Press Enter to search
    searchInput.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            filterCategories();
        }
    });
});