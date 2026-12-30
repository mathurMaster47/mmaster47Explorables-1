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
