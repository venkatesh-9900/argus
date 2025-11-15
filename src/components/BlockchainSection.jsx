import { useEffect } from "react";

export default function BlockchainSection() {

  useEffect(() => {
    const chatBox = document.getElementById("bcChatArea");
    if (!chatBox) return;

    const userText = "Analyze transaction 0x7f3d2a8b9c4e1f68d...";
    const aiText = `
      Analysis complete. Transaction detected on Ethereum mainnet:<br><br>
      • Value: 2.5 ETH ($4,250 USD)<br>
      • From: 0x742d...89ef<br>
      • To: 0x9f3a...12bc<br>
      • Gas Used: 21,000<br>
      • Status: Confirmed (12 blocks)<br>
      • Risk Score: Low<br><br>
      This appears to be a standard wallet-to-wallet transfer.
    `;

    function timeNow() {
      return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }

    function clearChat() {
      chatBox.innerHTML = "";
    }

    function addUserBubble() {
      const div = document.createElement("div");
      div.className = "bc-msg-user bc-animate";
      div.innerHTML = `${userText}<p class="bc-time">${timeNow()}</p>`;
      chatBox.appendChild(div);
    }

    function showTyping() {
      const div = document.createElement("div");
      div.id = "typingDots";
      div.className = "bc-typing bc-animate";
      div.innerHTML = "<span></span><span></span><span></span>";
      chatBox.appendChild(div);
    }

    function removeTyping() {
      const dots = document.getElementById("typingDots");
      if (dots) dots.remove();
    }

    function addAIBubble() {
      const div = document.createElement("div");
      div.className = "bc-msg-ai bc-animate";
      div.innerHTML = `<p>${aiText}</p><p class="bc-time">${timeNow()}</p>`;
      chatBox.appendChild(div);
    }

    function startLoop() {
      clearChat();
      addUserBubble();

      setTimeout(showTyping, 800);
      setTimeout(() => {
        removeTyping();
        addAIBubble();
      }, 3500);

      setTimeout(startLoop, 9000);
    }

    startLoop();
  }, []);

  return (
    <section className="bc-sec">
      <div className="bc-container">
        <h2 className="bc-title">Blockchain Analysis</h2>

        <div className="bc-card">
          <div className="bc-card-header">
            <h3>Transaction Analysis</h3>
            <p className="bc-subtitle">AI-powered blockchain intelligence</p>
          </div>

          <div className="bc-chat-area" id="bcChatArea"></div>

          <form
            className="bc-input-box"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="text"
              id="bcInputField"
              placeholder="Ask about transactions, addresses, or patterns..."
            />
            <button type="submit" id="bcSendBtn">
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
