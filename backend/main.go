package main

import (
	"encoding/json"
	"log"
	"net/http"
	"time"
)

type PersonalSection string

const (
	SectionOverview  PersonalSection = "overview"
	SectionDocuments PersonalSection = "documents"
	SectionPlanner   PersonalSection = "planner"
	SectionBookmarks PersonalSection = "bookmarks"
	SectionHabits    PersonalSection = "habits"
)

type WorkspaceMenuItem struct {
	Key   PersonalSection `json:"key"`
	Label string          `json:"label"`
	Badge string          `json:"badge,omitempty"`
}

type WorkspaceStatItem struct {
	Key   string `json:"key"`
	Label string `json:"label"`
	Value string `json:"value"`
	Meta  string `json:"meta"`
	Color string `json:"color"`
}

type OverviewModuleCard struct {
	Key         PersonalSection `json:"key"`
	Title       string          `json:"title"`
	Description string          `json:"description"`
	Hint        string          `json:"hint"`
	Color       string          `json:"color"`
}

type SnapshotItem struct {
	Time        string `json:"time"`
	Title       string `json:"title"`
	Description string `json:"description"`
	Status      string `json:"status"`
	Color       string `json:"color"`
}

type ActivityItem struct {
	Module    string `json:"module"`
	Item      string `json:"item"`
	Status    string `json:"status"`
	Source    string `json:"source"`
	UpdatedAt string `json:"updatedAt"`
}

type DocumentNoteItem struct {
	Category  string `json:"category"`
	Title     string `json:"title"`
	Status    string `json:"status"`
	Summary   string `json:"summary"`
	UpdatedAt string `json:"updatedAt"`
}

type BlogDraftItem struct {
	Title     string   `json:"title"`
	Stage     string   `json:"stage"`
	Tags      []string `json:"tags"`
	UpdatedAt string   `json:"updatedAt"`
}

type QueueItem struct {
	Title       string `json:"title"`
	Description string `json:"description"`
	Color       string `json:"color"`
}

type HealthItem struct {
	Label string `json:"label"`
	Value string `json:"value"`
	Color string `json:"color"`
}

type PlannerTaskGroup struct {
	Title string   `json:"title"`
	Color string   `json:"color"`
	Items []string `json:"items"`
}

type ReminderItem struct {
	Title    string `json:"title"`
	Deadline string `json:"deadline"`
}

type PlanChangeItem struct {
	Type      string `json:"type"`
	Item      string `json:"item"`
	Status    string `json:"status"`
	UpdatedAt string `json:"updatedAt"`
}

type BookmarkGroupItem struct {
	Title       string `json:"title"`
	Description string `json:"description"`
	Count       string `json:"count"`
	Color       string `json:"color"`
}

type BookmarkSiteItem struct {
	Name      string `json:"name"`
	Purpose   string `json:"purpose"`
	Tag       string `json:"tag"`
	Frequency string `json:"frequency"`
}

type QuickLinkItem struct {
	Name        string `json:"name"`
	Description string `json:"description"`
	Color       string `json:"color"`
}

type CleanupLinkItem struct {
	Title string `json:"title"`
	Note  string `json:"note"`
}

type HabitItem struct {
	Title      string `json:"title"`
	Streak     string `json:"streak"`
	Completion int    `json:"completion"`
	Color      string `json:"color"`
}

type RitualItem struct {
	Period string `json:"period"`
	Item   string `json:"item"`
	Note   string `json:"note"`
}

type WorkspacePayload struct {
	MenuItems          []WorkspaceMenuItem  `json:"menuItems"`
	OverviewStats      []WorkspaceStatItem  `json:"overviewStats"`
	ModuleCards        []OverviewModuleCard `json:"moduleCards"`
	TodaySnapshot      []SnapshotItem       `json:"todaySnapshot"`
	RecentActivities   []ActivityItem       `json:"recentActivities"`
	DocumentStats      []WorkspaceStatItem  `json:"documentStats"`
	DocumentNotes      []DocumentNoteItem   `json:"documentNotes"`
	BlogDrafts         []BlogDraftItem      `json:"blogDrafts"`
	PublishQueue       []QueueItem          `json:"publishQueue"`
	DocumentHealth     []HealthItem         `json:"documentHealth"`
	DocumentActivities []ActivityItem       `json:"documentActivities"`
	PlannerStats       []WorkspaceStatItem  `json:"plannerStats"`
	PlannerAgenda      []SnapshotItem       `json:"plannerAgenda"`
	PlannerTaskGroups  []PlannerTaskGroup   `json:"plannerTaskGroups"`
	PlannerReminders   []ReminderItem       `json:"plannerReminders"`
	PlannerChanges     []PlanChangeItem     `json:"plannerChanges"`
	BookmarkStats      []WorkspaceStatItem  `json:"bookmarkStats"`
	BookmarkGroups     []BookmarkGroupItem  `json:"bookmarkGroups"`
	BookmarkSites      []BookmarkSiteItem   `json:"bookmarkSites"`
	QuickLinks         []QuickLinkItem      `json:"quickLinks"`
	CleanupLinks       []CleanupLinkItem    `json:"cleanupLinks"`
	BookmarkActivities []PlanChangeItem     `json:"bookmarkActivities"`
	HabitStats         []WorkspaceStatItem  `json:"habitStats"`
	Habits             []HabitItem          `json:"habits"`
	Rituals            []RitualItem         `json:"rituals"`
}

func workspacePayload() WorkspacePayload {
	return WorkspacePayload{
		MenuItems: []WorkspaceMenuItem{
			{Key: SectionOverview, Label: "总览"},
			{Key: SectionPlanner, Label: "日历与待办"},
			{Key: SectionDocuments, Label: "文档中心", Badge: "36"},
			{Key: SectionBookmarks, Label: "收藏网站"},
			{Key: SectionHabits, Label: "习惯追踪"},
		},
		OverviewStats: []WorkspaceStatItem{
			{Key: "docs", Label: "文档中心", Value: "248", Meta: "Obsidian 笔记总量", Color: "#3b82f6"},
			{Key: "planner", Label: "日历与待办", Value: "11", Meta: "今日任务数量", Color: "#14b8a6"},
			{Key: "bookmarks", Label: "收藏网站", Value: "62", Meta: "常用链接总数", Color: "#6366f1"},
			{Key: "habits", Label: "习惯追踪", Value: "14 天", Meta: "当前最长连续", Color: "#8b5cf6"},
		},
		ModuleCards: []OverviewModuleCard{
			{Key: SectionDocuments, Title: "文档中心", Description: "管理 Obsidian 笔记、博客草稿和发布节奏。", Hint: "4 篇待发布", Color: "#3b82f6"},
			{Key: SectionPlanner, Title: "日历与待办", Description: "把月历、时间块和任务执行聚合在一起。", Hint: "3 项高优先", Color: "#14b8a6"},
			{Key: SectionBookmarks, Title: "收藏网站", Description: "整理工具入口、灵感来源和学习站点。", Hint: "8 个待清理", Color: "#6366f1"},
		},
		TodaySnapshot: []SnapshotItem{
			{Time: "08:30", Title: "整理笔记", Description: "把 Agent 学习路径和桌宠项目笔记继续合并归档。", Status: "文档中心", Color: "#3b82f6"},
			{Time: "10:00", Title: "确认今日排期", Description: "检查月历中的固定安排，并锁定深度工作时间块。", Status: "日历与待办", Color: "#14b8a6"},
			{Time: "14:00", Title: "清理收藏站点", Description: "删除重复链接，保留真正高价值的常用入口。", Status: "收藏网站", Color: "#6366f1"},
			{Time: "19:30", Title: "维护发布节奏", Description: "推进 1 篇博客草稿到可发布状态。", Status: "文档中心", Color: "#8b5cf6"},
		},
		RecentActivities: []ActivityItem{
			{Module: "文档", Item: "Agent 学习路径笔记已更新", Status: "已同步", Source: "Obsidian", UpdatedAt: "1 小时前"},
			{Module: "待办", Item: "周一评审时间块已锁定", Status: "已确认", Source: "日历页", UpdatedAt: "今天"},
			{Module: "收藏", Item: "OpenAI Docs 已加入学习资料分组", Status: "已整理", Source: "收藏页", UpdatedAt: "昨天"},
			{Module: "习惯", Item: "夜间阅读连续达成 14 天", Status: "保持中", Source: "习惯页", UpdatedAt: "昨天"},
		},
		DocumentStats: []WorkspaceStatItem{
			{Key: "vault", Label: "Obsidian 仓库", Value: "248", Meta: "本周新增 16 条笔记", Color: "#3b82f6"},
			{Key: "drafts", Label: "博客草稿", Value: "9", Meta: "4 篇接近可发布", Color: "#14b8a6"},
			{Key: "published", Label: "已发布文章", Value: "37", Meta: "近 30 天阅读上升", Color: "#6366f1"},
			{Key: "assets", Label: "待归档素材", Value: "58", Meta: "截图、链接与灵感卡片", Color: "#8b5cf6"},
		},
		DocumentNotes: []DocumentNoteItem{
			{Category: "知识库", Title: "工作常用工具", Status: "已同步", Summary: "维护 SSH、Docker、Node 配置说明与排障记录。", UpdatedAt: "今天"},
			{Category: "项目笔记", Title: "AI Agent 学习路径", Status: "整理中", Summary: "整理小型 Agent 的概念、示例与架构拆解。", UpdatedAt: "今天"},
			{Category: "灵感速记", Title: "博客选题池", Status: "待筛选", Summary: "记录可写主题、标题草案与素材链接。", UpdatedAt: "昨天"},
			{Category: "每日记录", Title: "2026-05-24", Status: "今日更新", Summary: "记录今日开发进度、阻塞点与复盘。", UpdatedAt: "今天"},
		},
		BlogDrafts: []BlogDraftItem{
			{Title: "为什么我开始认真学小型 Agent", Stage: "待补图", Tags: []string{"AI", "学习"}, UpdatedAt: "今天"},
			{Title: "桌宠项目复盘：从想法到可运行原型", Stage: "编辑中", Tags: []string{"项目总结"}, UpdatedAt: "昨天"},
			{Title: "Obsidian 作为个人系统的 3 个方法", Stage: "待发布", Tags: []string{"效率系统"}, UpdatedAt: "2 天前"},
		},
		PublishQueue: []QueueItem{
			{Title: "补齐文章首图与封面样式", Description: "统一博客视觉输出，减少发布阻力。", Color: "#3b82f6"},
			{Title: "把 Agent 学习笔记整理成长文", Description: "从零散记录变成可分享的结构化内容。", Color: "#14b8a6"},
			{Title: "清理旧草稿并合并重复选题", Description: "让选题池更干净，避免长期堆积。", Color: "#6366f1"},
		},
		DocumentHealth: []HealthItem{
			{Label: "笔记整理率", Value: "76%", Color: "#3b82f6"},
			{Label: "博客发布率", Value: "44%", Color: "#14b8a6"},
			{Label: "草稿积压", Value: "9 篇", Color: "#6366f1"},
			{Label: "待处理素材", Value: "58 条", Color: "#8b5cf6"},
		},
		DocumentActivities: []ActivityItem{
			{Module: "笔记", Item: "AI Agent 学习路径", Status: "已更新", Source: "Obsidian", UpdatedAt: "1 小时前"},
			{Module: "博客", Item: "小型 Agent 入门实践", Status: "待补图", Source: "博客草稿", UpdatedAt: "今天"},
			{Module: "素材", Item: "桌宠交互截图归档", Status: "已收集", Source: "素材池", UpdatedAt: "昨天"},
			{Module: "博客", Item: "Obsidian 工作流文章", Status: "待发布", Source: "博客草稿", UpdatedAt: "2 天前"},
		},
		PlannerStats: []WorkspaceStatItem{
			{Key: "today", Label: "今日任务", Value: "11", Meta: "3 项最高优先级", Color: "#3b82f6"},
			{Key: "blocks", Label: "时间块", Value: "6", Meta: "2 段深度工作已锁定", Color: "#14b8a6"},
			{Key: "meetings", Label: "会议提醒", Value: "2", Meta: "都在下午", Color: "#6366f1"},
			{Key: "delayed", Label: "延期事项", Value: "4", Meta: "需要重新排期", Color: "#8b5cf6"},
		},
		PlannerAgenda: []SnapshotItem{
			{Time: "08:30", Title: "晨间规划", Description: "回顾日历、确认优先级、清理临时输入。", Status: "今日排期", Color: "#3b82f6"},
			{Time: "10:00", Title: "深度工作", Description: "完成桌宠交互细节与状态切换。", Status: "专注块", Color: "#14b8a6"},
			{Time: "14:00", Title: "产品评审准备", Description: "整理演示素材与周进度摘要。", Status: "会议前置", Color: "#6366f1"},
			{Time: "19:30", Title: "学习整理", Description: "合并笔记并更新博客草稿。", Status: "晚间维护", Color: "#8b5cf6"},
		},
		PlannerTaskGroups: []PlannerTaskGroup{
			{Title: "高优先", Color: "#3b82f6", Items: []string{"完成桌宠交互复盘", "整理周报素材", "确认周一会议议程"}},
			{Title: "可顺延", Color: "#6366f1", Items: []string{"清理旧截图素材", "归档零散待办"}},
			{Title: "低能耗任务", Color: "#14b8a6", Items: []string{"回复 2 封邮件", "补 1 条笔记标签"}},
		},
		PlannerReminders: []ReminderItem{
			{Title: "未确认的会议地点", Deadline: "今天 13:20 前处理"},
			{Title: "作品集补图延后到周二", Deadline: "避免占用今天深度工作"},
			{Title: "阅读计划顺延 1 天", Deadline: "为评审准备让路"},
		},
		PlannerChanges: []PlanChangeItem{
			{Type: "任务", Item: "完成桌宠交互复盘", Status: "已置顶", UpdatedAt: "09:15"},
			{Type: "日历", Item: "周一评审已锁定时间块", Status: "已确认", UpdatedAt: "10:40"},
			{Type: "提醒", Item: "作品集补图改到周二", Status: "已延后", UpdatedAt: "11:10"},
			{Type: "待办", Item: "清理旧截图素材", Status: "转为低优先", UpdatedAt: "12:00"},
		},
		BookmarkStats: []WorkspaceStatItem{
			{Key: "all", Label: "收藏总数", Value: "62", Meta: "每天高频访问 14 个", Color: "#3b82f6"},
			{Key: "tools", Label: "工具站点", Value: "18", Meta: "开发与效率工具", Color: "#14b8a6"},
			{Key: "inspiration", Label: "灵感来源", Value: "21", Meta: "设计、产品、写作参考", Color: "#6366f1"},
			{Key: "cleanup", Label: "待清理链接", Value: "8", Meta: "重复或失效待处理", Color: "#8b5cf6"},
		},
		BookmarkGroups: []BookmarkGroupItem{
			{Title: "开发工具", Description: "Vite、Electron、调试台、设计工具入口。", Count: "12 个链接", Color: "#3b82f6"},
			{Title: "写作发布", Description: "博客后台、图床、封面生成、SEO 检查。", Count: "9 个链接", Color: "#14b8a6"},
			{Title: "灵感参考", Description: "Awwwards、界面案例、产品分析与写作灵感。", Count: "17 个链接", Color: "#6366f1"},
			{Title: "学习资料", Description: "官方文档、课程、AI 研究与示例仓库。", Count: "14 个链接", Color: "#8b5cf6"},
			{Title: "日常常用", Description: "邮箱、日历、云盘、翻译、搜索。", Count: "10 个链接", Color: "#3b82f6"},
		},
		BookmarkSites: []BookmarkSiteItem{
			{Name: "Obsidian Publish / 博客后台", Purpose: "内容发布与更新", Tag: "写作", Frequency: "每天"},
			{Name: "GitHub", Purpose: "代码托管与仓库检索", Tag: "开发", Frequency: "每天"},
			{Name: "Awwwards / Godly", Purpose: "界面与视觉参考", Tag: "灵感", Frequency: "每周"},
			{Name: "OpenAI Docs", Purpose: "模型与 API 文档", Tag: "学习", Frequency: "高频"},
		},
		QuickLinks: []QuickLinkItem{
			{Name: "Obsidian Vault", Description: "写笔记、整理知识库", Color: "#3b82f6"},
			{Name: "博客后台", Description: "发布文章与更新页面", Color: "#14b8a6"},
			{Name: "GitHub", Description: "查看仓库、Issue 与提交记录", Color: "#6366f1"},
			{Name: "翻译 / 搜索", Description: "处理临时查阅与语言问题", Color: "#8b5cf6"},
		},
		CleanupLinks: []CleanupLinkItem{
			{Title: "旧版图床入口", Note: "疑似可替换，过去 30 天未打开"},
			{Title: "重复的设计灵感网站收藏", Note: "与现有分组高度重合"},
			{Title: "已失效的教程站点", Note: "需要删除或补新地址"},
		},
		BookmarkActivities: []PlanChangeItem{
			{Type: "新增", Item: "OpenAI Docs", Status: "加入学习资料", UpdatedAt: "今天"},
			{Type: "整理", Item: "Awwwards / Godly", Status: "合并到灵感参考", UpdatedAt: "昨天"},
			{Type: "归档", Item: "旧版图床入口", Status: "标记为待删除", UpdatedAt: "2 天前"},
			{Type: "更新", Item: "博客后台", Status: "补充备注与标签", UpdatedAt: "3 天前"},
		},
		HabitStats: []WorkspaceStatItem{
			{Key: "streak", Label: "连续记录", Value: "14 天", Meta: "夜间阅读保持中", Color: "#8b5cf6"},
			{Key: "done", Label: "今日完成", Value: "7 / 9", Meta: "已完成大部分基础习惯", Color: "#14b8a6"},
			{Key: "focus", Label: "晨间稳定度", Value: "82%", Meta: "本周最稳定的节奏", Color: "#3b82f6"},
			{Key: "sleep", Label: "睡眠目标", Value: "5 / 7", Meta: "继续降低熬夜次数", Color: "#6366f1"},
		},
		Habits: []HabitItem{
			{Title: "夜间阅读", Streak: "14 天", Completion: 92, Color: "#8b5cf6"},
			{Title: "晨间规划", Streak: "9 天", Completion: 88, Color: "#3b82f6"},
			{Title: "Inbox 清零", Streak: "6 天", Completion: 66, Color: "#14b8a6"},
			{Title: "12 点前睡", Streak: "4 天", Completion: 58, Color: "#6366f1"},
		},
		Rituals: []RitualItem{
			{Period: "早晨", Item: "打开总览页 + 清空临时输入", Note: "先确保计划和文档是同步的"},
			{Period: "下午", Item: "检查待办与会议提醒", Note: "避免高优先事项被临时消息打断"},
			{Period: "晚上", Item: "整理文档与收藏链接", Note: "为第二天保留一个干净的工作台"},
		},
	}
}

func withCORS(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func workspaceHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	_ = json.NewEncoder(w).Encode(workspacePayload())
}

func healthHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	_ = json.NewEncoder(w).Encode(map[string]string{
		"ok":      "true",
		"service": "personalmanagement-backend",
		"now":     time.Now().Format(time.RFC3339),
	})
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("/api/health", healthHandler)
	mux.HandleFunc("/api/workspace", workspaceHandler)

	addr := ":8080"
	log.Printf("personalmanagement backend listening on http://127.0.0.1%s", addr)
	if err := http.ListenAndServe(addr, withCORS(mux)); err != nil {
		log.Fatal(err)
	}
}
