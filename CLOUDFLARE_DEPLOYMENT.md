# Cloudflare Pages 部署指南

## 部署步骤

### 1. 创建 Cloudflare 账户和项目
1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 进入 Pages 部分
3. 点击 "Create a project" > "Connect to Git"
4. 授权 GitHub 账户
5. 选择 `syncclocks-multilingual` 仓库

### 2. 配置构建设置
- **Framework**: Astro
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Environment variables**:
  ```
  SITE_URL=https://es.syncclocks.com
  NODE_VERSION=22.23.5
  ```

### 3. 添加 GitHub Secrets
在 GitHub 仓库设置中添加以下 Secrets：
- `CLOUDFLARE_API_TOKEN`: 从 Cloudflare Dashboard > Account Settings > API Tokens 获取
- `CLOUDFLARE_ACCOUNT_ID`: 从 Cloudflare Dashboard 右下角获取

### 4. 自动部署配置
- 推送到 `main` 分支 → 自动部署到 `es.syncclocks.com`
- Pull Request → 创建 Preview URL 进行预览

## 域名绑定

### 自定义域名设置
1. 在 Cloudflare Pages 项目设置中选择 "Custom domain"
2. 添加 `es.syncclocks.com`
3. 更新 DNS 记录指向 Cloudflare

### DNS 配置（syncclocks.com 注册商处）
```
es.syncclocks.com CNAME syncclocks-multilingual.pages.dev
mx.syncclocks.com CNAME syncclocks-multilingual.pages.dev
sa.syncclocks.com CNAME syncclocks-multilingual.pages.dev
br.syncclocks.com CNAME syncclocks-multilingual.pages.dev
```

## 本地测试

```bash
# 安装 Wrangler CLI
npm install -g wrangler

# 本地模拟 Cloudflare Pages
wrangler pages dev dist

# 或使用 Astro 开发服务器
npm run dev
```

## 监控和日志

1. Cloudflare Dashboard > Pages > syncclocks-multilingual > Deployments
2. 查看每次构建的日志
3. 查看错误和警告

## 环境预览

- **Production**: https://es.syncclocks.com (main 分支)
- **Preview**: 每个 PR 生成唯一的预览 URL

## 故障排查

### 构建失败
- 检查 GitHub Actions 日志
- 验证 Node.js 版本
- 确保所有依赖已安装

### 页面无法访问
- 检查 DNS 传播（可能需要 24-48 小时）
- 验证 Cloudflare 页面项目名称和路由配置
- 检查防火墙规则

## 安全和性能优化

### 已配置的安全头
- `X-Content-Type-Options: nosniff` - 防止 MIME 类型嗅探
- `X-Frame-Options: DENY` - 防止点击劫持
- `X-XSS-Protection: 1; mode=block` - XSS 保护
- `Permissions-Policy` - 限制特定 API 访问

### 性能优化
- 静态站点生成 (SSG)
- Cloudflare 全球 CDN 加速
- 自动 GZIP 压缩
- HTTP/3 支持

## 下一步

1. ✅ 创建 GitHub Actions 自动部署工作流
2. ✅ 配置 Cloudflare 页面项目
3. ⏳ 绑定自定义域名 `es.syncclocks.com`
4. ⏳ 配置 DNS 记录
5. ⏳ 测试生产部署
6. ⏳ 创建国家子站 (mx, sa, br)
