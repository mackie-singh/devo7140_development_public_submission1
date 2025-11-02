document.addEventListener("DOMContentLoaded", () => {
    const chatListView = document.querySelector(".chat-list-view");
    const chatWindowView = document.querySelector(".chat-window-view");
    const backBtn = document.querySelector(".back-btn");
    const chats = document.querySelectorAll(".chat");
    const chatHeaderImg = chatWindowView.querySelector(".chat-header img");
    const chatHeaderName = chatWindowView.querySelector(".chat-header h2");
    const messagesContainer = document.getElementById("messages");
    const form = document.getElementById("messageForm");
    const input = document.getElementById("messageText");
    const creatorNames = {
        "@ArtByAnna": "Anna Smith",
        "@BeatsByBen": "Ben Johnson",
        "@CamTheCreator": "Cam Lee",
    };

    // Default view for mobile
    chatListView.classList.add("active");

    // Example fake chat histories (for demo)
    const chatHistories = {
        "@ArtByAnna": [
            {
                type: "received",
                text: "Hey there! Excited to see your new art!",
            },
            {
                type: "sent",
                text: "Thanks Anna! Working on something special 😊",
            },
        ],
        "@BeatsByBen": [
            { type: "received", text: "Hey, how’s your project?" },
            {
                type: "sent",
                text: "It’s going great! Mixing the final track now 🔊",
            },
        ],
        "@CamTheCreator": [
            { type: "received", text: "Let’s collaborate soon!" },
            {
                type: "sent",
                text: "Absolutely! I’ll send you my concept later today.",
            },
        ],
    };

    let currentChatUser = null;

    // Function to load chat messages
    function loadChat(user, avatarSrc) {
        currentChatUser = user;

        // Update header
        chatHeaderImg.src = avatarSrc;
        chatHeaderName.textContent = creatorNames[user] || user;

        // Clear and populate messages
        messagesContainer.innerHTML = "";

        const history = chatHistories[user] || [];
        history.forEach((msg) => {
            const div = document.createElement("div");
            div.classList.add("message", msg.type);
            div.textContent = msg.text;
            messagesContainer.appendChild(div);
        });

        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        // Accessibility: update ARIA attributes
        chatListView.setAttribute("aria-hidden", "true");
        chatWindowView.setAttribute("aria-hidden", "false");

        // Focus the message input when chat opens
        input.focus();
    }

    // When a chat is clicked → open that conversation
    chats.forEach((chat) => {
        chat.addEventListener("click", () => {
            const user = chat.dataset.user;
            const avatarSrc = chat.querySelector("img").src;

            // Highlight active chat
            chats.forEach((c) => c.classList.remove("active"));
            chat.classList.add("active");

            // Load that chat
            loadChat(user, avatarSrc);

            // Mobile: switch views
            if (window.innerWidth <= 768) {
                chatListView.classList.remove("active");
                chatWindowView.classList.add("active");
            }

            // Accessibility: move focus to chat header for screen readers
            chatHeaderName.setAttribute("tabindex", "-1");
            chatHeaderName.focus();
        });
    });

    // Back button → return to chat list (mobile)
    backBtn.addEventListener("click", () => {
        chatWindowView.classList.remove("active");
        chatListView.classList.add("active");

        // Accessibility: update ARIA visibility
        chatWindowView.setAttribute("aria-hidden", "true");
        chatListView.setAttribute("aria-hidden", "false");

        // Move focus back to chat list heading
        const chatListHeading = chatListView.querySelector("h2");
        chatListHeading.setAttribute("tabindex", "-1");
        chatListHeading.focus();
    });

    // Handle sending messages
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text || !currentChatUser) return;

        const msg = document.createElement("div");
        msg.classList.add("message", "sent");
        msg.textContent = text;
        messagesContainer.appendChild(msg);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        // Save message to "history"
        chatHistories[currentChatUser] = chatHistories[currentChatUser] || [];
        chatHistories[currentChatUser].push({ type: "sent", text });

        input.value = "";

        // Fake reply
        setTimeout(() => {
            const reply = document.createElement("div");
            reply.classList.add("message", "received");
            reply.textContent = "Got it! 😊";
            messagesContainer.appendChild(reply);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;

            chatHistories[currentChatUser].push({
                type: "received",
                text: "Got it! 😊",
            });
        }, 1000);
    });

    // Initial ARIA setup
    chatWindowView.setAttribute("aria-hidden", "true");
    chatListView.setAttribute("aria-hidden", "false");

    // ✅ Automatically load the first chat on page load (desktop or tablet)
    const firstChat = chats[0];
    if (firstChat) {
        const firstUser = firstChat.dataset.user;
        const firstAvatar = firstChat.querySelector("img").src;

        // Highlight first chat as active
        firstChat.classList.add("active");

        // Load their chat content
        loadChat(firstUser, firstAvatar);

        // Keep correct ARIA state for desktop (both visible)
        if (window.innerWidth > 768) {
            chatWindowView.setAttribute("aria-hidden", "false");
            chatListView.setAttribute("aria-hidden", "false");
        }
    }
});
