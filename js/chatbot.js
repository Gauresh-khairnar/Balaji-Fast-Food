/* ==========================================================================
   Balaji Fast Food - Interactive AI Chatbot System
   ========================================================================== */

const CHAT_RESPONSES = {
    greetings: [
        "Hello! Welcome to Balaji Fast Food 🍔. How can I assist you today? You can ask me about our menu, timings, location, or recommended dishes!",
        "Hi there! Hungry? I can help you find the best food options at Balaji Fast Food! What would you like to know?"
    ],
    timings: "🕒 We are open every day from **11:30 AM to 11:00 PM**.",
    location: "📍 We are located at:\n**Balaji Fast Food, Paradise Apartment, Sector 3, Nerul, Navi Mumbai - 400706.**\nYou can view our location on the map in the footer!",
    contact: "📞 Call us at **+91 99200 99200** or click the floating WhatsApp button on the bottom left to order directly!",
    delivery: "🚚 Yes, we offer home delivery to nearby areas in Nerul! Standard delivery time is 30-45 minutes. Minimum order is ₹200.",
    menu: "📖 We serve a variety of premium fast foods: Garlic Breads, Pizzas, Sandwiches, Fries, Dosas, Chinese, Starters, and Pastas! You can check our detailed pricing on our [Menu Page](menu.html).",
    best_pizza: "🍕 Highly Recommended Pizzas:\n- **Balaji Special Pizza** (₹240) - Veggies, paneer, olives, sweet corn & cheese burst!\n- **Paneer Tikka Pizza** (₹210) - Tangy tandoori paneer & onions.",
    best_dosa: "🫓 Our Best Selling Dosas:\n- **Jini Dosa** (₹130) - Mumbai street style cheese rolled dosa.\n- **Balaji Special Masala Dosa** (₹140) - Loaded paneer and cheese.\n- **Manchurian Dosa** (₹130) - Indo-Chinese style with hot Manchurian balls.",
    default: "💬 I'm not sure if I understand. You can click on the quick questions below or ask about: **menu, timing, location, contact, or best dishes**!"
};

document.addEventListener("DOMContentLoaded", () => {
    const chatbotToggle = document.getElementById("chatbot-toggle");
    const chatContainer = document.getElementById("chat-container");
    const chatCloseBtn = document.getElementById("chat-close-btn");
    const chatMessages = document.getElementById("chat-messages");
    const chatInput = document.getElementById("chat-input");
    const chatSendBtn = document.getElementById("chat-send-btn");

    if (!chatContainer) return;

    // Toggle Chat visibility
    chatbotToggle.addEventListener("click", () => {
        chatContainer.classList.toggle("active");
        // Hide badge if visible
        const badge = chatbotToggle.querySelector(".chat-badge");
        if (badge) badge.style.display = "none";
        
        // Auto scroll to bottom
        scrollToBottom();
    });

    chatCloseBtn.addEventListener("click", () => {
        chatContainer.classList.remove("active");
    });

    // Send Message on Enter
    chatInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            handleSendMessage();
        }
    });

    chatSendBtn.addEventListener("click", handleSendMessage);

    // Initial Greetings
    setTimeout(() => {
        appendBotMessage(CHAT_RESPONSES.greetings[0]);
    }, 1000);

    function handleSendMessage() {
        const text = chatInput.value.trim();
        if (!text) return;

        // Append User Message
        appendUserMessage(text);
        chatInput.value = "";

        // Show typing indicator
        const typingIndicator = appendTypingIndicator();
        scrollToBottom();

        // Process Reply with delay
        setTimeout(() => {
            removeTypingIndicator(typingIndicator);
            const reply = getResponse(text);
            appendBotMessage(reply);
            scrollToBottom();
        }, 1200);
    }

    function getResponse(text) {
        const query = text.toLowerCase();
        
        if (query.includes("time") || query.includes("hour") || query.includes("open")) {
            return CHAT_RESPONSES.timings;
        }
        if (query.includes("location") || query.includes("address") || query.includes("where") || query.includes("map")) {
            return CHAT_RESPONSES.location;
        }
        if (query.includes("contact") || query.includes("phone") || query.includes("number") || query.includes("call")) {
            return CHAT_RESPONSES.contact;
        }
        if (query.includes("delivery") || query.includes("home delivery") || query.includes("order")) {
            return CHAT_RESPONSES.delivery;
        }
        if (query.includes("menu") || query.includes("card") || query.includes("price") || query.includes("item")) {
            return CHAT_RESPONSES.menu;
        }
        if (query.includes("pizza")) {
            return CHAT_RESPONSES.best_pizza;
        }
        if (query.includes("dosa")) {
            return CHAT_RESPONSES.best_dosa;
        }
        if (query.includes("hello") || query.includes("hi") || query.includes("hey")) {
            return CHAT_RESPONSES.greetings[Math.floor(Math.random() * CHAT_RESPONSES.greetings.length)];
        }
        return CHAT_RESPONSES.default;
    }

    function appendUserMessage(text) {
        const msgDiv = document.createElement("div");
        msgDiv.className = "chat-message user";
        msgDiv.textContent = text;
        chatMessages.appendChild(msgDiv);
    }

    function appendBotMessage(text) {
        const msgDiv = document.createElement("div");
        msgDiv.className = "chat-message bot";
        
        // Convert simple markdown-like elements (bold, links) to HTML
        let formattedText = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" style="color:var(--secondary); text-decoration:underline;">$1</a>')
            .replace(/\n/g, '<br>');

        msgDiv.innerHTML = formattedText;
        chatMessages.appendChild(msgDiv);
    }

    function appendTypingIndicator() {
        const msgDiv = document.createElement("div");
        msgDiv.className = "chat-message bot typing-msg";
        msgDiv.innerHTML = `
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;
        chatMessages.appendChild(msgDiv);
        return msgDiv;
    }

    function removeTypingIndicator(el) {
        if (el && el.parentNode) {
            el.parentNode.removeChild(el);
        }
    }

    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Set listener for suggestion buttons
    window.handleSuggestion = function(type) {
        // Append user choice
        let questionText = "";
        switch (type) {
            case 'timing': questionText = "What is your timing?"; break;
            case 'menu': questionText = "Show menu"; break;
            case 'pizza': questionText = "Best pizza?"; break;
            case 'dosa': questionText = "Best dosa?"; break;
            case 'location': questionText = "Location?"; break;
            case 'delivery': questionText = "Home delivery available?"; break;
        }
        appendUserMessage(questionText);
        
        // Show typing indicator
        const typingIndicator = appendTypingIndicator();
        scrollToBottom();

        // Process Reply
        setTimeout(() => {
            removeTypingIndicator(typingIndicator);
            let reply = "";
            switch (type) {
                case 'timing': reply = CHAT_RESPONSES.timings; break;
                case 'menu': reply = CHAT_RESPONSES.menu; break;
                case 'pizza': reply = CHAT_RESPONSES.best_pizza; break;
                case 'dosa': reply = CHAT_RESPONSES.best_dosa; break;
                case 'location': reply = CHAT_RESPONSES.location; break;
                case 'delivery': reply = CHAT_RESPONSES.delivery; break;
            }
            appendBotMessage(reply);
            scrollToBottom();
        }, 800);
    };
});
