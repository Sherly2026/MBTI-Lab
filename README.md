# MBTI Lab

基于**荣格八维**、MBTI 与九型人格的自测小站。

## 在线地址（GitHub Pages）

| 测试 | 链接 |
|------|------|
| 八维测 | https://sherly2026.github.io/MBTI-Lab/ |
| 灵塑（动物塑） | https://sherly2026.github.io/MBTI-Lab/animal/ |
| 史鉴（中国古代人物） | https://sherly2026.github.io/MBTI-Lab/history/ |
| 寰鉴（外国历史人物） | https://sherly2026.github.io/MBTI-Lab/world/ |
| 漫鉴（动漫人物） | https://sherly2026.github.io/MBTI-Lab/anime/ |
| 九鉴（九型人格） | https://sherly2026.github.io/MBTI-Lab/enneagram/ |
| 趣测（流行短测合集） | https://sherly2026.github.io/MBTI-Lab/fun/ |

仓库设置：Settings → Pages → Source 选 **GitHub Actions**。

## 1. 八维测

| 项目 | 内容 |
|------|------|
| 题量 | 32 题（每维 4 题） |
| 计分 | 八维 → Grant 功能栈匹配 16 型 |
| 结果 | 主类型、次近类型、功能栈、八维条形图 |

## 2. 灵塑（MBTI 动物塑）

| 项目 | 内容 |
|------|------|
| 题量 | 24 题 |
| 逻辑 | MBTI + 同型多动物加权 |
| 结果 | 性格解说、功能栈、配图 |

## 3. 史鉴（古代人物对照）

| 项目 | 内容 |
|------|------|
| 题量 | 33 题（八维 24 + 九型 9） |
| 逻辑 | 八维定 MBTI，九型定主型/翼型，再在该型人物池中匹配 |
| 人物池 | 16 型 × 每型 3 人 = 48 位中国古代人物 |
| 结果 | 详细性格对照解析、现代对应、功能栈、同型其他人选、视觉形象 |

人物结果为类型学**隐喻对照**，不构成对历史人物的心理或史实鉴定。

## 4. 寰鉴（外国历史人物对照）

| 项目 | 内容 |
|------|------|
| 题量 | 33 题（八维 24 + 九型 9） |
| 逻辑 | 与史鉴相同：八维定 MBTI，九型分流人物 |
| 人物池 | 16 型 × 每型 3 人 = 48 位外国历史人物 |
| 结果 | 详细性格对照、现代对应、功能栈、同型其他人选、视觉形象 |

## 5. 漫鉴（动漫人物对照）

| 项目 | 内容 |
|------|------|
| 题量 | 33 题（八维 24 + 九型 9） |
| 逻辑 | 八维定 MBTI，九型分流角色 |
| 角色池 | 16 型 × 每型 6 人 = 96 位动漫人物（含社群常见分型，如 L / 奇犽 → INTP） |
| 结果 | 最匹配角色 + 同型契合度排行、详细性格对照、视觉海报 |

## 6. 九鉴（九型人格）

| 项目 | 内容 |
|------|------|
| 题量 | 27 题（每型 3 题） |
| 逻辑 | 九型主测 → 得分条 / 主型·翼型详析 / 可能的 MBTI → 确认 MBTI → 跨库匹配 |
| 结果 | 灵塑动物、史鉴中国人物、寰鉴外国人物、漫鉴动漫角色 + 综合性格解析 |

## 7. 趣测（流行短测合集）

| 项目 | 内容 |
|------|------|
| 套数 | 10 套独立短测 |
| 题量 | 每套 8 题，约 2–3 分钟 |
| 主题 | 浓淡 / 敏感 / 讨好 / 萌兽气场 / 古风人设 / 天赋 / 职途 / 城居 / 内缺 / 渴望 |
| 入口 | `fun/` 合集页；单测可用 `?id=nongdan` 等形式直达 |

## 本地运行

```bash
python -m http.server 5173
```

- 八维测：`http://localhost:5173/app/`
- 灵塑：`http://localhost:5173/app/animal/`
- 史鉴：`http://localhost:5173/app/history/`
- 寰鉴：`http://localhost:5173/app/world/`
- 漫鉴：`http://localhost:5173/app/anime/`
- 九鉴：`http://localhost:5173/app/enneagram/`
- 趣测：`http://localhost:5173/app/fun/`

## 目录

```text
app/
  index.html              # 八维测
  animal/                 # 灵塑
  history/                # 史鉴（中国）
  world/                  # 寰鉴（外国）
  anime/                  # 漫鉴（动漫）
  enneagram/              # 九鉴（九型）
  fun/                    # 趣测（流行短测合集）
.github/workflows/deploy-pages.yml
```

## 说明

本工具用于自我探索与学习，**不构成**临床诊断或职业鉴定。
