# 🧩 益智训练康复小游戏

面向轻度认知症中国老年人的认知训练与评估工具，配合 [阿里云百炼 CLI](https://bailian.aliyun.com/cli/install.md) 的 AI 能力提供个性化康复建议。

## 功能

- **MoCA 简化版评估**：30 题，覆盖 8 个认知维度（视空间、命名、记忆、注意力、语言、抽象推理、延迟回忆、定向力）
- **5 个认知训练小游戏**：记忆翻牌、数字接龙、词语接龙、找规律、颜色-文字挑战
- **AI 个性化建议**：调用百炼 `bl text chat` 生成训练前后两份个性化康复报告
- **训练效果对比**：首次评估 vs 训练后复评，可视化各维度变化

## 运行方式

### 方式一：Web 版（推荐，浏览器打开）

```bash
cd cognitive-rehab-game
npm install
npm start
```

然后在浏览器打开 **http://localhost:3000**

### 方式二：终端 CLI 版

```bash
cd cognitive-rehab-game
npm install
node index.js
```

## 前置要求

- Node.js ≥ 18
- 已安装阿里云百炼 CLI：`npm install -g bailian-cli`
- 已认证百炼账号：`bl auth status --output json` 确认

## 项目结构

```
cognitive-rehab-game/
├── server.js          # Express Web 服务器
├── index.js           # 终端 CLI 版入口
├── moca.js            # MoCA 30 题评估逻辑
├── games.js           # 5 个认知训练小游戏
├── recommendation.js  # 调用 bl CLI 生成 AI 建议
├── utils.js           # 共享工具
├── public/
│   └── index.html     # Web 前端页面
├── package.json
└── .gitignore
```

## 评估说明

> ⚠️ 本项目使用的 MoCA 评估为**自编简化版**，仅供认知康复训练参考，非临床诊断工具。  
> 官方 MoCA 量表为受版权保护的标准化量表，请前往 https://www.mocatest.org/ 获取正版授权。

## 协议

Apache-2.0
