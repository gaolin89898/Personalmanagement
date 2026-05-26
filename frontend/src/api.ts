import type {
  BookmarkItem,
  CreateBookmarkPayload,
  CreateDocumentPayload,
  CreateTaskPayload,
  DailyReport,
  DashboardResponse,
  DocumentItem,
  SaveDailyReportPayload,
  ScheduleTaskPayload,
  TaskItem,
  UpdateTaskPayload,
} from './types'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
    ...init,
  })

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as
      | { error?: string }
      | null
    throw new Error(payload?.error ?? '请求失败')
  }

  if (response.status === 204) {
    return undefined as T
  }

  return response.json() as Promise<T>
}

export const api = {
  dashboard: () => request<DashboardResponse>('/api/dashboard'),
  documents: (status?: string) =>
    request<DocumentItem[]>(
      `/api/documents${status && status !== '全部' ? `?status=${encodeURIComponent(status)}` : ''}`,
    ),
  createDocument: (payload: CreateDocumentPayload) =>
    request<DocumentItem>('/api/documents', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  deleteDocument: (id: number) =>
    request<void>(`/api/documents/${id}`, {
      method: 'DELETE',
    }),
  tasks: (filters?: { schedule?: string; date?: string; status?: string }) =>
    request<TaskItem[]>(
      `/api/tasks${toQueryString(filters)}`,
    ),
  createTask: (payload: CreateTaskPayload) =>
    request<TaskItem>('/api/tasks', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateTask: (id: number, payload: UpdateTaskPayload) =>
    request<TaskItem>(`/api/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  scheduleTask: (id: number, payload: ScheduleTaskPayload) =>
    request<TaskItem>(`/api/tasks/${id}/schedule`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  toggleTask: (id: number) =>
    request<TaskItem>(`/api/tasks/${id}/toggle`, {
      method: 'PATCH',
    }),
  deleteTask: (id: number) =>
    request<void>(`/api/tasks/${id}`, {
      method: 'DELETE',
    }),
  report: (date: string) =>
    request<DailyReport>(`/api/reports?date=${encodeURIComponent(date)}`),
  suggestReport: (date: string) =>
    request<DailyReport>(`/api/reports/suggest?date=${encodeURIComponent(date)}`),
  saveReport: (payload: SaveDailyReportPayload) =>
    request<DailyReport>('/api/reports', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  bookmarks: (group?: string) =>
    request<BookmarkItem[]>(
      `/api/bookmarks${group && group !== '全部' ? `?group=${encodeURIComponent(group)}` : ''}`,
    ),
  createBookmark: (payload: CreateBookmarkPayload) =>
    request<BookmarkItem>('/api/bookmarks', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  visitBookmark: (id: number) =>
    request<BookmarkItem>(`/api/bookmarks/${id}/visit`, {
      method: 'PATCH',
    }),
  deleteBookmark: (id: number) =>
    request<void>(`/api/bookmarks/${id}`, {
      method: 'DELETE',
    }),
}

function toQueryString(filters?: Record<string, string | undefined>) {
  if (!filters) {
    return ''
  }

  const params = new URLSearchParams()
  Object.entries(filters).forEach(([key, value]) => {
    if (value && value !== '全部') {
      params.set(key, value)
    }
  })

  const query = params.toString()
  return query ? `?${query}` : ''
}
