import type {
  BookmarkItem,
  CreateBookmarkPayload,
  CreateDocumentPayload,
  CreateTaskPayload,
  DashboardResponse,
  DocumentItem,
  TaskItem,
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
  tasks: (schedule?: string) =>
    request<TaskItem[]>(
      `/api/tasks${schedule && schedule !== '全部' ? `?schedule=${encodeURIComponent(schedule)}` : ''}`,
    ),
  createTask: (payload: CreateTaskPayload) =>
    request<TaskItem>('/api/tasks', {
      method: 'POST',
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
