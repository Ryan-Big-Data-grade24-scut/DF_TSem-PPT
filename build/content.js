// ============================================================
// PPT 内容配置
// ============================================================
// 改文字改这里，然后运行 node build-ppt.js
// ============================================================

module.exports = {

  // ---- S1: 封面 ----
  cover: {
    main: "NEFT",
    subtitle: "新能源物流车队协同调度系统",
    desc: "基于图结构的 10 种调度策略设计与对比实验",
    members: "Funny Ryan / Dame time / Chally / 无(组员)",
    advisor: "贾亚晖",
  },

  // ---- S2: 问题拆解 ----
  problem: {
    header: "问题理解：带约束的在线调度问题",
    core: '路网是图，车是智能体，任务是动态到达的。每次调度是"走一步看一步"。',
    layers: [
      { title: "① 图结构层",
        desc: "路网建模为有向加权图\n节点=路口，边=道路，权重=距离\nOSM 真实数据 + 强连通剪枝\nDijkstra 最短路径寻路" },
      { title: "② 约束层",
        desc: "电量上限 · 载重上限\n充电站排队 · 负荷压力\n任务截止时间 · 优先级\n9 种车辆状态机" },
      { title: "③ 决策层",
        desc: "每 tick 触发一次调度\n拍快照 → 算法决策 → 输出指令\n不直接改数据（Command 模式）\n执行层落地 + 电量兜底" },
    ],
  },

  // ---- S3: 系统架构 ----
  architecture: {
    header: "系统架构",
    layers: [
      { name: "可视化层", desc: "高德地图实时展示 · WebSocket 推送 · 沿路移动" },
      { name: "仿真引擎", desc: "驱动系统运转 · 每 tick 推进移动/充电 · 生成任务 · 触发调度 · 广播状态" },
      { name: "决策引擎", desc: "10 种调度策略 · 共享模板 + 可插拔求解器 · 输入快照 · 输出指令 · 不碰数据" },
      { name: "世界模型", desc: "图结构路网 · 车辆/任务/充电站 · Dijkstra 寻路 · 强连通剪枝" },
    ],
  },

  // ---- S4: 设计核心 + 策略框架 ----
  design: {
    header: "调度框架设计",
    core: '90% 共享模板 + 10% 策略差异：策略只决定"选什么任务装上车"，电量检查、路径排序、执行落地全是模板',
    categories: [
      { title: "贪心基线 (4种)", color: "065A82",
        items: ["Nearest Task First", "Priority First", "Heaviest Task First", "Earliest Deadline First"],
        note: "排序依据不同，贪心装车" },
      { title: "评分搜索 (3种)", color: "1C7293",
        items: ["DFS Score Search", "SA Score Search", "RL Batch"],
        note: "搜索最优子集的方式不同" },
      { title: "聚类规划 (2种)", color: "02C39A",
        items: ["Regional Planning", "Cluster Auction MAS"],
        note: "先 K-means 聚包再分配" },
      { title: "协同交接 (1种)", color: "0D4F3C",
        items: ["Relay Handoff"],
        note: "路上协商换货，用到 handoff/goto_node" },
    ],
  },

  // ---- S5: 策略对比 ----
  resultsCompare: {
    header: "实验结果 ①：策略对比",
    sub: "中规模 (6车·80任务) · 同 seed replay，差异只来自策略本身",
    headers: ["策略", "总分", "按时率"],
    rows: [
      ["DFS Score Search", "3824", "53%"],
      ["RL Batch",         "3795", "53%"],
      ["SA Score Search",  "3716", "51%"],
      ["Nearest Task First","3377", "57%"],
      ["Earliest Deadline First", "1716", "47%"],
    ],
    insight: "搜索型明显领先；最近贪心意外能打；只看截止时间最差——空间因素 > 时间因素",
  },

  // ---- S6: 规模对比 ----
  resultsScale: {
    header: "实验结果 ②：规模对比",
    sub: "没有一种策略通吃所有规模——算法选择依赖问题规模",
    scales: [
      { label: "小规模", config: "3车·1站·20任务", best: "RL Batch", score: "1262",
        insight: "差距不大，完成率均100%" },
      { label: "中规模", config: "6车·2站·80任务", best: "DFS Score", score: "3824",
        insight: "搜索型明显领先" },
      { label: "大规模", config: "12车·4站·200任务", best: "Cluster MAS", score: "3279",
        insight: "多智能体才展现优势" },
    ],
    insight: "小规模差距不大，中规模 DFS 赢，大规模多智能体拍卖反超",
  },

  // ---- S7: Gurobi 对比 ----
  resultsGurobi: {
    header: "实验结果 ③：动态 vs 静态（Gurobi）",
    sub: "额外用 Gurobi 求解静态最优，发现反直觉结论",
    headers: ["规模", "Gurobi", "最佳动态", "谁赢"],
    rows: [
      ["小规模", "877", "1262", "✅ 动态胜"],
      ["中规模", "3003", "3824", "✅ 动态胜"],
      ["大规模", "4407", "3279", "⚖️ 不可比"],
    ],
    insight: "中小规模下动态策略得分超过 Gurobi 静态最优——模型精度和算法强度一样重要",
  },

  // ---- S9: 反思 ----
  reflections: {
    header: "思考与反思",
    items: [
      { title: "公平对比需要基础设施",
        body: "没同 seed replay，分不清策略差异还是随机噪声。实验方法论和算法本身一样重要。" },
      { title: "算法选择依赖规模",
        body: "DFS 中规模强，MAS 大规模反超。没有通吃策略——实验告诉我们的，不是靠猜的。" },
      { title: "最优 ≠ 实际最好",
        body: "Gurobi 静态最优在动态评分下不如简单贪心。模型精度和算法强度同样重要。" },
    ],
  },

  // ---- S10: 结尾 ----
  ending: {
    thanks: "谢谢！",
    qa: "欢迎提问",
    items: [
      "基于广州番禺真实路网构建图结构，强连通剪枝，全图可达",
      "10 种调度策略覆盖 4 类范式，从贪心到接力交接",
      "同 seed 公平对比实验 + Gurobi 静态对照",
      "高德地图实时可视化，WebSocket 沿路移动展示",
    ],
  },

};
