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
