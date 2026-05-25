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
	Reminder    bool   `json:"reminder"`
	Done        bool   `json:"done"`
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
	Reminder    bool   `json:"reminder"`
}

type CreateBookmarkRequest struct {
	Name        string   `json:"name"`
	URL         string   `json:"url"`
	Description string   `json:"description"`
	Group       string   `json:"group"`
	Tags        []string `json:"tags"`
}

type DashboardResponse struct {
	Focus     []Task     `json:"focus"`
	Documents []Document `json:"documents"`
	Tasks     []Task     `json:"tasks"`
	Bookmarks []Bookmark `json:"bookmarks"`
}
