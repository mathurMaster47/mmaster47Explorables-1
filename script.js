function vote(answer) {
    const yesButton = document.getElementById("ye")
    const noButton = document.getElementById("no")
    const selectedButton = answer === "yes" ? yesButton : noButton
    const otherButton = answer === "yes" ? noButton : yesButton

    selectedButton.textContent = `You Selected ${answer === "yes" ? "Yes" : "No"}`
    selectedButton.style.backgroundColor = answer === "yes" ? "darkgreen" : "red"
    selectedButton.disabled = true
    otherButton.hidden = true
    document.getElementById("redoButton").hidden = false
    localStorage.setItem("countryRiseVote", answer)
    console.log(answer)

}

function redo() {
    location.reload()
    console.log("Redo")
}

const voteReview = document.getElementById("vote-review")

if (voteReview) {
    const savedVote = localStorage.getItem("countryRiseVote")
    const reviewMessage = document.getElementById("vote-review-message")

    if (savedVote === "yes" || savedVote === "no") {
        reviewMessage.textContent =
            `At the start, you voted ${savedVote.toUpperCase()}. Has your opinion changed since then?`
    } else {
        reviewMessage.textContent =
            "You didn't record an opening vote. Has your opinion changed after the presentation?"
    }

    voteReview.querySelectorAll("[data-mind-changed]").forEach((button) => {
        button.addEventListener("click", () => {
            const changed = button.dataset.mindChanged
            localStorage.setItem("countryRiseMindChanged", changed)
            document.getElementById("mind-change-result").textContent =
                changed === "yes"
                    ? "Thanks for sharing—your opinion changed!"
                    : "Thanks for sharing—you still hold your original opinion."
            voteReview.querySelectorAll("[data-mind-changed]").forEach((choice) => {
                choice.disabled = true
            })
            const finishButton = document.getElementById("finish-button")
            if (finishButton) finishButton.hidden = false
        })
    })
}

function skipQuiz() {
    const quizForm = document.getElementById("quiz-form")
    if (quizForm) quizForm.hidden = true

    if (voteReview) {
        voteReview.hidden = false
        voteReview.scrollIntoView({ behavior: "smooth", block: "center" })
    }
}

const quizForm = document.getElementById("quiz-form")

if (quizForm) {
    quizForm.addEventListener("submit", (event) => {
        event.preventDefault()
        const answers = { q1: "b", q2: "a", q3: "b", q4: "a", q5: "a", q6: "a", q7: "c" }
        let score = 0

        Object.entries(answers).forEach(([question, answer]) => {
            if (quizForm.querySelector(`input[name="${question}"]:checked`)?.value === answer) {
                score++
            }
        })

        const result = document.getElementById("quiz-result")
        result.textContent = `You got ${score} out of ${Object.keys(answers).length} correct!`
    })
}

document.querySelectorAll(".timeline-event").forEach((event) => {
    event.addEventListener("click", () => {
        document.querySelectorAll(".timeline-event").forEach((item) => {
            item.setAttribute("aria-pressed", "false")
        })
        event.setAttribute("aria-pressed", "true")
        const details = document.getElementById("timeline-details")
        details.innerHTML =
            `<h2>${event.dataset.title}</h2><p><strong>${event.dataset.date}</strong></p><p>${event.dataset.details}</p>`
        details.scrollIntoView({ behavior: "smooth", block: "center" })
    })
})
