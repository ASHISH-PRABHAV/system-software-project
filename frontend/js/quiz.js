const API = "http://localhost:5000/api"

// change quiz id if needed
const quiz_id = 1

let questions = []
let answers = {}

fetch(API + "/quiz/questions/" + quiz_id)

    .then(res => res.json())

    .then(data => {

        questions = data

        let html = ""

        data.forEach((q, index) => {

            html += `

<div class="card">

<h3>${index + 1}. ${q.question}</h3>

<label>
<input type="radio" name="q${q.question_id}" value="1" onchange="saveAnswer(${q.question_id},1)">
${q.option1}
</label><br>

<label>
<input type="radio" name="q${q.question_id}" value="2" onchange="saveAnswer(${q.question_id},2)">
${q.option2}
</label><br>

<label>
<input type="radio" name="q${q.question_id}" value="3" onchange="saveAnswer(${q.question_id},3)">
${q.option3}
</label><br>

<label>
<input type="radio" name="q${q.question_id}" value="4" onchange="saveAnswer(${q.question_id},4)">
${q.option4}
</label>

</div>

`

        })

        document.getElementById("questions").innerHTML = html

    })

function saveAnswer(questionId, value) {

    answers[questionId] = value

}


function submitQuiz() {

    let score = 0

    questions.forEach(q => {

        if (answers[q.question_id] == q.correct_option) {

            score++

        }

    })

    let user = JSON.parse(localStorage.getItem("user"))

    fetch(API + "/quiz/submit", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            user_id: user.user_id,
            quiz_id: quiz_id,
            score: score
        })

    })

        .then(res => res.json())

        .then(data => {

            document.getElementById("score").innerHTML =

                "<h3>Your Score: " + score + " / " + questions.length + "</h3>"

        })

}