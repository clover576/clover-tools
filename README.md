# Clover Tools

**Clover Tools** 是一个基于 Astro 5 构建的免费在线工具箱，提供开发编码、文本处理、图片编辑、文档处理、计算转换和效率工具。网站采用响应式布局，支持手机、平板和电脑浏览器。

- **在线使用：** https://clovertools.ivy1314.top/
- **无需注册：** 打开网页即可使用
- **部署平台：** Cloudflare Workers Static Assets
- **隐私优先：** 多数工具在浏览器本地完成处理，具体以各工具页面说明为准

## 工具分类

### 开发与编码
- JSON 格式化、压缩与校验
- Base64 编码与解码
- URL 编码与解码
- JWT 解析器（仅解码，不验证签名）
- SQL 格式化
- 正则表达式测试器
- Cron 表达式生成器
- 二维码生成器
- UUID v4 生成器
- 进制转换
- 摩斯电码转换
- XML 格式化、压缩与语法校验
- robots.txt 生成器

### 文本处理
- 文本处理与整理
- 文本大小写转换
- 文本差异对比
- Markdown 编辑器

### 图片与设计
- CSS 渐变生成器
- CSS 阴影生成器

### 图片与文档
- 图片压缩
- 图片裁剪与尺寸调整
- PDF 合并与页面提取

### 计算与转换
- 时间戳转换
- 日期计算
- 单位换算
- BMI 计算
- 颜色格式转换（HEX、RGB、HSL）
- 随机数生成

### 安全与效率
- 密码生成器
- 文件哈希计算（SHA-1、SHA-256、SHA-384、SHA-512）
- 全屏时钟
- 倒计时器
- 番茄工作法计时器
- 记分板
- 做个决定吧

工具清单和功能可能随版本更新，以网站实际页面为准。

## 技术栈

- [Astro 5](https://astro.build/)
- JavaScript
- CSS
- Cloudflare Workers Static Assets
- `sql-formatter`：SQL 格式化
- `pdf-lib`：浏览器端 PDF 合并与页面提取

## 本地开发

需要安装 Node.js（建议使用当前受支持的 LTS 版本）。

```bash
git clone https://github.com/clover576/clover-tools.git
cd clover-tools
npm install
npm run dev
```

本地开发服务器启动后，按终端提示打开本地地址。

## 构建与预览

```bash
npm run build
npm run preview
```

构建产物输出到 `dist/`。

## 部署到 Cloudflare

项目使用 Cloudflare Workers Static Assets。确保已安装依赖并完成 Wrangler 登录：

```bash
npx wrangler login
npm run deploy
```

也可以在 Cloudflare Dashboard 中将 GitHub 仓库连接到 Workers Builds，由推送到指定分支的提交触发自动构建和部署。修改多个文件时，建议先在本地或分支完成全部修改，再合并/提交一次，减少重复构建。

## SEO 与 Google 搜索

网站已配置以下基础 SEO 项目：

- 各页面独立的页面标题和 Meta Description
- Canonical 规范链接
- Robots 与 Googlebot 抓取指令
- Open Graph 和 Twitter 分享元信息
- WebSite、WebPage JSON-LD 结构化数据
- `/robots.txt`
- `/sitemap.xml`，包含首页、说明页和工具页面
- 首页工具分类介绍、常见问题和内部链接

### 提交 Google 收录

1. 打开 [Google Search Console](https://search.google.com/search-console/)。
2. 添加网域资源 `ivy1314.top`，按照 Google 的提示在 Cloudflare DNS 中添加 TXT 验证记录。
3. 验证成功后，在“站点地图”中提交：

   `https://clovertools.ivy1314.top/sitemap.xml`

4. 使用“网址检查”检查首页和重要工具页面，确认 Google 可以抓取；必要时申请编入索引。
5. 定期查看 Search Console 的网页索引和搜索效果报告。

**注意：** Sitemap 用于帮助搜索引擎发现页面，不保证页面一定被收录或获得特定排名。Google 验证 TXT 记录应在 Search Console 中按实际生成值配置，不要将验证密钥提交到公开仓库。

更多说明见 [SEO.md](./SEO.md)。

## 隐私与安全

- 多数工具直接在浏览器本地运行，不需要将输入内容上传到本项目服务器。
- 图片处理、PDF 操作和文件哈希计算等功能依赖浏览器能力，可能受浏览器版本、设备内存和文件大小影响。
- JWT 解析器只负责读取 Header 和 Payload，不会验证令牌签名，也不能用于判断令牌可信。
- SHA-1 仅用于兼容性或校验用途，不建议用于安全敏感场景。
- 请勿在任何在线工具中输入不应公开的密码、API Token、私钥或其他敏感信息。

## 反馈与贡献

欢迎通过 GitHub Issues 反馈问题、提出工具建议或提交改进：

https://github.com/clover576/clover-tools/issues

## License

以仓库中的 LICENSE 文件为准。
