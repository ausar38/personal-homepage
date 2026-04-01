export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return new Response("Method Not Allowed", {
        status: 405,
        headers: corsHeaders,
      });
    }

    // 兼容两种命名：优先 DEEPSEEK_API_KEY；如果你还沿用 OPENAI_API_KEY，也可以先不改 Secret 名
    const apiKey = env.DEEPSEEK_API_KEY || env.OPENAI_API_KEY;

    if (!apiKey) {
      return new Response("Missing DEEPSEEK_API_KEY secret (or fallback OPENAI_API_KEY)", {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "text/plain; charset=utf-8" },
      });
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return new Response("Invalid JSON body", {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "text/plain; charset=utf-8" },
      });
    }

    const messages = payload?.messages;
    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response(
        JSON.stringify({ error: "Missing `messages` array" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // DeepSeek 支持的聊天模型：deepseek-chat / deepseek-reasoner（以及其余可能的型号，以其官方文档为准）
    const model = payload?.model || "deepseek-chat";

    const deepseekResp = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.4,
      }),
    });

    const deepseekData = await deepseekResp.json().catch(() => ({}));
    const reply =
      deepseekData?.choices?.[0]?.message?.content ||
      deepseekData?.error?.message ||
      "";

    return new Response(JSON.stringify({ reply }), {
      status: deepseekResp.ok ? 200 : 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  },
};

