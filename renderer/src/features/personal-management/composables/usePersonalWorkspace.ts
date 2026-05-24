import { readonly } from "vue";

export type PersonalSection = "overview" | "documents" | "planner" | "bookmarks" | "habits";

export interface WorkspaceMenuItem {
  key: PersonalSection;
  label: string;
  badge?: string;
}

export interface WorkspaceStatItem {
  key: string;
  label: string;
  value: string;
  meta: string;
  color: string;
}

export interface OverviewModuleCard {
  key: PersonalSection;
  title: string;
  description: string;
  hint: string;
  color: string;
}

export interface SnapshotItem {
  time: string;
  title: string;
  description: string;
  status: string;
  color: string;
}

export interface ActivityItem {
  module: string;
  item: string;
  status: string;
  source: string;
  updatedAt: string;
}

export interface DocumentNoteItem {
  category: string;
  title: string;
  status: string;
  summary: string;
  updatedAt: string;
}

export interface BlogDraftItem {
  title: string;
  stage: string;
  tags: readonly string[];
  updatedAt: string;
}

export interface QueueItem {
  title: string;
  description: string;
  color: string;
}

export interface HealthItem {
  label: string;
  value: string;
  color: string;
}

export interface PlannerTaskGroup {
  title: string;
  color: string;
  items: readonly string[];
}

export interface ReminderItem {
  title: string;
  deadline: string;
}

export interface PlanChangeItem {
  type: string;
  item: string;
  status: string;
  updatedAt: string;
}

export interface BookmarkGroupItem {
  title: string;
  description: string;
  count: string;
  color: string;
}

export interface BookmarkSiteItem {
  name: string;
  purpose: string;
  tag: string;
  frequency: string;
}

export interface QuickLinkItem {
  name: string;
  description: string;
  color: string;
}

export interface CleanupLinkItem {
  title: string;
  note: string;
}

export interface HabitItem {
  title: string;
  streak: string;
  completion: number;
  color: string;
}

export interface RitualItem {
  period: string;
  item: string;
  note: string;
}

export interface PersonalWorkspaceData {
  menuItems: readonly WorkspaceMenuItem[];
  overviewStats: readonly WorkspaceStatItem[];
  moduleCards: readonly OverviewModuleCard[];
  todaySnapshot: readonly SnapshotItem[];
  recentActivities: readonly ActivityItem[];
  documentStats: readonly WorkspaceStatItem[];
  documentNotes: readonly DocumentNoteItem[];
  blogDrafts: readonly BlogDraftItem[];
  publishQueue: readonly QueueItem[];
  documentHealth: readonly HealthItem[];
  documentActivities: readonly ActivityItem[];
  plannerStats: readonly WorkspaceStatItem[];
  plannerAgenda: readonly SnapshotItem[];
  plannerTaskGroups: readonly PlannerTaskGroup[];
  plannerReminders: readonly ReminderItem[];
  plannerChanges: readonly PlanChangeItem[];
  bookmarkStats: readonly WorkspaceStatItem[];
  bookmarkGroups: readonly BookmarkGroupItem[];
  bookmarkSites: readonly BookmarkSiteItem[];
  quickLinks: readonly QuickLinkItem[];
  cleanupLinks: readonly CleanupLinkItem[];
  bookmarkActivities: readonly PlanChangeItem[];
  habitStats: readonly WorkspaceStatItem[];
  habits: readonly HabitItem[];
  rituals: readonly RitualItem[];
}

const menuItems: WorkspaceMenuItem[] = [
  { key: "overview", label: "总览" },
  { key: "planner", label: "日历与待办" },
  { key: "documents", label: "文档中心", badge: "36" },
  { key: "bookmarks", label: "收藏网站" },
  { key: "habits", label: "习惯追踪" }
];

const overviewStats: WorkspaceStatItem[] = [
  { key: "docs", label: "文档中心", value: "248", meta: "Obsidian 笔记总量", color: "#3b82f6" },
  { key: "planner", label: "日历与待办", value: "11", meta: "今日任务数量", color: "#14b8a6" },
  { key: "bookmarks", label: "收藏网站", value: "62", meta: "常用链接总数", color: "#6366f1" },
  { key: "habits", label: "习惯追踪", value: "14 天", meta: "当前最长连续", color: "#8b5cf6" }
];

const moduleCards: OverviewModuleCard[] = [
  {
    key: "documents",
    title: "文档中心",
    description: "管理 Obsidian 笔记、博客草稿和发布节奏。",
    hint: "4 篇待发布",
    color: "#3b82f6"
  },
  {
    key: "planner",
    title: "日历与待办",
    description: "把月历、时间块和任务执行聚合在一起。",
    hint: "3 项高优先",
    color: "#14b8a6"
  },
  {
    key: "bookmarks",
    title: "收藏网站",
    description: "整理工具入口、灵感来源和学习站点。",
    hint: "8 个待清理",
    color: "#6366f1"
  }
];

const todaySnapshot: SnapshotItem[] = [
  { time: "08:30", title: "整理笔记", description: "把 Agent 学习路径和桌宠项目笔记继续合并归档。", status: "文档中心", color: "#3b82f6" },
  { time: "10:00", title: "确认今日排期", description: "检查月历中的固定安排，并锁定深度工作时间块。", status: "日历与待办", color: "#14b8a6" },
  { time: "14:00", title: "清理收藏站点", description: "删除重复链接，保留真正高价值的常用入口。", status: "收藏网站", color: "#6366f1" },
  { time: "19:30", title: "维护发布节奏", description: "推进 1 篇博客草稿到可发布状态。", status: "文档中心", color: "#8b5cf6" }
];

const recentActivities: ActivityItem[] = [
  { module: "文档", item: "Agent 学习路径笔记已更新", status: "已同步", source: "Obsidian", updatedAt: "1 小时前" },
  { module: "待办", item: "周一评审时间块已锁定", status: "已确认", source: "日历页", updatedAt: "今天" },
  { module: "收藏", item: "OpenAI Docs 已加入学习资料分组", status: "已整理", source: "收藏页", updatedAt: "昨天" },
  { module: "习惯", item: "夜间阅读连续达成 14 天", status: "保持中", source: "习惯页", updatedAt: "昨天" }
];

const documentStats: WorkspaceStatItem[] = [
  { key: "vault", label: "Obsidian 仓库", value: "248", meta: "本周新增 16 条笔记", color: "#3b82f6" },
  { key: "drafts", label: "博客草稿", value: "9", meta: "4 篇接近可发布", color: "#14b8a6" },
  { key: "published", label: "已发布文章", value: "37", meta: "近 30 天阅读上升", color: "#6366f1" },
  { key: "assets", label: "待归档素材", value: "58", meta: "截图、链接与灵感卡片", color: "#8b5cf6" }
];

const documentNotes: DocumentNoteItem[] = [
  { category: "知识库", title: "工作常用工具", status: "已同步", summary: "维护 SSH、Docker、Node 配置说明与排障记录。", updatedAt: "今天" },
  { category: "项目笔记", title: "AI Agent 学习路径", status: "整理中", summary: "整理小型 Agent 的概念、示例与架构拆解。", updatedAt: "今天" },
  { category: "灵感速记", title: "博客选题池", status: "待筛选", summary: "记录可写主题、标题草案与素材链接。", updatedAt: "昨天" },
  { category: "每日记录", title: "2026-05-24", status: "今日更新", summary: "记录今日开发进度、阻塞点与复盘。", updatedAt: "今天" }
];

const blogDrafts: BlogDraftItem[] = [
  { title: "为什么我开始认真学小型 Agent", stage: "待补图", tags: ["AI", "学习"], updatedAt: "今天" },
  { title: "桌宠项目复盘：从想法到可运行原型", stage: "编辑中", tags: ["项目总结"], updatedAt: "昨天" },
  { title: "Obsidian 作为个人系统的 3 个方法", stage: "待发布", tags: ["效率系统"], updatedAt: "2 天前" }
];

const publishQueue: QueueItem[] = [
  { title: "补齐文章首图与封面样式", description: "统一博客视觉输出，减少发布阻力。", color: "#3b82f6" },
  { title: "把 Agent 学习笔记整理成长文", description: "从零散记录变成可分享的结构化内容。", color: "#14b8a6" },
  { title: "清理旧草稿并合并重复选题", description: "让选题池更干净，避免长期堆积。", color: "#6366f1" }
];

const documentHealth: HealthItem[] = [
  { label: "笔记整理率", value: "76%", color: "#3b82f6" },
  { label: "博客发布率", value: "44%", color: "#14b8a6" },
  { label: "草稿积压", value: "9 篇", color: "#6366f1" },
  { label: "待处理素材", value: "58 条", color: "#8b5cf6" }
];

const documentActivities: ActivityItem[] = [
  { module: "笔记", item: "AI Agent 学习路径", status: "已更新", source: "Obsidian", updatedAt: "1 小时前" },
  { module: "博客", item: "小型 Agent 入门实践", status: "待补图", source: "博客草稿", updatedAt: "今天" },
  { module: "素材", item: "桌宠交互截图归档", status: "已收集", source: "素材池", updatedAt: "昨天" },
  { module: "博客", item: "Obsidian 工作流文章", status: "待发布", source: "博客草稿", updatedAt: "2 天前" }
];

const plannerStats: WorkspaceStatItem[] = [
  { key: "today", label: "今日任务", value: "11", meta: "3 项最高优先级", color: "#3b82f6" },
  { key: "blocks", label: "时间块", value: "6", meta: "2 段深度工作已锁定", color: "#14b8a6" },
  { key: "meetings", label: "会议提醒", value: "2", meta: "都在下午", color: "#6366f1" },
  { key: "delayed", label: "延期事项", value: "4", meta: "需要重新排期", color: "#8b5cf6" }
];

const plannerAgenda: SnapshotItem[] = [
  { time: "08:30", title: "晨间规划", description: "回顾日历、确认优先级、清理临时输入。", status: "今日排期", color: "#3b82f6" },
  { time: "10:00", title: "深度工作", description: "完成桌宠交互细节与状态切换。", status: "专注块", color: "#14b8a6" },
  { time: "14:00", title: "产品评审准备", description: "整理演示素材与周进度摘要。", status: "会议前置", color: "#6366f1" },
  { time: "19:30", title: "学习整理", description: "合并笔记并更新博客草稿。", status: "晚间维护", color: "#8b5cf6" }
];

const plannerTaskGroups: PlannerTaskGroup[] = [
  { title: "高优先", color: "#3b82f6", items: ["完成桌宠交互复盘", "整理周报素材", "确认周一会议议程"] },
  { title: "可顺延", color: "#6366f1", items: ["清理旧截图素材", "归档零散待办"] },
  { title: "低能耗任务", color: "#14b8a6", items: ["回复 2 封邮件", "补 1 条笔记标签"] }
];

const plannerReminders: ReminderItem[] = [
  { title: "未确认的会议地点", deadline: "今天 13:20 前处理" },
  { title: "作品集补图延后到周二", deadline: "避免占用今天深度工作" },
  { title: "阅读计划顺延 1 天", deadline: "为评审准备让路" }
];

const plannerChanges: PlanChangeItem[] = [
  { type: "任务", item: "完成桌宠交互复盘", status: "已置顶", updatedAt: "09:15" },
  { type: "日历", item: "周一评审已锁定时间块", status: "已确认", updatedAt: "10:40" },
  { type: "提醒", item: "作品集补图改到周二", status: "已延后", updatedAt: "11:10" },
  { type: "待办", item: "清理旧截图素材", status: "转为低优先", updatedAt: "12:00" }
];

const bookmarkStats: WorkspaceStatItem[] = [
  { key: "all", label: "收藏总数", value: "62", meta: "每天高频访问 14 个", color: "#3b82f6" },
  { key: "tools", label: "工具站点", value: "18", meta: "开发与效率工具", color: "#14b8a6" },
  { key: "inspiration", label: "灵感来源", value: "21", meta: "设计、产品、写作参考", color: "#6366f1" },
  { key: "cleanup", label: "待清理链接", value: "8", meta: "重复或失效待处理", color: "#8b5cf6" }
];

const bookmarkGroups: BookmarkGroupItem[] = [
  { title: "开发工具", description: "Vite、Electron、调试台、设计工具入口。", count: "12 个链接", color: "#3b82f6" },
  { title: "写作发布", description: "博客后台、图床、封面生成、SEO 检查。", count: "9 个链接", color: "#14b8a6" },
  { title: "灵感参考", description: "Awwwards、界面案例、产品分析与写作灵感。", count: "17 个链接", color: "#6366f1" },
  { title: "学习资料", description: "官方文档、课程、AI 研究与示例仓库。", count: "14 个链接", color: "#8b5cf6" },
  { title: "日常常用", description: "邮箱、日历、云盘、翻译、搜索。", count: "10 个链接", color: "#3b82f6" }
];

const bookmarkSites: BookmarkSiteItem[] = [
  { name: "Obsidian Publish / 博客后台", purpose: "内容发布与更新", tag: "写作", frequency: "每天" },
  { name: "GitHub", purpose: "代码托管与仓库检索", tag: "开发", frequency: "每天" },
  { name: "Awwwards / Godly", purpose: "界面与视觉参考", tag: "灵感", frequency: "每周" },
  { name: "OpenAI Docs", purpose: "模型与 API 文档", tag: "学习", frequency: "高频" }
];

const quickLinks: QuickLinkItem[] = [
  { name: "Obsidian Vault", description: "写笔记、整理知识库", color: "#3b82f6" },
  { name: "博客后台", description: "发布文章与更新页面", color: "#14b8a6" },
  { name: "GitHub", description: "查看仓库、Issue 与提交记录", color: "#6366f1" },
  { name: "翻译 / 搜索", description: "处理临时查阅与语言问题", color: "#8b5cf6" }
];

const cleanupLinks: CleanupLinkItem[] = [
  { title: "旧版图床入口", note: "疑似可替换，过去 30 天未打开" },
  { title: "重复的设计灵感网站收藏", note: "与现有分组高度重合" },
  { title: "已失效的教程站点", note: "需要删除或补新地址" }
];

const bookmarkActivities: PlanChangeItem[] = [
  { type: "新增", item: "OpenAI Docs", status: "加入学习资料", updatedAt: "今天" },
  { type: "整理", item: "Awwwards / Godly", status: "合并到灵感参考", updatedAt: "昨天" },
  { type: "归档", item: "旧版图床入口", status: "标记为待删除", updatedAt: "2 天前" },
  { type: "更新", item: "博客后台", status: "补充备注与标签", updatedAt: "3 天前" }
];

const habitStats: WorkspaceStatItem[] = [
  { key: "streak", label: "连续记录", value: "14 天", meta: "夜间阅读保持中", color: "#8b5cf6" },
  { key: "done", label: "今日完成", value: "7 / 9", meta: "已完成大部分基础习惯", color: "#14b8a6" },
  { key: "focus", label: "晨间稳定度", value: "82%", meta: "本周最稳定的节奏", color: "#3b82f6" },
  { key: "sleep", label: "睡眠目标", value: "5 / 7", meta: "继续降低熬夜次数", color: "#6366f1" }
];

const habits: HabitItem[] = [
  { title: "夜间阅读", streak: "14 天", completion: 92, color: "#8b5cf6" },
  { title: "晨间规划", streak: "9 天", completion: 88, color: "#3b82f6" },
  { title: "Inbox 清零", streak: "6 天", completion: 66, color: "#14b8a6" },
  { title: "12 点前睡", streak: "4 天", completion: 58, color: "#6366f1" }
];

const rituals: RitualItem[] = [
  { period: "早晨", item: "打开总览页 + 清空临时输入", note: "先确保计划和文档是同步的" },
  { period: "下午", item: "检查待办与会议提醒", note: "避免高优先事项被临时消息打断" },
  { period: "晚上", item: "整理文档与收藏链接", note: "为第二天保留一个干净的工作台" }
];

export function usePersonalWorkspace() {
  return {
    menuItems: readonly(menuItems),
    overviewStats: readonly(overviewStats),
    moduleCards: readonly(moduleCards),
    todaySnapshot: readonly(todaySnapshot),
    recentActivities: readonly(recentActivities),
    documentStats: readonly(documentStats),
    documentNotes: readonly(documentNotes),
    blogDrafts: readonly(blogDrafts),
    publishQueue: readonly(publishQueue),
    documentHealth: readonly(documentHealth),
    documentActivities: readonly(documentActivities),
    plannerStats: readonly(plannerStats),
    plannerAgenda: readonly(plannerAgenda),
    plannerTaskGroups: readonly(plannerTaskGroups),
    plannerReminders: readonly(plannerReminders),
    plannerChanges: readonly(plannerChanges),
    bookmarkStats: readonly(bookmarkStats),
    bookmarkGroups: readonly(bookmarkGroups),
    bookmarkSites: readonly(bookmarkSites),
    quickLinks: readonly(quickLinks),
    cleanupLinks: readonly(cleanupLinks),
    bookmarkActivities: readonly(bookmarkActivities),
    habitStats: readonly(habitStats),
    habits: readonly(habits),
    rituals: readonly(rituals)
  };
}
