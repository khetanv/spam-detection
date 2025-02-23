document.getElementById("checkButton").addEventListener("click", async function () {
    let inputText = document.getElementById("inputText").value;
    let resultElement = document.getElementById("result");

    if (!inputText) {
        resultElement.textContent = "Please enter text or a URL.";
        resultElement.style.color = "black";
        return;
    }

    try {
        let response = await fetch("https://nice-glacier-4faaaf110eb04d14ac26b47d0a782e61.azurewebsites.net/check", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: inputText })
        });

        let data = await response.json();

        if (data.spamProbability !== undefined) {
            let probability = data.spamProbability; // Use the integer value directly

            if (probability > 50) {
                resultElement.textContent = `We are ${probability}% sure that this is spam.`;
                resultElement.style.color = "red";
            } else {
                resultElement.textContent = `We are ${probability}% sure that this is NOT spam.`;
                resultElement.style.color = "green";
            }
        } else {
            resultElement.textContent = "Error: Unexpected response from server.";
            resultElement.style.color = "black";
        }
    } catch (error) {
        console.error("Error checking spam:", error);
        resultElement.textContent = "Error checking spam. Please try again.";
        resultElement.style.color = "black";
    }
});
