# 企业官网（Crystal Voxel Atelier · Pure Static Website）

独立纯静态双语企业与独立游戏工作室官网（基于 **Astro 5 SSG + Tailwind CSS v4 + TypeScript**），零后台依赖，直接输出 `dist/` 由 Nginx 托管。设计风格采用 **3D 通透像素（Crystal Voxel Atelier）** 美学与可交互参数化体素画布，同时完全围绕企业主体可信度构建，面向：

1. **邓白氏（D-U-N-S）编号申请与电话核验**；
2. **Apple Developer Program 组织开发者账号审核**；
3. **App Store / Mac App Store 强制对外 URL**（Marketing、Support、Privacy Policy、Terms of Service）。

---

## 1. 目录结构与页面分工

- `src/config/site.ts`：**唯一事实源**——集中存放公司法定名称、注册/办公地址、电话、域名、企业邮箱（`contact` / `support` / `privacy` / `press` / `careers`）及品牌名称（当前公司敏感字段有意留空，前端自动渲染“待填写”提示，不会生成空 `mailto:` 或 `tel:` 死链）。
- `src/content/legal/{en,zh}/{privacy,terms}.md`：中英文《隐私政策》与《服务条款》Markdown 原文。
- `src/assets/images/`：
  - `voxel-*.jpg`：3D 通透晶体像素工作室品牌主视觉资产（用于企业层首页、关于我们、未来研发）。
  - `hero-diorama.jpg` / `feature-*.jpg` / `studio-craft.jpg`：用于作品专栏（`/games`）展示具体作品 `Project Vale`。
- `src/components/VoxelFieldCanvas.astro`：基于 `algorithmic-art` 理念打造的纯本地可交互 3D 等轴测通透晶体像素参数化画布（支持鼠标悬停波纹与重新播种 `Re-seed`）。
- `src/pages/`：英文默认（`/`）+ 简体中文（`/zh/`）共 **17 个静态页面路由**（含 `/games`、`/about`、`/careers`、`/support`、`/privacy`、`/terms`、`/contact` 与 `404.html`）。
- `nginx.conf` / `nginx.production.conf` / `Dockerfile`：容器与生产 Nginx 静态部署配置。

---

## 2. 本地开发与构建

```powershell
cd C:\game\website
npm install
npm run dev      # 本地预览 http://127.0.0.1:4321
npm run check    # Astro / TypeScript 类型检查
npm run build    # 生成静态站点到 dist/
npm run preview  # 本地预览编译产物
```

设置正式域名后，构建时建议注入 `SITE_URL` 以输出完整 canonical 与 Open Graph 链接：

```powershell
$env:SITE_URL = "https://your-domain.com"
npm run build
```

---

## 3. 提交邓白氏与 Apple 审核前必改清单

上线前只需修改 `src/config/site.ts`（以及按需更新 `tiny-glade/branding/product.toml` 与法律 `.md` 日期）：

- [ ] `company.legalNameEn` / `company.legalNameZh`：与营业执照及 D-U-N-S 申请表一字不差。
- [ ] `company.registrationNumber`：统一社会信用代码或当地公司注册号。
- [ ] `company.addressEn` / `company.addressZh`：企业注册或实际办公地址。
- [ ] `company.phone`：可正常接听核验电话的企业座机/办公电话。
- [ ] `company.domain`：正式官网域名（不带 `https://`）。
- [ ] `company.emails.{contact,support,privacy,press,careers}`：与 `domain` 同域名的企业邮箱（勿用个人免费邮箱）。
- [ ] 如使用中国大陆服务器，填写 `company.icpNumber`；海外上架前按需补充 `euRepresentative` / `ukRepresentative` 与 `governingLawEn` / `governingLawZh`。
- [ ] 获得 D-U-N-S 编号后可回填 `company.dunsNumber`。

---

## 4. Nginx 部署

### 方式一：宿主机 Nginx 直接托管 `dist/`

1. 本地或 CI 执行 `npm run build`，将 `website/dist/` 上传至服务器（如 `/var/www/website/dist`）。
2. 参考 `nginx.production.conf`，替换其中的 `YOUR_DOMAIN` 与 SSL 证书路径后放入 `/etc/nginx/conf.d/website.conf`。
3. 执行 `nginx -t && systemctl reload nginx`。

### 方式二：Docker 容器部署（与 `admin/` 保持一致）

```bash
docker build -t vale-website:latest --build-arg SITE_URL=https://your-domain.com .
docker run -d --name vale-website -p 8080:8080 vale-website:latest
```
