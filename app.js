// Orange County 311 - RAI Chatbot Application

/**
 * Initialize the RAI Chatbot
 * This function will be called when the page loads
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('Orange County 311 - RAI Chatbot initialized');

    // Check if CustomGPT script should be loaded
    initializeCustomGPT();
});

/**
 * Initialize CustomGPT Integration
 * Replace the placeholder with your CustomGPT widget configuration
 */
function initializeCustomGPT() {
    // CustomGPT integration placeholder
    // To integrate CustomGPT, add your widget script here
    // Example:
    // const script = document.createElement('script');
    // script.src = 'https://your-customgpt-widget-url.js';
    // document.body.appendChild(script);
}

/**
 * Start Chat - Opens the RAI chatbot interface
 */
function startChat() {
    const container = document.getElementById('customgpt-container');

    // Check if CustomGPT is configured
    // For now, show a message that the chatbot is loading
    container.innerHTML = `
        <div class="chat-interface">
            <div class="chat-messages" id="chat-messages">
                <div class="message bot-message">
                    <div class="message-content">
                        <strong>RAI:</strong> Hello! I'm RAI, your Resident AI assistant for Orange County 311.
                        How can I help you today?
                    </div>
                </div>
            </div>
            <div class="chat-input-area">
                <input type="text" id="user-input" placeholder="Type your question here..."
                       onkeypress="handleKeyPress(event)">
                <button onclick="sendMessage()" class="send-btn">
                    <i class="fas fa-paper-plane"></i>
                </button>
            </div>
        </div>
    `;

    // Add styles for chat interface
    addChatStyles();

    // Focus on input
    document.getElementById('user-input').focus();
}

/**
 * Add dynamic styles for chat interface
 */
function addChatStyles() {
    if (document.getElementById('chat-styles')) return;

    const styles = document.createElement('style');
    styles.id = 'chat-styles';
    styles.textContent = `
        .chat-interface {
            width: 100%;
            height: 350px;
            display: flex;
            flex-direction: column;
        }

        .chat-messages {
            flex: 1;
            overflow-y: auto;
            padding: 1rem;
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .message {
            max-width: 85%;
            padding: 0.75rem 1rem;
            border-radius: 15px;
            animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .bot-message {
            background: linear-gradient(135deg, #ff6b35, #ff8c5a);
            color: white;
            align-self: flex-start;
            border-bottom-left-radius: 5px;
        }

        .user-message {
            background: #e9ecef;
            color: #333;
            align-self: flex-end;
            border-bottom-right-radius: 5px;
        }

        .chat-input-area {
            display: flex;
            gap: 0.5rem;
            padding: 1rem;
            border-top: 1px solid #eee;
        }

        #user-input {
            flex: 1;
            padding: 0.75rem 1rem;
            border: 2px solid #ddd;
            border-radius: 25px;
            font-size: 1rem;
            outline: none;
            transition: border-color 0.3s ease;
        }

        #user-input:focus {
            border-color: #ff6b35;
        }

        .send-btn {
            width: 50px;
            height: 50px;
            border: none;
            background: linear-gradient(135deg, #ff6b35, #ff8c5a);
            color: white;
            border-radius: 50%;
            cursor: pointer;
            font-size: 1.1rem;
            transition: all 0.3s ease;
        }

        .send-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 4px 15px rgba(255, 107, 53, 0.4);
        }

        .typing-indicator {
            display: flex;
            gap: 5px;
            padding: 0.5rem;
        }

        .typing-indicator span {
            width: 8px;
            height: 8px;
            background: rgba(255, 255, 255, 0.7);
            border-radius: 50%;
            animation: bounce 1.4s infinite ease-in-out;
        }

        .typing-indicator span:nth-child(1) { animation-delay: -0.32s; }
        .typing-indicator span:nth-child(2) { animation-delay: -0.16s; }

        @keyframes bounce {
            0%, 80%, 100% { transform: scale(0); }
            40% { transform: scale(1); }
        }
    `;
    document.head.appendChild(styles);
}

/**
 * Handle Enter key press in chat input
 */
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

/**
 * Send a message to the chatbot
 * This is a placeholder - integrate with CustomGPT API here
 */
function sendMessage() {
    const input = document.getElementById('user-input');
    const message = input.value.trim();

    if (!message) return;

    const messagesContainer = document.getElementById('chat-messages');

    // Add user message
    messagesContainer.innerHTML += `
        <div class="message user-message">
            <div class="message-content">${escapeHtml(message)}</div>
        </div>
    `;

    // Clear input
    input.value = '';

    // Show typing indicator
    const typingId = 'typing-' + Date.now();
    messagesContainer.innerHTML += `
        <div class="message bot-message" id="${typingId}">
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;

    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Simulate bot response (Replace with CustomGPT API call)
    setTimeout(() => {
        const typingElement = document.getElementById(typingId);
        if (typingElement) {
            typingElement.innerHTML = `
                <div class="message-content">
                    <strong>RAI:</strong> Thank you for your question! I'm currently being set up to connect
                    with Orange County's knowledge base. Soon I'll be able to help you with information about
                    county services, permits, utilities, and more. For immediate assistance, please call
                    <a href="tel:+14078363111" style="color: white; font-weight: bold;">(407) 836-3111</a>.
                </div>
            `;
        }
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1500);
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * CustomGPT Integration Function
 * Call this function with your CustomGPT configuration to enable the AI chatbot
 *
 * Example usage:
 * loadCustomGPT({
 *     apiKey: 'your-api-key',
 *     projectId: 'your-project-id',
 *     containerId: 'customgpt-container'
 * });
 */
function loadCustomGPT(config) {
    // CustomGPT integration code goes here
    // This will be replaced with actual CustomGPT widget code
    console.log('CustomGPT configuration:', config);
}
