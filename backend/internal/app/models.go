package app

type Document struct {
	ID       int      `json:"id"`
	Title    string   `json:"title"`
	Status   string   `json:"status"`
	Location string   `json:"location"`
	Summary  string   `json:"summary"`
	NextStep string   `json:"nextStep"`
	Tags     []string `json:"tags"`
	Updated  string   `json:"updated"`
}

type Task struct {
	ID          int    `json:"id"`
	Title       string `json:"title"`
	Description string `json:"description"`
	Priority    string `json:"priority"`
	Schedule    string `json:"schedule"`
	TimeBlock   string `json:"timeBlock"`
	Date        string `json:"date"`
	StartTime   string `json:"startTime"`
	EndTime     string `json:"endTime"`
	Status      string `json:"status"`
	Reminder    bool   `json:"reminder"`
	Done        bool   `json:"done"`
}

type DailyReport struct {
	ID           int    `json:"id"`
	Date         string `json:"date"`
	Completed    string `json:"completed"`
	Blocked      string `json:"blocked"`
	TomorrowPlan string `json:"tomorrowPlan"`
	Summary      string `json:"summary"`
	Updated      string `json:"updated"`
}

type Bookmark struct {
	ID          int      `json:"id"`
	Name        string   `json:"name"`
	URL         string   `json:"url"`
	Description string   `json:"description"`
	Group       string   `json:"group"`
	Tags        []string `json:"tags"`
	Frequency   string   `json:"frequency"`
	VisitCount  int      `json:"visitCount"`
	Cleanup     bool     `json:"cleanup"`
}

type CreateDocumentRequest struct {
	Title    string   `json:"title"`
	Location string   `json:"location"`
	Status   string   `json:"status"`
	Tags     []string `json:"tags"`
	Summary  string   `json:"summary"`
	NextStep string   `json:"nextStep"`
}

type CreateTaskRequest struct {
	Title       string `json:"title"`
	Description string `json:"description"`
	Priority    string `json:"priority"`
	Schedule    string `json:"schedule"`
	TimeBlock   string `json:"timeBlock"`
	Date        string `json:"date"`
	StartTime   string `json:"startTime"`
	EndTime     string `json:"endTime"`
	Status      string `json:"status"`
	Reminder    bool   `json:"reminder"`
}

type UpdateTaskRequest struct {
	Title       string `json:"title"`
	Description string `json:"description"`
	Priority    string `json:"priority"`
	Schedule    string `json:"schedule"`
	TimeBlock   string `json:"timeBlock"`
	Date        string `json:"date"`
	StartTime   string `json:"startTime"`
	EndTime     string `json:"endTime"`
	Status      string `json:"status"`
	Reminder    bool   `json:"reminder"`
	Done        bool   `json:"done"`
}

type ScheduleTaskRequest struct {
	Date      string `json:"date"`
	StartTime string `json:"startTime"`
	EndTime   string `json:"endTime"`
	Schedule  string `json:"schedule"`
	Status    string `json:"status"`
}

type CreateBookmarkRequest struct {
	Name        string   `json:"name"`
	URL         string   `json:"url"`
	Description string   `json:"description"`
	Group       string   `json:"group"`
	Tags        []string `json:"tags"`
}

type SaveDailyReportRequest struct {
	Date         string `json:"date"`
	Completed    string `json:"completed"`
	Blocked      string `json:"blocked"`
	TomorrowPlan string `json:"tomorrowPlan"`
	Summary      string `json:"summary"`
}

type DashboardResponse struct {
	Focus     []Task     `json:"focus"`
	Documents []Document `json:"documents"`
	Tasks     []Task     `json:"tasks"`
	Bookmarks []Bookmark `json:"bookmarks"`
}
