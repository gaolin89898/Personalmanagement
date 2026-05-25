export type DocumentStatus = '草稿' | '整理中' | '待发布'
export type TaskPriority = '高优先' | '中优先' | '低优先'
export type TaskSchedule = '今天' | '明天' | '本周'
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
  reminder: boolean
  done: boolean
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
  reminder: boolean
}

export interface CreateBookmarkPayload {
  name: string
  url: string
  description?: string
  group: string
  tags: string[]
}
