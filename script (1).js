const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const categoryFilter = document.getElementById("categoryFilter");
const locationFilter = document.getElementById("locationFilter");

function filterJobs() {

    const keyword = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const location = locationFilter.value;

    const jobs = document.querySelectorAll(".job-card");

    jobs.forEach(job => {

        const title = job.querySelector(".job-title").textContent.toLowerCase();
        const company = job.querySelector(".company-name").textContent.toLowerCase();
        const place = job.querySelector(".job-location").textContent.toLowerCase();

        const jobCategory = job.dataset.category;
        const jobLocation = job.dataset.location;

        const keywordMatch =
            title.includes(keyword) ||
            company.includes(keyword) ||
            place.includes(keyword);

        const categoryMatch =
            category === "all" || jobCategory === category;

        const locationMatch =
            location === "all" ||
            jobLocation.toLowerCase() === location.toLowerCase();

        if (keywordMatch && categoryMatch && locationMatch) {
            job.style.display = "";
        } else {
            job.style.display = "none";
        }

    });

}

searchBtn.addEventListener("click", filterJobs);

searchInput.addEventListener("keyup", function (e) {
    if (e.key === "Enter") {
        filterJobs();
    }
});

categoryFilter.addEventListener("change", filterJobs);
locationFilter.addEventListener("change", filterJobs);