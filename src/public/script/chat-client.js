const CORRECT_PASS = "bubududu";
let userName = "";

const loginOverlay = document.getElementById("loginOverlay");
const passInput = document.getElementById("passInput");
const usernameInput = document.getElementById("usernameInput");
const startChatBtn = document.getElementById("startChat");
const errorMsg = document.getElementById("errorMsg");
const messageBox = document.getElementById("messageBox");
const messageInput = document.getElementById("messageInput");
const chatForm = document.getElementById("chatForm");
const headerAvatar = document.getElementById("headerAvatar");

let socket;

startChatBtn.onclick = () => {
  if (passInput.value === CORRECT_PASS) {
    userName = usernameInput.value.trim();
    if (userName) {
      loginOverlay.classList.add("hidden");
      headerAvatar.innerText = userName[0];
      initChat();
    } else {
      alert("لطفاً نام خود را وارد کنید");
    }
  } else {
    errorMsg.classList.remove("hidden");
    passInput.value = "";
  }
};

function initChat() {
  const protocol = window.location.protocol === "https:" ? "wss" : "ws";
  socket = new WebSocket(`${protocol}://${window.location.host}`);

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    renderMessage(data);
  };

  chatForm.onsubmit = (e) => {
    e.preventDefault();
    const text = messageInput.value.trim();
    if (text && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({ sender: userName, text: text }));
      messageInput.value = "";
    }
  };
}

function renderMessage(data) {
  const isMe = data.sender === userName;
  const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const msgHtml = `
        <div class="flex ${isMe ? "justify-start" : "justify-end"} mb-2">
            <div class="max-w-[80%] p-3 rounded-2xl relative ${isMe ? "bg-[#2b5278] rounded-br-none text-white" : "bg-[#182533] rounded-bl-none text-white"} shadow-md">
                ${!isMe ? `<span class="block text-[10px] text-blue-400 font-bold mb-1">${data.sender}</span>` : ""}
                <p class="text-sm leading-relaxed">${data.text}</p>
                <span class="block text-[9px] opacity-50 text-left mt-1">${time}</span>
            </div>
        </div>
    `;

  messageBox.insertAdjacentHTML("beforeend", msgHtml);
  messageBox.scrollTop = messageBox.scrollHeight;
}
