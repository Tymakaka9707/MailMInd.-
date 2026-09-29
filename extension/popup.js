const emailText = document.getElementById("emailText");
const replyText = document.getElementById("replyText");
const draftButton = document.getElementById("draftButton");
const status = document.getElementById("status");
const privacyMode = document.getElementById("privacyMode");
const tone = document.getElementById("tone");

draftButton.addEventListener("click", async function() {

    const email = emailText.value.trim();

    if (email === "") {
        status.textContent = "Please enter an email first.";
        return;
    }

    status.textContent = "Sending email to backend...";
    draftButton.disabled = true;

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/generate-reply",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email_text: email,
                    privacy_mode: privacyMode.checked,
                    tone: tone.value
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error("Backend request failed.");
        }

        replyText.value = data.reply;

        status.textContent = "Reply generated successfully!";

    } catch (error) {

        status.textContent =
            "Could not connect to the backend.";

        console.error(error);

    } finally {

        draftButton.disabled = false;

    }

});