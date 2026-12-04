console.log("Email Reply Assistant is running on Gmail.");

chrome.runtime.onMessage.addListener(
    (request, sender, sendResponse) => {

        // PART 1: Read the email currently open in Gmail
        if (request.action === "GET_EMAIL") {

            const messages = document.querySelectorAll(
                ".a3s.aiL"
            );

            if (messages.length === 0) {
                sendResponse({
                    success: false,
                    error: "No open email found."
                });
                return;
            }

            const visibleMessages = Array.from(messages).filter(
                element => element.getClientRects().length > 0
            );

            const currentEmail = visibleMessages.at(-1);

            if (!currentEmail) {
                sendResponse({
                    success: false,
                    error: "No visible email found."
                });
                return;
            }

            const emailText = currentEmail.innerText.trim();

            sendResponse({
                success: true,
                email: emailText
            });

            return;
        }


        // PART 2: Insert the AI-generated reply into Gmail
        if (request.action === "INSERT_REPLY") {

            const reply = request.reply;

            if (!reply || !reply.trim()) {
                sendResponse({
                    success: false,
                    error: "Reply is empty."
                });
                return;
            }

            const editors = Array.from(
                document.querySelectorAll(
                    '[contenteditable="true"][role="textbox"]'
                )
            ).filter(element =>
                element.getClientRects().length > 0
            );

            const editor = editors.at(-1);

            if (!editor) {
                sendResponse({
                    success: false,
                    error: "Open Gmail's reply box first."
                });
                return;
            }

            editor.focus();
            editor.textContent = reply;

            editor.dispatchEvent(new InputEvent("input", {
                bubbles: true,
                inputType: "insertText",
                data: reply
            }));

            sendResponse({
                success: true
            });

            return;
        }
    }
);