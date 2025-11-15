import { useEffect } from "react";

export default function usePageInteractions() { // Note: Consider breaking this into smaller, more focused hooks.
  useEffect(() => {
    // ==================== MOBILE MENU FUNCTIONALITY ====================
    const hamburgerInput = document.querySelector(".hamburger input");
    const mobileMenu = document.getElementById("mobileMenu");
    const closeBtn = document.getElementById("menuCloseBtn");
    const menuLinks = mobileMenu ? mobileMenu.querySelectorAll("a") : [];

    // --- Menu Handlers ---
    function openMenu() {
      if (!mobileMenu) return;

      mobileMenu.classList.add("active");
      document.body.style.overflow = "hidden";

      menuLinks.forEach((link, i) => {
        link.style.opacity = "0";
        link.style.transform = "translateX(32px)";

        setTimeout(() => {
          link.style.opacity = "1";
          link.style.transform = "translateX(0)";
          link.style.transition = "0.45s ease";
        }, i * 90);
      });
    }

    function closeMenu() {
      if (!mobileMenu) return;

      mobileMenu.classList.remove("active");
      document.body.style.overflow = "";

      if (hamburgerInput) {
        hamburgerInput.checked = false;
      }
    }

    // --- Menu Event Listeners ---
    const handleHamburgerChange = (e) => {
      e.target.checked ? openMenu() : closeMenu();
    };

    const handleCloseBtnClick = (e) => {
      e.stopPropagation();
      closeMenu();
    };

    const handleOutsideClick = (e) => {
      if (!mobileMenu) return;
      const hamburger = document.querySelector(".hamburger");
      // Ensure hamburger exists before checking `contains`
      if (!hamburger) return;
      if (
        mobileMenu.classList.contains("active") &&
        !mobileMenu.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        closeMenu();
      }
    };

    if (hamburgerInput) {
      hamburgerInput.addEventListener("change", handleHamburgerChange);
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", handleCloseBtnClick);
    }
    menuLinks.forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("click", handleOutsideClick);

    // ==================== BACKGROUND VIDEO ADJUSTMENT ====================
    function adjustVideoSize() {
      const video = document.getElementById("bg-video");
      if (!video) return;

      const viewportWidth = window.innerWidth;

      if (viewportWidth <= 768) {
        video.style.minWidth = "100%";
        video.style.minHeight = "100%";
      } else if (viewportWidth <= 1024) {
        video.style.minWidth = "100%";
        video.style.minHeight = "100%";
      } else {
        video.style.minWidth = "100%";
        video.style.minHeight = "100%";
      }
    }

    adjustVideoSize();
    window.addEventListener("resize", adjustVideoSize);
    window.addEventListener("orientationchange", adjustVideoSize);

    // ==================== BLOCKCHAIN ANALYSIS LOOP ====================
    let analysisLoopTimerId; // To keep track of the main loop timer
    let typingTimerId;
    let bubbleTimerId;

    const chatBox = document.getElementById("bcChatArea");
    if (chatBox) {
      const userText = "Analyze transaction 0x7f3d2a8b9c4e1f68d...";
      const aiText =
        "Analysis complete. Transaction detected on Ethereum mainnet:<br><br>" +
        "• Value: 2.5 ETH ($4,250 USD)<br>" +
        "• From: 0x742d...89ef<br>" +
        "• To: 0x9f3a...12bc<br>" +
        "• Gas Used: 21,000<br>" +
        "• Status: Confirmed (12 blocks)<br>" +
        "• Risk Score: Low<br><br>" +
        "This appears to be a standard wallet-to-wallet transfer with normal gas fees and no suspicious patterns detected.";

      function timeNow() {
        return new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
      }

      function clearChat() {
        chatBox.innerHTML = "";
      }

      function addUserBubble() {
        const div = document.createElement("div");
        div.className = "bc-msg-user bc-animate";
        div.innerHTML = userText + '<p class="bc-time">' + timeNow() + "</p>";
        chatBox.appendChild(div);
        chatBox.scrollTop = chatBox.scrollHeight;
      }

      function showTyping() {
        const div = document.createElement("div");
        div.id = "typingDots";
        div.className = "bc-typing bc-animate";
        div.innerHTML = "<span></span><span></span><span></span>";
        chatBox.appendChild(div);
        chatBox.scrollTop = chatBox.scrollHeight;
      }

      function removeTyping() {
        const dots = document.getElementById("typingDots");
        if (dots) dots.remove();
      }

      function addAIBubble() {
        const div = document.createElement("div");
        div.className = "bc-msg-ai bc-animate";
        div.innerHTML =
          "<p>" + aiText + "</p><p class='bc-time'>" + timeNow() + "</p>";
        chatBox.appendChild(div);
        chatBox.scrollTop = chatBox.scrollHeight;
      }

      function startLoop() {
        clearChat();
        addUserBubble();

        typingTimerId = setTimeout(showTyping, 1000);
        bubbleTimerId = setTimeout(() => {
          removeTyping();
          addAIBubble();
        }, 4000);
        // Set the next loop iteration
        analysisLoopTimerId = setTimeout(startLoop, 10000);
      }

      startLoop();
    }

    // ==================== CLEANUP FUNCTION ====================
    return () => {
      // --- Clear Timers ---
      clearTimeout(analysisLoopTimerId);
      clearTimeout(typingTimerId);
      clearTimeout(bubbleTimerId);

      // --- Remove Event Listeners ---
      if (hamburgerInput) {
        hamburgerInput.removeEventListener("change", handleHamburgerChange);
      }
      if (closeBtn) {
        closeBtn.removeEventListener("click", handleCloseBtnClick);
      }
      menuLinks.forEach((link) => {
        link.removeEventListener("click", closeMenu);
      });
      document.removeEventListener("click", handleOutsideClick);

      window.removeEventListener("resize", adjustVideoSize);
      window.removeEventListener("orientationchange", adjustVideoSize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // This effect should only run once on mount. We will refactor this hook later.
}
