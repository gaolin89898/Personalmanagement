package app

import (
	"strings"
	"sync"
	"time"
)

type Store struct {
	mu             sync.RWMutex
	nextDocumentID int
	nextTaskID     int
	nextBookmarkID int
	documents      []Document
	tasks          []Task
	bookmarks      []Bookmark
}

func NewStore() *Store {
	return &Store{
		nextDocumentID: 5,
		nextTaskID:     4,
		nextBookmarkID: 5,
		documents: []Document{
			{ID: 1, Title: "Agent 学习路径", Status: "待发布", Location: "Obsidian / Drafts", Summary: "补充示例和最终结论，准备发布。", NextStep: "替换示例截图", Tags: []string{"AI", "写作"}, Updated: "今天 09:20"},
			{ID: 2, Title: "桌宠项目复盘", Status: "整理中", Location: "项目笔记", Summary: "合并交互记录，删掉重复截图。", NextStep: "整理关键决策", Tags: []string{"项目复盘"}, Updated: "昨天"},
			{ID: 3, Title: "Electron 工具清单", Status: "草稿", Location: "开发文档", Summary: "补充启动流程和常用命令。", NextStep: "补全命令示例", Tags: []string{"开发"}, Updated: "周六"},
			{ID: 4, Title: "AI 研究摘要", Status: "草稿", Location: "资料收集", Summary: "整理引用来源和模型对比。", NextStep: "合并重复引用", Tags: []string{"学习资料"}, Updated: "上周"},
		},
		tasks: []Task{
			{ID: 1, Title: "完成桌宠交互复盘", Description: "保留关键决策，整理为一页说明。", Priority: "高优先", Schedule: "今天", TimeBlock: "09:30 - 10:30", Reminder: true},
			{ID: 2, Title: "评审个人管理台设计", Description: "确认复杂度，删掉低价值模块。", Priority: "高优先", Schedule: "今天", TimeBlock: "14:00 - 15:30", Reminder: true},
			{ID: 3, Title: "阅读计划顺延", Description: "避免挤占今天的深度工作时间。", Priority: "低优先", Schedule: "明天", TimeBlock: "未排", Reminder: false},
		},
		bookmarks: []Bookmark{
			{ID: 1, Name: "Obsidian Vault", URL: "obsidian://open", Description: "写笔记、整理知识库", Group: "日常常用", Tags: []string{"写作"}, VisitCount: 42},
			{ID: 2, Name: "GitHub", URL: "https://github.com", Description: "代码托管与 Issue", Group: "开发工具", Tags: []string{"开发"}, VisitCount: 35},
			{ID: 3, Name: "OpenAI Docs", URL: "https://platform.openai.com/docs", Description: "模型与 API 文档", Group: "学习资料", Tags: []string{"AI", "API"}, VisitCount: 16},
			{ID: 4, Name: "旧版图床入口", URL: "https://legacy.example.com", Description: "30 天未打开", Group: "待清理", Tags: []string{"图片"}, VisitCount: 1, Cleanup: true},
		},
	}
}

func (s *Store) Dashboard() DashboardResponse {
	s.mu.RLock()
	defer s.mu.RUnlock()

	return DashboardResponse{
		Focus:     cloneTasks(s.tasks),
		Documents: cloneDocuments(s.documents),
		Tasks:     cloneTasks(s.tasks),
		Bookmarks: cloneBookmarks(s.bookmarks),
	}
}

func (s *Store) Documents(status string) []Document {
	s.mu.RLock()
	defer s.mu.RUnlock()

	if status == "" || status == "全部" {
		return cloneDocuments(s.documents)
	}

	var out []Document
	for _, document := range s.documents {
		if document.Status == status {
			out = append(out, document)
		}
	}
	return out
}

func (s *Store) CreateDocument(req CreateDocumentRequest) Document {
	s.mu.Lock()
	defer s.mu.Unlock()

	document := Document{
		ID:       s.nextDocumentID,
		Title:    strings.TrimSpace(req.Title),
		Status:   defaultString(req.Status, "草稿"),
		Location: strings.TrimSpace(req.Location),
		Summary:  strings.TrimSpace(req.Summary),
		NextStep: strings.TrimSpace(req.NextStep),
		Tags:     req.Tags,
		Updated:  "刚刚",
	}
	s.nextDocumentID++
	s.documents = append([]Document{document}, s.documents...)
	return document
}

func (s *Store) DeleteDocument(id int) bool {
	s.mu.Lock()
	defer s.mu.Unlock()

	for i, document := range s.documents {
		if document.ID == id {
			s.documents = append(s.documents[:i], s.documents[i+1:]...)
			return true
		}
	}
	return false
}

func (s *Store) Tasks(schedule string) []Task {
	s.mu.RLock()
	defer s.mu.RUnlock()

	if schedule == "" || schedule == "全部" {
		return cloneTasks(s.tasks)
	}

	var out []Task
	for _, task := range s.tasks {
		if task.Schedule == schedule {
			out = append(out, task)
		}
	}
	return out
}

func (s *Store) CreateTask(req CreateTaskRequest) Task {
	s.mu.Lock()
	defer s.mu.Unlock()

	task := Task{
		ID:          s.nextTaskID,
		Title:       strings.TrimSpace(req.Title),
		Description: strings.TrimSpace(req.Description),
		Priority:    defaultString(req.Priority, "中优先"),
		Schedule:    defaultString(req.Schedule, "今天"),
		TimeBlock:   defaultString(req.TimeBlock, "未排"),
		Reminder:    req.Reminder,
	}
	s.nextTaskID++
	s.tasks = append(s.tasks, task)
	return task
}

func (s *Store) ToggleTask(id int) (Task, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()

	for i := range s.tasks {
		if s.tasks[i].ID == id {
			s.tasks[i].Done = !s.tasks[i].Done
			return s.tasks[i], true
		}
	}
	return Task{}, false
}

func (s *Store) DeleteTask(id int) bool {
	s.mu.Lock()
	defer s.mu.Unlock()

	for i, task := range s.tasks {
		if task.ID == id {
			s.tasks = append(s.tasks[:i], s.tasks[i+1:]...)
			return true
		}
	}
	return false
}

func (s *Store) Bookmarks(group string) []Bookmark {
	s.mu.RLock()
	defer s.mu.RUnlock()

	if group == "" || group == "全部" {
		return cloneBookmarks(s.bookmarks)
	}

	var out []Bookmark
	for _, bookmark := range s.bookmarks {
		if bookmark.Group == group {
			out = append(out, bookmark)
		}
	}
	return out
}

func (s *Store) CreateBookmark(req CreateBookmarkRequest) Bookmark {
	s.mu.Lock()
	defer s.mu.Unlock()

	bookmark := Bookmark{
		ID:          s.nextBookmarkID,
		Name:        strings.TrimSpace(req.Name),
		URL:         strings.TrimSpace(req.URL),
		Description: strings.TrimSpace(req.Description),
		Group:       defaultString(req.Group, "学习资料"),
		Tags:        req.Tags,
	}
	bookmark.Frequency = bookmarkFrequency(bookmark)
	s.nextBookmarkID++
	s.bookmarks = append([]Bookmark{bookmark}, s.bookmarks...)
	return bookmark
}

func (s *Store) VisitBookmark(id int) (Bookmark, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()

	for i := range s.bookmarks {
		if s.bookmarks[i].ID == id {
			s.bookmarks[i].VisitCount++
			s.bookmarks[i].Frequency = bookmarkFrequency(s.bookmarks[i])
			return s.bookmarks[i], true
		}
	}
	return Bookmark{}, false
}

func (s *Store) DeleteBookmark(id int) bool {
	s.mu.Lock()
	defer s.mu.Unlock()

	for i, bookmark := range s.bookmarks {
		if bookmark.ID == id {
			s.bookmarks = append(s.bookmarks[:i], s.bookmarks[i+1:]...)
			return true
		}
	}
	return false
}

func defaultString(value, fallback string) string {
	value = strings.TrimSpace(value)
	if value == "" {
		return fallback
	}
	return value
}

func bookmarkFrequency(bookmark Bookmark) string {
	if bookmark.Cleanup || bookmark.VisitCount <= 2 {
		return "低频"
	}
	if bookmark.VisitCount >= 30 {
		return "每天"
	}
	if bookmark.VisitCount >= 10 {
		return "高频"
	}
	return "每周"
}

func cloneDocuments(items []Document) []Document {
	out := make([]Document, len(items))
	copy(out, items)
	return out
}

func cloneTasks(items []Task) []Task {
	out := make([]Task, len(items))
	copy(out, items)
	return out
}

func cloneBookmarks(items []Bookmark) []Bookmark {
	out := make([]Bookmark, len(items))
	copy(out, items)
	for i := range out {
		out[i].Frequency = bookmarkFrequency(out[i])
	}
	return out
}

func todayLabel() string {
	return time.Now().Format("2006-01-02")
}
