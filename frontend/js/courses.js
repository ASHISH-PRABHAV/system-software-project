const API = "http://localhost:5000/api";

const coursesContainer = document.getElementById("courses");


// ===============================
// LOAD PAGE (same as compare.js)
// ===============================
window.onload = function () {
    loadFilters();   // 🔥 important
    loadCourses();   // initial load
};


// ===============================
// LOAD FILTERS (FROM compare.js)
// ===============================
function loadFilters() {

    // Categories
    fetch(`${API}/categories`)
        .then(res => res.json())
        .then(data => {
            const categorySelect = document.getElementById("categoryFilter");

            categorySelect.innerHTML = `<option value="">All</option>`;

            data.forEach(cat => {
                const option = document.createElement("option");
                option.value = cat.category_id;
                option.textContent = cat.category_name;
                categorySelect.appendChild(option);
            });
        })
        .catch(err => console.error("Category error:", err));


    // Providers
    fetch(`${API}/providers`)
        .then(res => res.json())
        .then(data => {
            const providerSelect = document.getElementById("providerFilter");

            providerSelect.innerHTML = `<option value="">All</option>`;

            data.forEach(prov => {
                const option = document.createElement("option");
                option.value = prov.provider_id;
                option.textContent = prov.provider_name;
                providerSelect.appendChild(option);
            });
        })
        .catch(err => console.error("Provider error:", err));
}


// ===============================
// LOAD COURSES (FILTER LOGIC FIXED)
// ===============================
function loadCourses() {

    let category = document.getElementById("categoryFilter")?.value || "";
    let provider = document.getElementById("providerFilter")?.value || "";

    let params = [];

    if (category) params.push(`category_id=${category}`);
    if (provider) params.push(`provider_id=${provider}`);

    let url = `${API}/courses`;

    if (params.length > 0) {
        url += "?" + params.join("&");
    }

    console.log("Fetching:", url);

    fetch(url)
        .then(res => res.json())
        .then(data => displayCourses(data))
        .catch(err => {
            console.error(err);
            coursesContainer.innerHTML = `<p class="empty-state">Error loading courses</p>`;
        });
}


// ===============================
// DISPLAY COURSES (UNCHANGED UI)
// ===============================
function displayCourses(courses) {

    if (!courses || courses.length === 0) {
        coursesContainer.innerHTML = `<p class="empty-state">No courses found</p>`;
        return;
    }

    coursesContainer.innerHTML = courses.map(c => `
        <div class="course-card">

            <h3>${c.title}</h3>

            <p>${c.description || "No description available"}</p>

            <div class="course-meta">
                <span class="price">₹ ${c.price || 0}</span>
                <span class="rating">⭐ ${c.rating || "N/A"}</span>
                <span class="level">${c.level || "General"}</span>
            </div>

            <div class="btn-group">
                <button class="view-btn"
                    onclick="viewCourse('${c.course_url}')">
                    View Course
                </button>

                <button class="add-btn"
                    onclick="addToMyCourses(${c.course_id})">
                    Add to My Courses
                </button>
            </div>

        </div>
    `).join('');
}


// ===============================
// FILTER BUTTON (SAME LOGIC)
// ===============================
function filterCourses() {
    loadCourses();
}


// ===============================
// VIEW COURSE
// ===============================
function viewCourse(url) {
    if (url && url !== "null") {
        window.open(url, "_blank");
    } else {
        alert("Course link not available");
    }
}


// ===============================
// ADD TO MY COURSES
// ===============================
function addToMyCourses(courseId) {

    fetch(`${API}/user-courses`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            user_id: 1,
            course_id: courseId
        })
    })
    .then(res => res.json())
    .then(() => {
        alert("Added to Dashboard ✅");
        window.location.href = "dashboard.html";
    })
    .catch(err => console.error(err));
}


// ===============================
// GLOBAL FUNCTIONS
// ===============================
window.viewCourse = viewCourse;
window.addToMyCourses = addToMyCourses;
window.filterCourses = filterCourses;