const API = "http://localhost:5000/api"

// ===============================
// LOAD ANALYTICS
// ===============================

fetch(API + "/admin/analytics")

    .then(res => res.json())

    .then(data => {

        let html = `
<div class="dashboard">

<div class="card">
<h3>Total Users</h3>
<p>${data.users}</p>
</div>

<div class="card">
<h3>Total Courses</h3>
<p>${data.courses}</p>
</div>

<div class="card">
<h3>Total Quiz Attempts</h3>
<p>${data.quiz_attempts}</p>
</div>

</div>
`
        document.getElementById("analytics").innerHTML = html

    })

    .catch(err => {
        console.log("Analytics error:", err)
    })