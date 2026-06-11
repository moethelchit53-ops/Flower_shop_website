let firstMessageSent = false;

function sendMessage() {
    const input = document.getElementById('clientMessage');
    const messageText = input.value.trim();

    if (messageText === "") {
        return;
    }

    displayMessage(messageText, 'client');
    input.value = '';

    if (!firstMessageSent) {
        firstMessageSent = true;

        setTimeout(() => {
            const ownerResponse =
                "Welcome to our flower shop! How can we assist you today?";
            displayMessage(ownerResponse, 'owner');
        }, 1000);
    }
}

function displayMessage(message, sender) {
    const chatContainer = document.getElementById('chatContainer');

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    messageDiv.textContent = message;

    chatContainer.appendChild(messageDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}