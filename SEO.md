# Clover Tools 搜索引擎收录与 SEO 配置

网站：<https://clovertools.ivy1314.top/>

## 已部署的站内 SEO

- 每个页面输出独立的 title 和 meta description（工具页沿用页面已有文案）。
- 自动输出规范化 canonical URL，统一使用 HTTPS 和配置的正式域名。
- 输出 Open Graph、Twitter 分享元信息、robots/googlebot 索引指令。
- 输出 WebSite 与 WebPage JSON-LD 结构化数据。
- 提供 `/robots.txt` 和 `/sitemap.xml`，Sitemap 覆盖首页、说明页及所有工具页。
- 首页补充可阅读的工具分类介绍和常见问题，分类卡片继续提供可抓取的内部链接。

## Google Search Console 配置

1. 打开 [Google Search Console](https://search.google.com/search-console/)。
2. 添加资源时建议选择“网域”资源，输入 `ivy1314.top`，按 Google 提供的 TXT 记录到 Cloudflare DNS 添加验证。
3. 验证成功后进入“站点地图”，提交 `https://clovertools.ivy1314.top/sitemap.xml`。
4. 使用“网址检查”检查首页和重点工具页，确认 Google 能抓取页面；需要时点击“请求编入索引”。
5. 后续定期查看“网页索引编制”和“效果”报告，处理抓取错误、重复网页及搜索查询表现。

## 重要说明

- 本项目没有写入 Google 验证码：验证码必须由站长在 Search Console 中生成，不能猜测或伪造。优先使用 DNS TXT 验证，无需把私有验证码提交到 Git 仓库。
- Sitemap 只帮助 Google 发现 URL，不保证收录或排名；收录速度和排名取决于抓取、内容质量、网站信誉及竞争情况。
- Google 可能根据页面内容重写搜索结果标题和摘要。应持续为各工具页提供准确、独特、能解决用户问题的说明。
- 不建议堆砌 meta keywords；重点是有用的页面正文、清晰标题、可抓取链接和良好的移动端体验。
