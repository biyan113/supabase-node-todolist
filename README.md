# Supabase + Node.js TodoList

这是一个基于 **Node.js (Express)** 后端和 **React** 前端的 TodoList 全栈示例项目，使用 **Supabase** 作为数据库。

> **相关文章**: [出海全栈必备，Supabase轻松拿捏（1）](https://mp.weixin.qq.com/s/lbA501uANlg1TCnSIgYuFw)

## 项目结构

```
supabase-node-todolist/
├── server/                 # 后端 Node.js API 服务
│   ├── index.js           # Express 服务器入口
│   └── package.json       # 后端依赖
├── database/
│   └── schema.sql         # 数据库建表 SQL 脚本
├── src/                    # 前端 React 源代码
├── dist/                   # 前端构建产物 (执行 build 后生成)
└── README.md               # 项目说明文档
```

## 快速开始

### 1. 数据库设置 (Supabase)

你可以选择使用 Supabase 云服务 (推荐) 或本地部署 (Supabase CLI + Docker)。

#### 方式 A: Supabase 云服务 (最简单)
1. 登录 [Supabase Dashboard](https://supabase.com/dashboard) 创建一个新项目。
2. 进入 **SQL Editor**，复制并运行 `database/schema.sql` 中的内容来创建数据表。
3. 进入 **Project Settings -> API**，记录下 `Project URL` 和 `anon public key`。

#### 方式 B: 本地部署 (Supabase CLI)
1. 确保安装了 Docker 和 Supabase CLI。
2. 在项目根目录初始化并启动：
   ```bash
   supabase init
   supabase start
   ```
3. 这里的 `schema.sql` 可以放在 `supabase/migrations` 下运行，或者通过 Dashboard (通常是 http://localhost:54323) 运行。
4. 记录 CLI 输出的 `API URL` 和 `anon key`。

---

### 2. 后端设置 (Server)

1. 进入 `server` 目录：
   ```bash
   cd server
   ```
2. 安装依赖：
   ```bash
   npm install
   ```
3. 配置环境变量：
   复制 `.env.example` 为 `.env`：
   ```bash
   cp .env.example .env
   ```
   修改 `.env` 文件，填入你的 Supabase URL 和 Key：
   ```env
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_KEY=your-anon-key
   PORT=3000
   ```
4. 启动服务器：
   ```bash
   npm start
   ```
   服务器将运行在 `http://localhost:3000`。

---

### 3. 前端设置 (Client)

1. 回到项目根目录（如果还在 server 目录，请先 `cd ..`）。
2. 安装依赖：
   ```bash
   pnpm install  # 或者 npm install
   ```
3. 启动开发服务器：
   ```bash
   pnpm dev      # 或者 npm run dev
   ```
4. 浏览器打开显示的地址 (通常是 `http://localhost:5173`)。

> **注意**: 前端默认连接 `http://localhost:3000/api`。如果你修改了后端端口，请在前端启动时设置环境变量 `VITE_API_URL` 或修改 `src/lib/api.ts`。

## API 接口说明

后端提供以下 RESTful 接口：

- `GET /api/todos`: 获取所有待办事项
- `POST /api/todos`: 创建新待办事项 (Body: `{ "text": "内容" }`)
- `PATCH /api/todos/:id`: 更新待办事项 (Body: `{ "is_completed": true }`)
- `DELETE /api/todos/:id`: 删除待办事项

## 技术栈

- **Frontend**: React, Tailwind CSS, shadcn/ui, Axios
- **Backend**: Node.js, Express
- **Database**: PostgreSQL (via Supabase)
