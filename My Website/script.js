function updateWelcome() {
    const text = document.getElementById("customInput").value;
    if (text.trim() !== "") {
        document.getElementById("welcomeText").innerText = text;
    }
}
