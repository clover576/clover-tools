# Clover Tools

一个基于 Astro 的轻量在线工具箱，使用 Cloudflare Workers Static Assets 部署。

## 技术栈
- Astro 5
- Cloudflare Workers Static Assets
- 工具优先在浏览器本地处理，不需要数据库或服务端 API

## 本地开发
```bash
npm install
npm run dev
```

## 构建
```bash
npm run build
```

## 部署到 Cloudflare
确保已登录 Wrangler：
```bash
npx wrangler login
npm run deploy
```

首次部署会创建名为 clover-tools 的 Worker。可在 Cloudflare Dashboard 的 Workers & Pages 中查看并分配 workers.dev 域名。

## 当前工具
- JSON 格式化、压缩与校验
- Base64 编码与解码
- 图片压缩与 WebP/JPEG/PNG 转换
- Unix 时间戳转换
- UUID v4 生成

## 隐私说明
图片和文本转换在浏览器端完成，不会主动上传到本项目服务器。请勿输入密码、API Token、私钥等敏感信息。
