
document.addEventListener("DOMContentLoaded", function () {
    const chatBox = document.getElementById("chat-content");
    const inputField = document.getElementById("user-query");
    const sendButton = document.getElementById("send-btn");

    let typingIndicatorTimeout;

    displayBotMessage(`
        <br>
        Hello! Welcome to Our Lady of Fatima University - Valenzuela Campus! <br> 
        I am Phoenix. How may I assist you today regarding our Senior High School program?<br><br> 
        
        Do you need information about:<br><br> 
        &nbsp;&nbsp;&nbsp;• Admission Requirements<br> 
        &nbsp;&nbsp;&nbsp;• Tuition Fees<br> 
        &nbsp;&nbsp;&nbsp;• Available Academic Strands<br> 
        &nbsp;&nbsp;&nbsp;• Enrollment Process<br> 
        &nbsp;&nbsp;&nbsp;• Contact Details<br> 
        &nbsp;&nbsp;&nbsp;• etc.<br><br> 
        
        Just let me know what you're looking for. I'm here to help in any way I can. ✨
        <br>
    `);
    

    sendButton.addEventListener("click", sendMessage);

    inputField.addEventListener("keypress", function (event) {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            sendMessage();
        }
    });

    function sendMessage () {
        const userMessage = inputField.value.trim();
        if (userMessage === "") return;

        displayUserMessage(userMessage);
        inputField.value = "";

        displayBotMessagePlaceholder();

        fetch("/chat", {
            method: "POST",
            body: JSON.stringify({ message: userMessage }),
            headers: { "Content-Type": "application/json" }
        })
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            clearTimeout(typingIndicatorTimeout);
            removeBotMessagePlaceholder();
            displayBotMessage(data.response);
        })
        .catch(error => {
            console.error("Error:", error);
            removeBotMessagePlaceholder(); // Remove placeholder on error too
            displayBotMessage("Sorry, an error occurred. Please try again.");
        });
    }

    function displayUserMessage(message) {
        const userDiv = document.createElement("div");
        userDiv.classList.add("user");
        userDiv.innerHTML = `<div class="user-chat">${message}</div>
                             <div class="user-icon">
                                <i class="fa-regular fa-user"></i>
                             </div>`;
        chatBox.appendChild(userDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    function displayBotMessage(message) {
        const botDiv = document.createElement("div");
        botDiv.classList.add("olfu-chat");
        botDiv.innerHTML = `<img src="static/images/olfu_logo-removebg-preview.png" alt="OLFU">
                           <div class="olfu-reply">${message}</div>`;
        chatBox.appendChild(botDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
    }


    function displayBotMessagePlaceholder() {
        const placeholderDiv = document.createElement("div");
        placeholderDiv.id = "bot-placeholder";
        placeholderDiv.classList.add("olfu-chat");
        placeholderDiv.innerHTML = `<img src="static/images/olfu_logo-removebg-preview.png" alt="OLFU">
                                   <div class="olfu-reply">
                                    <em><p id="typing-indicator">Phoenix is typing<span class="dots"></span></p></em>
                                   </div>`;
        chatBox.appendChild(placeholderDiv);
        chatBox.scrollTop = chatBox.scrollHeight;

        const dots = placeholderDiv.querySelector(".dots");
        let dotCount = 0;
        typingIndicatorTimeout = setInterval(() => {
            dots.textContent += ".";
            dotCount++;
            if (dotCount > 3) {
                dots.textContent = "";
                dotCount = 0;
            }
        }, 500);
    }

    function removeBotMessagePlaceholder() {
        const placeholder = document.getElementById("bot-placeholder");
        if (placeholder) {
            chatBox.removeChild(placeholder);
        }
        clearInterval(typingIndicatorTimeout);
    }
});