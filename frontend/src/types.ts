export type DocumentStatus = '草稿' | '整理中' | '待发布'
export type TaskPriority = '高优先' | '中优先' | '低优先'
export type TaskSchedule = '今天' | '明天' | '本周'
export type TaskStatus = 'unscheduled' | 'scheduled' | 'done' | 'postponed'
export type BookmarkFrequency = '每天' | '高频' | '每周' | '低频'

export interface DocumentItem {
  id: number
  title: string
  status: DocumentStatus
  location: string
  summary: string
  nextStep: string
  tags: string[]
  updated: string
}

export interface TaskItem {
  id: number
  title: string
  description: string
  priority: TaskPriority
  schedule: TaskSchedule
  timeBlock: string
  date: string
  startTime: string
  endTime: string
  status: TaskStatus
  reminder: boolean
  done: boolean
}

export interface DailyReport {
  id: number
  date: string
  completed: string
  blocked: string
  tomorrowPlan: string
  summary: string
  updated: string
}

export interface BookmarkItem {
  id: number
  name: string
  url: string
  description: string
  group: string
  tags: string[]
  frequency: BookmarkFrequency
  visitCount: number
  cleanup: boolean
}

export interface DashboardResponse {
  focus: TaskItem[]
  documents: DocumentItem[]
  tasks: TaskItem[]
  bookmarks: BookmarkItem[]
}

export interface CreateDocumentPayload {
  title: string
  location?: string
  status: DocumentStatus
  tags: string[]
  summary?: string
  nextStep?: string
}

export interface CreateTaskPayload {
  title: string
  description?: string
  priority: TaskPriority
  schedule: TaskSchedule
  timeBlock?: string
  date?: string
  startTime?: string
  endTime?: string
  status?: TaskStatus
  reminder: boolean
}

export interface UpdateTaskPayload extends CreateTaskPayload {
  done?: boolean
}

export interface ScheduleTaskPayload {
  date: string
  startTime?: string
  endTime?: string
  schedule?: TaskSchedule
  status?: TaskStatus
}

export interface SaveDailyReportPayload {
  date: string
  completed: string
  blocked: string
  tomorrowPlan: string
  summary: string
}

export interface CreateBookmarkPayload {
  name: string
  url: string
  description?: string
  group: string
  tags: string[]
}
