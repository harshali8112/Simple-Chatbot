const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const typingIndicator = document.getElementById('typing-indicator');

// Predefined responses
const responses = {
    "hello": "Hi there! How can I help you?",
    "how are you?": "I'm just a bot, but thanks for asking!",
    "what is your name?": "I am a simple chatbot created with HTML, CSS, and JavaScript.",
    "bye": "Goodbye! Have a great day!",
    "tell me a joke": "Why did the scarecrow win an award? Because he was outstanding in his field!",
    "what can you do?": "I can chat with you and answer simple questions!",
    "help": "I'm here to assist you. Just ask me anything!"
};

function addMessageToChatBox(message, sender) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('chat-message', sender);
    messageElement.textContent = message;
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight; // Scroll to the bottom
}

function getBotResponse(userMessage) {
    const lowerCaseMessage = userMessage.toLowerCase().trim();
    return responses[lowerCaseMessage] || "I'm sorry, I don't understand that.";
}

sendBtn.addEventListener('click', () => {
    const userMessage = userInput .value;
    if (userMessage) {
        addMessageToChatBox(userMessage, 'user');
        userInput.value = ''; // Clear input
        showTypingIndicator();
        setTimeout(() => {
            const botResponse = getBotResponse(userMessage);
            addMessageToChatBox(botResponse, 'bot');
            hideTypingIndicator();
        }, 1000); // Simulate a delay for the bot response
    }
});

// Corrected: Allow pressing 'Enter' to send a message
userInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        sendBtn.click();
    }
});

function showTypingIndicator() {
    typingIndicator.style.display = 'block';
}

function hideTypingIndicator() {
    typingIndicator.style.display = 'none';
}