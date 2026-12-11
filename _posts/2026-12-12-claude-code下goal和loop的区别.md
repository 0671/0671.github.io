---
layout: post
title: "claude下goal和loop的区别"
date: 2026-12-12
kind: note
tag: claude,agent,ai
---

claude code下goal和loop的区别:
- goal：设定一个目标，让claude code实现，由llm判断目标是否达成，未达成则继续执行，达成则停止。如：`/goal 实现这个需求文档`
- loop：设定一个行动和执行间隔，claude code会定时执行该行动，不会主动停止。如：`/loop 每1h检查我的仓库是否有新的issue`
