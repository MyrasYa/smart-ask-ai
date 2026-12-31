document.addEventListener("DOMContentLoaded", () => {
  const chatForm = document.getElementById("chat-form");
  const userInput = document.getElementById("user-input");
  const aiProvider = document.getElementById("ai-provider");
  const chatLog = document.getElementById("chat-log");

  if (!chatForm || !userInput || !aiProvider || !chatLog) return;

  marked.setOptions({ gfm: true, breaks: true });

  const customSelect = aiProvider.closest(".custom-select");
  const providerTrigger = customSelect?.querySelector(".provider-trigger");
  const providerMenu = customSelect?.querySelector(".provider-menu");
  const providerLabel = customSelect?.querySelector(".provider-label");
  const providerOptions = customSelect?.querySelectorAll(".provider-option");

  const closeProviderMenu = () => {
    customSelect?.classList.remove("open");
    providerMenu?.classList.remove("open");
    providerTrigger?.setAttribute("aria-expanded", "false");
    if (providerMenu?.parentElement === document.body) {
      customSelect?.appendChild(providerMenu);
    }
  };

  providerTrigger?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    const open = !customSelect.classList.contains("open");

    if (open && providerMenu) {
      const bounds = customSelect.getBoundingClientRect();
      document.body.appendChild(providerMenu);
      providerMenu.style.position = "fixed";
      providerMenu.style.top = `${bounds.bottom + 10}px`;
      providerMenu.style.left = `${bounds.left}px`;
      providerMenu.style.width = `${Math.max(bounds.width, 240)}px`;
      customSelect.classList.add("open");
      providerMenu.classList.add("open");
    } else {
      closeProviderMenu();
    }

    providerTrigger.setAttribute("aria-expanded", String(open));
  });

  providerOptions?.forEach((option) => {
    option.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      aiProvider.value = option.dataset.value;
      if (providerLabel) {
        providerLabel.textContent =
          option.dataset.value === "groq"
            ? "Mixtral · Groq"
            : "Granite · Replicate";
      }

      providerOptions.forEach((item) => {
        const selected = item === option;
        item.classList.toggle("selected", selected);
        item.setAttribute("aria-selected", String(selected));
      });

      closeProviderMenu();
    });
  });

  document.addEventListener("click", (event) => {
    if (
      !customSelect?.contains(event.target) &&
      !providerMenu?.contains(event.target)
    ) {
      closeProviderMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProviderMenu();
  });

  window.addEventListener("scroll", closeProviderMenu, { passive: true });
  window.addEventListener("resize", closeProviderMenu, { passive: true });

  function isNearBottom(el, threshold = 80) {
    return el.scrollHeight - el.scrollTop - el.clientHeight <= threshold;
  }

  function displayMessage(message, sender) {
    const shouldStick = isNearBottom(chatLog);
    const messageElement = document.createElement("div");
    messageElement.classList.add(sender === "user" ? "user-msg" : "ai-msg");

    const avatar = document.createElement("span");
    avatar.className = `message-avatar ${sender}-avatar`;
    avatar.setAttribute("aria-hidden", "true");
    avatar.innerHTML =
      sender === "user"
        ? '<i data-lucide="user-round"></i>'
        : '<i data-lucide="bot-message-square"></i>';

    const content = document.createElement("span");
    content.className = "message-content";
    content.textContent = message;

    messageElement.append(avatar, content);
    chatLog.appendChild(messageElement);
    window.lucide?.createIcons();

    if (shouldStick) {
      chatLog.scrollTop = chatLog.scrollHeight;
    }
    return messageElement;
  }

  function showError(messageElement, message) {
    const content = messageElement?.querySelector(".message-content");
    if (!content) return;
    const paragraph = document.createElement("p");
    paragraph.textContent = message;
    content.replaceChildren(paragraph);
    messageElement.classList.add("error");
  }

  function addCopyButton(codeBlock, code) {
    if (!codeBlock || codeBlock.querySelector(".copy-btn")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-btn";
    button.textContent = "Salin";
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code);
        button.textContent = "Tersalin!";
      } catch {
        button.textContent = "Tidak dapat disalin";
      }
      window.setTimeout(() => {
        button.textContent = "Salin";
      }, 2000);
    });
    codeBlock.appendChild(button);
  }

  function renderMarkdown(container, responseText, { highlight = false } = {}) {
    const shouldStick = isNearBottom(chatLog);
    const rendered = document.createElement("div");
    const html = marked.parse(responseText);
    rendered.innerHTML = DOMPurify.sanitize(html, {
      USE_PROFILES: { html: true },
    });
    container.replaceChildren(rendered);

    rendered.querySelectorAll("pre code").forEach((codeElement) => {
      const code = codeElement.textContent;
      const language = codeElement.className.match(/language-([\w-]+)/)?.[1];
      codeElement.className =
        language && hljs.getLanguage(language)
          ? `hljs language-${language}`
          : "hljs";

      if (highlight) {
        hljs.highlightElement(codeElement);
        addCopyButton(codeElement.closest("pre"), code);
      }
    });

    if (shouldStick) {
      chatLog.scrollTop = chatLog.scrollHeight;
    }
  }

  chatForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const prompt = userInput.value.trim();
    const provider = aiProvider.value;
    if (!prompt) return;

    document.getElementById("welcome-message")?.remove();
    displayMessage(prompt, "user");

    const aiMessage = displayMessage("", "ai");
    const contentEl = aiMessage.querySelector(".message-content");
    const streamEl = document.createElement("div");
    streamEl.className = "stream-output";

    const thinking = document.createElement("div");
    thinking.className = "thinking-indicator";
    thinking.setAttribute("role", "status");
    thinking.setAttribute("aria-label", "AI sedang berpikir");
    thinking.innerHTML = `
      <span class="thinking-orbit" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </span>
      <span class="thinking-text">Thinking</span>
      <span class="thinking-dots" aria-hidden="true"><span>.</span><span>.</span><span>.</span></span>
    `;

    const submitButton = chatForm.querySelector('button[type="submit"]');
    const controller = new AbortController();
    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.className = "chat-cancel";
    cancelButton.innerHTML =
      '<i data-lucide="square" aria-hidden="true"></i><span>Batalkan</span>';
    cancelButton.addEventListener("click", () => {
      controller.abort();
      cancelButton.disabled = true;
      const label = cancelButton.querySelector("span");
      if (label) label.textContent = "Dibatalkan";
    });
    thinking.appendChild(cancelButton);

    contentEl.replaceChildren(streamEl, thinking);
    window.lucide?.createIcons();

    userInput.disabled = true;
    if (submitButton) submitButton.disabled = true;
    userInput.value = "";

    let responseText = "";
    let renderRaf = null;
    let streamDone = false;

    const scheduleStreamRender = () => {
      if (renderRaf) return;
      renderRaf = requestAnimationFrame(() => {
        renderRaf = null;
        renderMarkdown(streamEl, responseText, { highlight: false });
      });
    };

    try {
      const response = await fetch("/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, provider }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let message = "Permintaan tidak dapat diproses.";
        try {
          const data = await response.json();
          if (typeof data.error === "string") message = data.error;
        } catch {
          message = `Permintaan gagal dengan status ${response.status}.`;
        }
        throw new Error(message);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("data:")) continue;

          const raw = trimmed.slice(5).trim();
          if (!raw) continue;
          if (raw === "[DONE]") {
            streamDone = true;
            buffer = "";
            break;
          }

          let data;
          try {
            data = JSON.parse(raw);
          } catch {
            continue;
          }

          if (typeof data.error === "string") throw new Error(data.error);
          if (typeof data.chunk === "string") {
            responseText += data.chunk;
            scheduleStreamRender();
          }
        }

        if (streamDone) break;
      }

      if (renderRaf) {
        cancelAnimationFrame(renderRaf);
        renderRaf = null;
      }

      renderMarkdown(contentEl, responseText, { highlight: true });
    } catch (error) {
      if (renderRaf) {
        cancelAnimationFrame(renderRaf);
        renderRaf = null;
      }

      if (error instanceof DOMException && error.name === "AbortError") {
        if (responseText.trim()) {
          renderMarkdown(contentEl, `${responseText}\n\n*(Respons dibatalkan)*`, {
            highlight: true,
          });
        } else {
          showError(aiMessage, "Permintaan dibatalkan.");
        }
        return;
      }

      showError(
        aiMessage,
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat menghubungi server.",
      );
    } finally {
      aiMessage.querySelector(".thinking-indicator")?.remove();
      userInput.disabled = false;
      if (submitButton) submitButton.disabled = false;
      userInput.focus();
    }
  });
});