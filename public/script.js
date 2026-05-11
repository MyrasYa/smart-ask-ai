document.addEventListener("DOMContentLoaded", () => {
  // --- Logika Menu Seluler (dari kode asli Anda) ---
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenuOverlay = document.getElementById("mobile-menu-overlay");
  const closeMobileMenuButton = document.getElementById(
    "close-mobile-menu-button",
  );

  if (mobileMenuButton && mobileMenuOverlay && closeMobileMenuButton) {
    mobileMenuButton.addEventListener("click", () => {
      mobileMenuOverlay.classList.add("active");
    });

    closeMobileMenuButton.addEventListener("click", () => {
      mobileMenuOverlay.classList.remove("active");
    });

    mobileMenuOverlay.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenuOverlay.classList.remove("active");
      });
    });
  }

  // --- Logika Animasi Halaman (dari kode asli Anda) ---
  const observerOptions = {
    root: null, // relative to the viewport
    rootMargin: "0px",
    threshold: 0.1, // Trigger when 10% of the element is visible
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in-staggered-visible");
        observer.unobserve(entry.target); // Stop observing once animated
      }
    });
  }, observerOptions);

  document.querySelectorAll(".fade-in-staggered").forEach((section) => {
    observer.observe(section);
  });

  const slideInBottomContent = document.querySelector(".slide-in-bottom"); // Menggunakan class
  if (slideInBottomContent) {
    const slideInObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    slideInObserver.observe(slideInBottomContent);
  }

  // --- LOGIKA CHAT DENGAN EFEK MENGETIK BARU ---
  const chatForm = document.getElementById("chat-form");
  const userInput = document.getElementById("user-input");
  const aiProvider = document.getElementById("ai-provider");
  const chatLog = document.getElementById("chat-log");

  // Mengonfigurasi marked.js untuk menggunakan highlight.js
  // Catatan: Ini hanya menyiapkan marked.js, tapi kita akan melakukan highlight secara manual untuk efek mengetik
  marked.setOptions({
    langPrefix: "hljs language-",
  });

  // Fungsi untuk memeriksa apakah pengguna berada di bagian bawah scroll
  function isScrolledToBottom() {
    // Tambahkan toleransi 20 piksel untuk akurasi
    return (
      chatLog.scrollHeight - chatLog.clientHeight <= chatLog.scrollTop + 20
    );
  }

  // Fungsi untuk membuat dan menampilkan pesan di log
  function displayMessage(message, sender, isError = false) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add(sender === "user" ? "user-msg" : "ai-msg");
    if (isError) {
      msgDiv.classList.add("error");
    }
    if (sender === "user") {
      msgDiv.innerText = message;
    } else {
      msgDiv.innerHTML = message;
    }
    chatLog.appendChild(msgDiv);
    chatLog.scrollTop = chatLog.scrollHeight;
    return msgDiv;
  }

  // Fungsi untuk efek mengetik dengan scroll cerdas dan kecepatan lebih cepat (12ms)
  const typeText = (element, text, delay = 12) => {
    return new Promise((resolve) => {
      let i = 0;
      element.innerHTML = ""; // Kosongkan elemen sebelum mengetik
      function typing() {
        if (i < text.length) {
          element.innerHTML += text.charAt(i);
          // Periksa posisi scroll di setiap karakter yang diketik
          if (isScrolledToBottom()) {
            chatLog.scrollTop = chatLog.scrollHeight;
          }
          i++;
          setTimeout(typing, delay);
        } else {
          resolve();
        }
      }
      typing();
    });
  };

  // Fungsi untuk menambahkan tombol salin ke elemen kode
  const addCopyButton = (element, textToCopy) => {
    element.style.position = "relative";
    const copyBtn = document.createElement("button");
    // copyBtn.classList.add(
    //   "copy-btn"
    //   // "absolute",
    //   // "bottom-2",
    //   // "right-2",
    //   // "p-1",
    //   // "bg-blue-500",
    //   // "text-white",
    //   // "rounded",
    // );
    copyBtn.className = "copy-btn";
    copyBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-clipboard" viewBox="0 0 16 16">
        <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1M9.5 1a.5.5 0 0 1 .5.5H6a.5.5 0 0 1 .5-.5z"/>
        <path d="M9 1a1.5 1.5 0 0 1 1.5 1.5V3a.5.5 0 0 1 1 0v-.5A1.5 1.5 0 0 1 9.5 1h-3A1.5 1.5 0 0 1 5 2.5V3a.5.5 0 0 1 1 0v-.5A1.5 1.5 0 0 1 7.5 1h1z"/>
        </svg> Salin`;
    copyBtn.onclick = () => {
      const tempInput = document.createElement("textarea");
      tempInput.value = textToCopy;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
      copyBtn.textContent = "Tersalin!";
      setTimeout(() => {
        copyBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-clipboard" viewBox="0 0 16 16">
                <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1M9.5 1a.5.5 0 0 1 .5.5H6a.5.5 0 0 1 .5-.5z"/>
                <path d="M9 1a1.5 1.5 0 0 1 1.5 1.5V3a.5.5 0 0 1 1 0v-.5A1.5 1.5 0 0 1 9.5 1h-3A1.5 1.5 0 0 1 5 2.5V3a.5.5 0 0 1 1 0v-.5A1.5 1.5 0 0 1 7.5 1h1z"/>
                </svg> Salin`;
      }, 2000);
    };
    element.appendChild(copyBtn);
  };

  // Fungsi utama untuk memproses dan menampilkan respons
  const processFullResponse = async (aiMessageDiv, fullResponseText) => {
    // Hapus loading dots
    aiMessageDiv.innerHTML = "";

    // Parsing markdown untuk mendapatkan token (struktur teks)
    const tokens = marked.lexer(fullResponseText);

    // Iterasi melalui setiap token untuk menentukan cara menampilkannya
    for (const token of tokens) {
      if (token.type === "paragraph" || token.type === "text") {
        const paragraphElement = document.createElement("p");
        aiMessageDiv.appendChild(paragraphElement);
        await typeText(paragraphElement, token.text);
      } else if (token.type === "code") {
        const codeWrapper = document.createElement("div");
        codeWrapper.style.position = "relative"; // Ini kunci agar tombol diam di sini
        codeWrapper.classList.add("code-block-wrapper");

        // Untuk kode, buat elemen pre dan code
        const preElement = document.createElement("pre");
        const codeElement = document.createElement("code");
        codeElement.className = `language-${token.lang || "plaintext"}`;

        preElement.appendChild(codeElement);
        codeWrapper.appendChild(preElement);
        aiMessageDiv.appendChild(codeWrapper);

        // Jalankan efek mengetik pada blok kode
        await typeText(codeElement, token.text);

        // --- PERBAIKAN DI SINI ---
        // Panggil highlight.js secara langsung untuk menghindari error
        const language = hljs.getLanguage(token.lang)
          ? token.lang
          : "plaintext";
        const highlightedHtml = hljs.highlight(codeElement.textContent, {
          language,
        }).value;
        codeElement.innerHTML = highlightedHtml;

        // Tambahkan tombol salin setelah semua selesai
        addCopyButton(codeWrapper, token.text);
      } else if (token.type === "list" && token.items) {
        const listElement = document.createElement("ul");
        aiMessageDiv.appendChild(listElement);
        for (const item of token.items) {
          const listItemElement = document.createElement("li");
          listElement.appendChild(listItemElement);
          await typeText(listItemElement, item.text);
        }
      }
      // Tambahkan jenis token lain (heading, dll.) jika diperlukan
    }
  };

  // Event listener untuk form submission
  chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const prompt = userInput.value.trim();
    const provider = aiProvider.value;

    if (!prompt) return;

    const welcomeMessage = document.getElementById("welcome-message");
    if (welcomeMessage) {
      welcomeMessage.remove(); // Menghapus pesan sambutan selamanya dari layar
    }
    
    displayMessage(prompt, "user");

    const aiMessageDiv = displayMessage(
      `<span class="loading-dots">...</span>`,
      "ai",
    );

    userInput.disabled = true;
    chatForm.querySelector("button").disabled = true;
    userInput.value = "";

    try {
      const response = await fetch("/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, provider }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Server error: ${response.status} - ${errorText}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buffer = "";
      let fullResponseText = "";

      // Menerima seluruh streaming data
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split("\n");
        buffer = lines.pop();

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const jsonStr = line.substring(6);
            if (jsonStr === "[DONE]") {
              break;
            }
            try {
              const data = JSON.parse(jsonStr);
              if (data.chunk) {
                fullResponseText += data.chunk;
              }
              if (data.error) {
                aiMessageDiv.innerHTML = `<p>${data.error}</p>`;
                aiMessageDiv.classList.add("error");
                throw new Error(data.error);
              }
            } catch (parseError) {
              console.error("Error parsing JSON chunk:", parseError, jsonStr);
              aiMessageDiv.innerHTML += `<p>Error parsing response. Check console.</p>`;
              aiMessageDiv.classList.add("error");
              break;
            }
          }
        }
      }

      // Setelah seluruh teks diterima, proses dan tampilkan
      await processFullResponse(aiMessageDiv, fullResponseText);
    } catch (error) {
      console.error("Error saat mengirim pesan:", error);
      if (aiMessageDiv.querySelector(".loading-dots")) {
        aiMessageDiv.innerHTML = "";
      }
      aiMessageDiv.innerHTML += `<p>Maaf, terjadi kesalahan: ${error.message}</p>`;
      aiMessageDiv.classList.add("error");
    } finally {
      userInput.disabled = false;
      chatForm.querySelector("button").disabled = false;
      userInput.focus();
    }
  });
});
