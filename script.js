const textInput = document.getElementById("textInput");

textInput.addEventListener("input", updateStats);

function convertCase(type) {
    let text = textInput.value;
    let result = "";

    switch(type) {
        case "lower":
            result = text.toLowerCase();
            break;

        case "upper":
            result = text.toUpperCase();
            break;

        case "sentence":
            result = text.toLowerCase().replace(/(^\s*\w|[\.\!\?]\s*\w)/g, c => c.toUpperCase());
            break;

        case "capitalized":
            result = text.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
            break;

        case "alternating":
            result = text.split("").map((c,i) =>
                i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()
            ).join("");
            break;

        case "title":
            result = text.toLowerCase().split(" ")
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ");
            break;

        case "inverse":
            result = text.split("").map(c =>
                c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()
            ).join("");
            break;
    }

    textInput.value = result;
    updateStats();

    // Save to backend
    fetch("/api/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ original: text, converted: result, type })
    });
}

function clearText() {
    textInput.value = "";
    updateStats();
}

function updateStats() {
    document.getElementById("charCount").innerText =
        "Characters: " + textInput.value.length;

    document.getElementById("wordCount").innerText =
        "Words: " + (textInput.value.trim() === "" ? 0 :
        textInput.value.trim().split(/\s+/).length);
}