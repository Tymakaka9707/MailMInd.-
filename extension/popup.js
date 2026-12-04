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

async function loadEmailFromGmail() {

    // Find the browser tab the user is viewing.
    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    // Only attempt to read emails on Gmail.
    if (!tab || !tab.url?.startsWith("https://mail.google.com/")) {
        return;
    }

    // Ask content.js to read the open email.
    try {
        const response = await chrome.tabs.sendMessage(
            tab.id,
            { action: "GET_EMAIL" }
        );

        if (response && response.success) {

            // Put the email into our existing text box.
            emailText.value = response.email;

            status.textContent =
                "Email loaded from Gmail successfully!";

        } else {
            status.textContent =
                response?.error || "No open email found.";
        }

    } catch (error) {
        console.error(error);

        status.textContent =
            "Could not read Gmail. Try refreshing the page.";
    }
}

// Automatically run when the extension popup opens.
loadEmailFromGmail();
const insertReplyButton =
    document.getElementById("insertReplyButton");

insertReplyButton.addEventListener("click", async () => {

    const reply = replyText.value.trim();

    if (!reply) {
        status.textContent = "Generate a reply first.";
        return;
    }

    try {
        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        if (!tab?.url?.startsWith("https://mail.google.com/")) {
            status.textContent = "Please open Gmail first.";
            return;
        }

        const response = await chrome.tabs.sendMessage(
            tab.id,
            {
                action: "INSERT_REPLY",
                reply: reply
            }
        );

        status.textContent = response?.success
            ? "Reply inserted into Gmail!"
            : response?.error || "Could not insert reply.";

    } catch (error) {
        console.error(error);
        status.textContent = "Could not communicate with Gmail.";
    }

});