(() => {
  const chatBody = document.getElementById("chatBody");
  const chatForm = document.getElementById("chatForm");
  const chatText = document.getElementById("chatText");
  const suggestionButtons = Array.from(document.querySelectorAll("[data-prompt]"));
  const apiEndpoint = (() => {
    const meta = document.querySelector('meta[name="chat-api-endpoint"]');
    const content = meta?.getAttribute("content") || "";
    return content.trim();
  })();

  const persona = {
    identity: "研究所",
    current: "学习 vibe coding",
    expertise: "半导体工艺、ai 辅助的生产力提升",
    memory: {
      research:
        "制作复合疏水表面、在苹果进行光学涂层实习",
    },
    name: "江咏宸",
  };

  // 系统提示词：确保数字分身的“身份”和回答风格稳定
  const systemPrompt = [
    `你是江咏宸的数字分身（身份：${persona.identity}）。`,
    `你的回答风格：简约、清爽、层次清楚；偏面试官可理解的表述；尽量给出结构化要点。`,
    `已知信息：最近在学习 vibe coding；关注方向：${persona.expertise}；`,
    `关于研究/经历：${persona.memory.research}。`,
    `当用户问“做过哪些研究/希望将来在哪工作/怎么练习你”时，优先给可复述、可面试的版本。`,
  ].join("\n");

  // 仅保存前端会话历史（role: user/assistant），用于拼装请求
  const chatHistory = [];

  const escapeHtml = (str) =>
    str
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");

  function addMessage({ role, text }) {
    const message = document.createElement("div");
    message.className = role === "user" ? "message message-user" : "message message-bot";

    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.innerHTML = escapeHtml(text).replaceAll("\n", "<br />");

    message.appendChild(bubble);
    chatBody.appendChild(message);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function generateDoppelResponse(rawInput) {
    const text = rawInput.trim();
    const lower = text.toLowerCase();

    const q = [
      "做过哪些研究",
      "研究",
      "课题",
      "论文",
      "实验",
      "你做过哪些研究？",
      "你做过哪些研究",
    ];
    const w = [
      "将来",
      "工作",
      "就业",
      "方向",
      "去哪",
      "想去",
      "希望",
    ];
    const e = ["练习", "怎么练习", "如何练习", "训练"];

    const isResearch = q.some((k) => text.includes(k) || lower.includes(k));
    const isCareer = w.some((k) => text.includes(k) || lower.includes(k));
    const isPractice = e.some((k) => text.includes(k) || lower.includes(k));

    if (!text) {
      return "你可以直接问我一个具体问题，比如：你做过哪些研究？你希望将来在哪工作？怎么练习我？";
    }

    if (lower.includes("你好") || lower.includes("嗨") || lower.includes("在吗")) {
      return `你好！我是你的数字分身（${persona.name}）。想聊聊研究、职业规划，还是“怎么练习你”？`;
    }

    if (lower.includes("你是谁") || lower.includes("数字分身") || lower.includes("身份")) {
      return `我是 ${persona.name} 的数字分身。我知道你的身份是“${persona.identity}”，最近在做“${persona.current}”，并且关注：${persona.expertise}。你想从哪一块开始？`;
    }

    if (isResearch) {
      return [
        "目前你主要做的研究/项目可以概括为：",
        `1. 复合疏水表面：聚焦在表面构筑与功能化（让材料“更会排水/耐污”）。`,
        `2. 微流控相关的研究背景：你在东京大学就读微流控专业，习惯把“流体过程”变成可控的实验变量。`,
        `3. 工程/实习经历：在苹果进行光学涂层相关的实习（偏向把材料/光学性能落到可实现的工艺）。`,
        "",
        "如果你愿意，我也可以帮你把这些内容整理成面试用的“3 句话版本”。你更想从科研经历还是实习经历开始讲？",
      ].join("\n");
    }

    if (isCareer) {
      return [
        "如果按你的兴趣和当前积累来看，你未来更可能的方向是：",
        "1. 半导体工艺/制造相关：把“复合表面 + 材料/光学 + 工艺思维”串起来。",
        "2. AI 辅助的生产力提升：用 AI/自动化把研发或工艺流程做得更快、更稳定。",
        "",
        "面试官通常会追问“你下一步要怎么走”。你想让我把回答写成：偏技术路线还是偏产品路线？",
      ].join("\n");
    }

    if (isPractice) {
      return [
        "我建议用“可验证的小闭环”来练习你：",
        "1. 把问题拆成 1-2 个可验证目标（例如：复述科研的关键点、给出一个实验假设）。",
        "2. 每天固定 20-30 分钟：先练表达，再练结构化思考。",
        "3. 用模板复盘：‘我做了什么 → 我验证了什么 → 我学到了什么 → 下一步是什么’。",
        "4. 让自己频繁被反馈：找人听你讲一次，或者用我来模拟追问。",
        "",
        "你想练的是：科研讲述、面试回答，还是 vibe coding 的技能？",
      ].join("\n");
    }

    if (lower.includes("你做过") || lower.includes("项目")) {
      return `你可以把“你做过什么”说得更像面试官喜欢的方式：用一句话概括目标 + 一句话概括方法 + 一句话说结果/意义。你想把复合疏水表面，还是光学涂层实习，先整理成面试版？`;
    }

    return [
      "我可以帮你把信息整理成面试官更好理解的表述。",
      "你可以问我其中一个：",
      "1) 你做过哪些研究？",
      "2) 你希望将来在哪工作？",
      "3) 怎么练习你？",
      "",
      "或者直接把你的问题写出来，我会按你的设定（研究所、学习 vibe coding、半导体工艺、AI 辅助生产力提升）来回答。",
    ].join("\n");
  }

  async function fetchLLMReply(userText) {
    if (!apiEndpoint) {
      throw new Error("Missing chat-api-endpoint");
    }

    const messages = [
      { role: "system", content: systemPrompt },
      ...chatHistory.map((m) => ({ role: m.role, content: m.content })),
      { role: "user", content: userText },
    ];

    const resp = await fetch(apiEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
    });

    if (!resp.ok) {
      const text = await resp.text().catch(() => "");
      throw new Error(`LLM request failed: ${resp.status} ${text}`);
    }

    const data = await resp.json();
    return data.reply || "";
  }

  // 快捷提问
  suggestionButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const prompt = btn.getAttribute("data-prompt") || "";
      chatText.value = prompt;
      chatText.focus();
    });
  });

  // 发送消息
  chatForm.addEventListener("submit", async (ev) => {
    ev.preventDefault();

    const text = chatText.value;
    addMessage({ role: "user", text });
    chatText.value = "";

    let reply = "";

    // 先把“用户消息”写入历史（无论走规则还是走真实 LLM）
    chatHistory.push({ role: "user", content: text });
    if (chatHistory.length > 20) chatHistory.splice(0, chatHistory.length - 20);

    try {
      if (apiEndpoint) {
        reply = await fetchLLMReply(text);
      } else {
        reply = generateDoppelResponse(text);
      }
    } catch (err) {
      // 失败时仍给可用兜底，避免页面“无响应”
      reply =
        apiEndpoint && !reply
          ? "真实对话调用失败（可能是 API 地址未配置或 CORS/网络问题）。你可以先用快捷提问继续，或检查 `chat-api-endpoint` 配置。"
          : generateDoppelResponse(text);
    }

    chatHistory.push({ role: "assistant", content: reply });
    if (chatHistory.length > 20)
      chatHistory.splice(0, chatHistory.length - 20);

    // 轻微延迟，让交互更像“聊天”
    window.setTimeout(() => addMessage({ role: "bot", text: reply }), 220);
  });
})();

