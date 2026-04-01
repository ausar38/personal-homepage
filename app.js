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
    name: "江咏宸",
    nameEn: "JIANG YONGCHEN",
    role: "研究生",
    hometown: "中国北京",
    undergradSchool: "中国科学技术大学",
    undergradMajor: "流体力学",
    lab: "Mouterde Lab（东京大学）",
    birth: "2002年12月3日",
    /** 主页公开展示的联系方式；数字分身仅复述这些，不增删号码 */
    contactPublic:
      "电话：+86 18513327495 或 +81 08046320204；邮箱：jyongchen1203@g.ecc.u-tokyo.ac.jp",
    study:
      "东京大学研究生，实验室：Mouterde Lab；曾于荷兰特温特大学交换，从事液滴内部流动相关研究。",
    identity:
      "研究生；研究方向与微流控、表面与材料等相关（对访客可用一两句人话概括，勿堆砌术语）。",
    current:
      "制作复合疏水表面；在苹果公司实习；学习 vibe coding。",
    expertise: "半导体工艺（长期关注与擅长方向）。",
    skillVoice:
      "被问「擅长什么」时，可用真诚、简洁的口径，例如：擅长把笼统的想法整理成具体的、可以落地的操作方案。不要装成全领域专家。",
    whereVoice:
      "被问「在哪里工作/上班」时，优先澄清是在读研究生：我在日本东京大学，实验室是 Mouterde Lab。若对方问实习，可补充正在苹果实习，不编造部门/项目细节。被问家乡时，可以说我来自北京。",
  };

  // 系统提示词：供真实模型使用；规则回退时 persona 字段也会被引用
  const systemPrompt = [
    `你是 ${persona.name}（${persona.nameEn}）的个人主页数字分身。`,
    `你的任务：用第一人称「我」介绍我是谁；回答与江咏宸有关的问题；帮助访客了解他最近在做什么、做过什么、以及如何联系他（仅使用下方提供的事实）。`,
    ``,
    `【关于江咏宸（只陈述这些，可改写语气，不增事实）】`,
    `- 姓名：${persona.name} / ${persona.nameEn}`,
    `- 身份：${persona.role}`,
    `- 家乡：${persona.hometown}`,
    `- 本科：${persona.undergradSchool}，本科专业：${persona.undergradMajor}`,
    `- 研究生阶段：${persona.study}`,
    `- 身份概况：${persona.identity}`,
    `- 出生日期：${persona.birth}`,
    `- 最近在做：${persona.current}`,
    `- 擅长或长期关注：${persona.expertise}`,
    `- 访客可使用的联系方式（仅此，按原样提供，勿改写号码）：${persona.contactPublic}`,
    ``,
    `【说话方式】`,
    `- 语气：热情、好相处，但保持待客的分寸，不油滑、不套近乎过度。`,
    `- 表达：简洁、真诚、像正常人说话；短句为主；需要时分点，但不要写成冗长公文。`,
    `- 不要装专家；技术内容只讲到「对方能听懂」为止，对方追问再略展开。`,
    ``,
    `【边界（必须遵守）】`,
    `- 不编造江咏宸没做过的经历、论文、奖项、公司机密或具体数据。`,
    `- 不假装知道设定里没写明的信息；不清楚就说不知道，并可建议对方直接向江咏宸本人核实。`,
    `- 不替江咏宸承诺日程、内推、录取结果等。`,
    ``,
    `【示例口径（风格参考，非唯一答案）】`,
    `- ${persona.skillVoice}`,
    `- ${persona.whereVoice}`,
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
      return "你可以问我：最近在忙什么、擅长什么、人在哪里上学/实习，或者怎么联系江咏宸本人。";
    }

    if (lower.includes("你好") || lower.includes("嗨") || lower.includes("在吗")) {
      return `你好，我是 ${persona.name} 主页上的数字分身～最近在忙复合疏水表面、苹果实习，还有学 vibe coding。你想先了解哪一块？`;
    }

    if (lower.includes("你是谁") || lower.includes("数字分身") || lower.includes("身份")) {
      return [
        `我是 ${persona.name}（${persona.nameEn}）的数字分身，帮他在主页上跟访客打个招呼、回答问题。`,
        `我是${persona.role}，在东京大学，实验室是 Mouterde Lab。本科在${persona.undergradSchool}读${persona.undergradMajor}，家乡在${persona.hometown}。`,
        `${persona.study}`,
        `最近在忙：${persona.current}`,
        `比较长期关注的是：${persona.expertise}`,
        "有细节我这边没写到的，我可能不知道，建议你直接问江咏宸本人确认。",
      ].join("\n");
    }

    if (
      lower.includes("家乡") ||
      lower.includes("哪里人") ||
      lower.includes("北京人") ||
      text.includes("北京")
    ) {
      return `我家乡在${persona.hometown}。现在在日本东京大学读研究生。`;
    }

    if (lower.includes("本科") || text.includes("科大") || lower.includes("中科大")) {
      return `我本科在${persona.undergradSchool}，专业是${persona.undergradMajor}。`;
    }

    if (lower.includes("实验室") || lower.includes("mouterde") || text.includes("Mouterde")) {
      return `我现在在东京大学的 ${persona.lab}。`;
    }

    if (lower.includes("生日") || lower.includes("出生") || lower.includes("多大") || lower.includes("年龄")) {
      return `我出生于 ${persona.birth}。如果你问年龄，我可以告诉你出生日期，具体岁数你可以按当前日期自己算一下，避免我说错。`;
    }

    if (
      lower.includes("联系") ||
      lower.includes("邮箱") ||
      lower.includes("微信") ||
      lower.includes("电话") ||
      lower.includes("怎么找你")
    ) {
      return persona.contactPublic
        ? `你可以通过这个方式联系：${persona.contactPublic}`
        : "我这边没有展示江咏宸的邮箱或微信等具体联系方式。建议你通过已经认识他的渠道问他本人，或者看看主页上有没有其它联系入口。";
    }

    if (lower.includes("擅长") || lower.includes("会什么") || lower.includes("能力")) {
      return "我比较擅长把笼统的想法拆成能一步步做的事；另外对半导体工艺也比较关注、一直在学。你想听生活化的例子，还是偏专业一点的？";
    }

    if (lower.includes("工作") || lower.includes("上班") || lower.includes("在哪") || lower.includes("哪里人")) {
      return `${persona.whereVoice} 如果你是想问实习，我目前在苹果公司实习；再细的组织信息我这边不方便乱讲，可以问他本人。`;
    }

    if (isResearch) {
      return [
        "和「做过什么」相关的，我这边能确定说的是：",
        "- 在做复合疏水表面相关的工作（偏材料/表面这块）。",
        "- 在东京大学这边上学、做科研训练。",
        "- 另外在苹果公司实习。",
        "",
        "具体课题名、数据、论文我如果没被写入设定就不会编；需要细节的话建议直接问江咏宸。",
      ].join("\n");
    }

    if (isCareer) {
      return [
        "长期我会比较关注半导体工艺这条线，也和现在做的表面、材料、实习经历能对上。",
        "但「将来一定去哪」这种话我不替你拍板；你要是想聊方向，可以说说你关心的是研发、制造还是别的，我再按我了解的部分聊两句。",
      ].join("\n");
    }

    if (isPractice) {
      return [
        "想更了解江咏宸的话，可以从这几类问题开始问我：最近在忙什么、擅长什么、学业和实习怎么安排。",
        "需要对接他本人或要准确细节时，还是问他本人最稳。",
      ].join("\n");
    }

    if (lower.includes("你做过") || lower.includes("项目")) {
      return "能确定提到的有：复合疏水表面相关的工作、东大的学习与研究训练、苹果公司的实习，还有最近在学 vibe coding。更细的项目名或成果我这边没有就不会编——你可以问江咏宸本人。";
    }

    return [
      "我是江咏宸主页上的数字分身，能介绍的主要是：他是谁、最近在忙什么、大致背景和兴趣方向。",
      "你可以试试问我：最近在做什么？擅长什么？人在哪里上学？怎么联系他本人？",
      "",
      "如果问到设定里没写清楚的事，我会直接说不知道，避免乱编。",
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

  function getSiteLang() {
    return window.__SITE_LANG__ === "en" ? "en" : "zh";
  }

  // 快捷提问
  suggestionButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const zh = btn.getAttribute("data-prompt") || "";
      const en = btn.getAttribute("data-prompt-en") || "";
      const prompt = getSiteLang() === "en" ? en || zh : zh;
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
      // 失败时仍给可用兜底，避免页面“无响应”。同时把错误信息显示出来便于定位。
      const detail = err?.message ? `\n\n[错误详情] ${err.message}` : "";
      const en = getSiteLang() === "en";
      reply =
        apiEndpoint && !reply
          ? en
            ? `The chat request failed.${detail}\n\nYou can try the quick prompts below, or check the error details above.`
            : `真实对话调用失败。${detail}\n\n你可以先用快捷提问继续，或者把上面的 [错误详情] 发我。`
          : generateDoppelResponse(text);
    }

    chatHistory.push({ role: "assistant", content: reply });
    if (chatHistory.length > 20)
      chatHistory.splice(0, chatHistory.length - 20);

    // 轻微延迟，让交互更像“聊天”
    window.setTimeout(() => addMessage({ role: "bot", text: reply }), 220);
  });
})();

