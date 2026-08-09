# React Monorepo

基于 Vite+ 与 pnpm workspace 的极简 React Monorepo 模板。

## 用 vp create 使用本模板

```bash
vp create github:bestchenyan/react-monorepo-template --directory my-app
# 或
vp create https://github.com/bestchenyan/react-monorepo-template --directory my-app
```

仓库已设为 GitHub Template：也可在 GitHub 页面用「Use this template」创建新仓库。

## 安装 Vite+

Windows PowerShell：

```powershell
irm https://viteplus.dev/install.ps1 | iex
```

macOS / Linux：

```bash
curl -fsSL https://viteplus.dev/install.sh | bash
```

安装后确认：

```bash
vp --version
```

## 安装依赖

```bash
vp install
```

## 本地开发

```bash
vp run dev
```

访问终端输出的本地地址（默认通常为 `http://localhost:5173`）。

## 检查与构建

```bash
vp run check
vp run test
vp run build
```

## 结构

```text
apps/web            # React 应用示例（默认启用 React Compiler）
packages/shared     # 可共享工具包示例（含 axios，用于应用 patches）
internal/tooling    # Vite+ / Commitlint 共享配置
patches/            # pnpm 依赖补丁（保留 axios@1.18.1）
```

## 自定义命名

脚手架后请按需把 `@repo/*`、根包名 `react-monorepo` 改成你们的 scope / 项目名；新增 app 时记得扩展 commitlint `scope-enum`。
