# Guide 索引（基于最新代码 34d5d5c）

| 文件 | 对应层 | 一句话 |
|------|--------|--------|
| [01-world-model.md](01-world-model.md) | 世界模型（数据层） | 路网是图，车/任务/充电站是实体。路网提供"从 A 到 B 怎么走"，不做决策，只回答问题 |
| [02-decision-engine.md](02-decision-engine.md) | 决策引擎（算法层） | 可插拔的调度求解器框架。求解器只决定"在仓库选哪些任务装车"，其他全是共享模板。10 个求解器，含接力交接 |
| [03-simulation-engine.md](03-simulation-engine.md) | 仿真引擎（主循环） | 驱动系统运转的循环。每 tick 移动车辆、充电、生成任务、触发调度、广播状态 |
| [04-visualization.md](04-visualization.md) | 可视化 | 通过 WebSocket 接收状态，在地图上展示车辆路径和任务状态。只看不指挥 |
| [TOP_DOWN_ARCHITECTURE.md](TOP_DOWN_ARCHITECTURE.md) | 总览 | 四层架构从上到下的完整总览（已过时，仅供参考） |

建议阅读顺序：`01 → 02 → 03 → 04`
