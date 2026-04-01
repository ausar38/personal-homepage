## 方案：Cloudflare Workers 代理 DeepSeek（无需本机后端）

1. 安装 `wrangler`（Cloudflare 官方 CLI）
   - 本地（你无需运行服务，只用于部署）：`npm i -g wrangler`

2. 登录并初始化项目（在本目录执行）
   - `wrangler login`
   - `wrangler deploy --name vibe-doppel`
   - 如果报缺少 `wrangler.toml`，把你当前项目根目录的 `wrangler.toml.example` 复制为 `wrangler.toml`。

3. 设置密钥（只在 Cloudflare 保存，不会出现在前端）
   - `wrangler secret put DEEPSEEK_API_KEY`
   - 把你的 DeepSeek API Key 粘进去。

4. 部署后得到 Worker URL
   - 部署成功后通常会显示类似 `https://xxxx.workers.dev`
   - 把这个 URL 填到你的前端 `index.html` 的：
     - `meta[name="chat-api-endpoint"]`

5. 运行预览
   - 现在刷新 `index.html`，聊天区会走真实 DeepSeek。

注意：如果你不部署 Worker，就无法接入真实 LLM；前端会自动回退到当前的“演示规则回复”。

