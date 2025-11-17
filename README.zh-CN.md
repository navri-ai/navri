Navri
面向人工智能时代的意图原生框架

🌐 语言选择:
English
 | Português (Brasil)
 | 中文

🚀 概述

Navri 是一个 AI 原生的软件框架，适用于由人工智能生成、重构和维护代码的新时代。

Navri 不依赖传统的软件结构（文件、类、层级等）。
它通过以下概念来描述系统：

意图（Intent）

语义节点（Node）

语义图（Graph）

并由 AI 智能体自动生成和维护具体实现。

Navri 不是“AI 辅助开发”。
它代表着一种全新的、面向未来的 软件架构模型。

🎯 核心概念
意图（Intent）

对业务意义或预期行为的高层描述。

节点（Node）

从意图自动生成的语义模块。

语义图（Graph）

表示整个系统的动态语义网络。

运行时（Runtime）

执行节点、协调流程、管理状态并提供可观测性。

智能体（Agents）

负责生成、重构、测试和优化代码的 AI 智能体。

📦 项目结构
navri/
  manifesto/
  dsl/
  core/
  runtime/
  docs/
  examples/

🧩 快速开始（原型阶段）

Navri 当前处于 v0.1-alpha。

未来版本计划支持以下开发流程：

navri init my-project
cd my-project

navri add intent CreateInvoice
navri build
navri run

📜 宣言

Navri 的理念基于一个全新的 AI 原生软件工程范式。

Manifesto (EN)

Manifesto (PT-BR)

宣言 (中文)

🤝 贡献方式

Navri 是一个开放源代码、面向全球的项目，欢迎任何人参与贡献。

贡献步骤：

Fork 仓库

创建新分支

实现功能或修复

提交 Pull Request

我们将很快发布 CONTRIBUTING.md 文件。

🗺 Roadmap

请参考 ROADMAP.md
 获取完整的版本路线图。

主要包括：

NavriScript DSL

解析器 & 语义 IR

图引擎（Graph Engine）

多语言编译器（TS / Python / Rust / WASM）

Navri CLI

Navri Runtime

Navri Studio（Web IDE）

自主智能体

⚖ 许可证

MIT License — 可自由使用、修改与分发。

✨ Navri — 用意图构建软件。