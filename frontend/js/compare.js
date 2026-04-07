const API = "http://localhost:5000/api";

// ===============================
// LOAD PAGE
// ===============================
window.onload = function () {
    loadFilters();   // load dropdowns
    loadCourses();   // load courses
};


// ===============================
// LOAD FILTERS (DYNAMIC)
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
        .catch(err => console.error("Category load error:", err));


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
        .catch(err => console.error("Provider load error:", err));
}


// ===============================
// LOAD COURSES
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
        .then(data => {
            console.log("Courses:", data);
            displayCourses(data);
        })
        .catch(err => console.error("Error loading courses:", err));
}


// ===============================
// DISPLAY COURSES (FIXED)
// ===============================
function displayCourses(data) {

    const container = document.getElementById("courseList"); // ✅ correct div
    container.innerHTML = "";

    if (!Array.isArray(data)) {
        container.innerHTML = "<p>Error loading courses</p>";
        return;
    }

    if (data.length === 0) {
        container.innerHTML = "<p>No courses found</p>";
        return;
    }

    data.forEach(course => {

        const div = document.createElement("div");
        div.classList.add("course-card");

        div.innerHTML = `
            <input type="checkbox" value="${course.course_id}" />

            <h3>${course.title}</h3>
            <p><strong>Provider:</strong> ${course.provider_name}</p>
            <p><strong>Level:</strong> ${course.level}</p>
            <p><strong>Rating:</strong> ${course.rating}</p>
            <p><strong>Price:</strong> ₹${course.price}</p>
        `;

        container.appendChild(div);
    });
}


// ===============================
// COMPARE
// ===============================
function compare() {

    const selected = Array.from(
        document.querySelectorAll("#courseList input[type='checkbox']:checked")
    ).map(cb => cb.value);

    if (selected.length < 2) {
        alert("Select at least 2 courses");
        return;
    }

    fetch("http://localhost:5000/api/compare", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ ids: selected })
    })
    .then(res => res.json())
    .then(data => {

        const result = document.getElementById("result");

        if (!data.length) {
            result.innerHTML = `<p class="empty-state">No data</p>`;
            return;
        }

        // HEADER ROW
        let html = `
            <h3>Comparison Result</h3>
            <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Feature</th>
                        ${data.map(c => `<th>${c.title}</th>`).join("")}
                    </tr>
                </thead>
                <tbody>
        `;

        // ROW: Provider
        html += `
            <tr>
                <td>Provider</td>
                ${data.map(c => `<td>${c.provider_name}</td>`).join("")}
            </tr>
        `;

        // ROW: Level
        html += `
            <tr>
                <td>Level</td>
                ${data.map(c => `<td>${c.level}</td>`).join("")}
            </tr>
        `;

        // ROW: Rating
        html += `
            <tr>
                <td>Rating</td>
                ${data.map(c => `<td>${c.rating}</td>`).join("")}
            </tr>
        `;

        // ROW: Price
        html += `
            <tr>
                <td>Price</td>
                ${data.map(c => `<td>₹${c.price}</td>`).join("")}
            </tr>
        `;

        html += `
                </tbody>
            </table>
            </div>
        `;

        result.innerHTML = html;
    });
}


// ===============================
// SHOW COMPARISON
// ===============================
function showComparison(courses) {

    const result = document.getElementById("result");

    result.innerHTML = `
        <h3>Comparison Result</h3>

        <table style="width:100%; border-collapse: collapse;" border="1" cellpadding="10">
            <tr>
                <th>Title</th>
                <th>Provider</th>
                <th>Level</th>
                <th>Rating</th>
                <th>Price</th>
            </tr>
    `;

    courses.forEach(c => {
        result.innerHTML += `
            <tr>
                <td>${c.title}</td>
                <td>${c.provider_name}</td>
                <td>${c.level}</td>
                <td>${c.rating}</td>
                <td>₹${c.price}</td>
            </tr>
        `;
    });

    result.innerHTML += `</table>`;
}