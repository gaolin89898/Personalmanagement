import {
  BookOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  DashboardOutlined,
  DeleteOutlined,
  EditOutlined,
  FileTextOutlined,
  LinkOutlined,
  PlusOutlined,
  ReloadOutlined,
  SearchOutlined,
  SettingOutlined,
  UserOutlined,
} from '@ant-design/icons'
import {
  App as AntApp,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  ConfigProvider,
  Empty,
  Form,
  Input,
  Layout,
  Menu,
  Modal,
  Popconfirm,
  Segmented,
  Select,
  Space,
  Statistic,
  Table,
  Tag,
  Typography,
  message,
  theme,
} from 'antd'
import type { MenuProps, TableColumnsType } from 'antd'
import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { api } from './api'
import type {
  BookmarkItem,
  CreateBookmarkPayload,
  CreateDocumentPayload,
  CreateTaskPayload,
  DashboardResponse,
  DocumentItem,
  DocumentStatus,
  TaskItem,
  TaskPriority,
  TaskSchedule,
} from './types'

const { Content, Header, Sider } = Layout
const { Text, Title, Paragraph } = Typography

type PageKey = 'overview' | 'documents' | 'calendar' | 'bookmarks' | 'habits'
type ModalKey = 'document' | 'task' | 'bookmark' | null

const documentStatuses: DocumentStatus[] = ['草稿', '整理中', '待发布']
const priorities: TaskPriority[] = ['高优先', '中优先', '低优先']
const schedules: TaskSchedule[] = ['今天', '明天', '本周']

const menuItems: MenuProps['items'] = [
  { key: 'overview', icon: <DashboardOutlined />, label: '工作台' },
  { key: 'documents', icon: <FileTextOutlined />, label: '文档管理' },
  { key: 'calendar', icon: <CalendarOutlined />, label: '任务日程' },
  { key: 'bookmarks', icon: <BookOutlined />, label: '收藏链接' },
  { key: 'habits', icon: <CheckCircleOutlined />, label: '习惯管理' },
]

const pageTitles: Record<PageKey, { title: string; subtitle: string }> = {
  overview: {
    title: '管理工作台',
    subtitle: '查看个人管理系统的核心数据和待处理事项。',
  },
  documents: {
    title: '文档管理',
    subtitle: '管理 Obsidian 笔记、草稿、发布状态和发布检查。',
  },
  calendar: {
    title: '任务日程',
    subtitle: '维护任务、优先级、时间块和提醒状态。',
  },
  bookmarks: {
    title: '收藏链接',
    subtitle: '管理常用链接、分组、标签、访问频率和清理队列。',
  },
  habits: {
    title: '习惯管理',
    subtitle: '后台入口已预留，后续可接入习惯记录表。',
  },
}

function App() {
  const [page, setPage] = useState<PageKey>('overview')
  const [modal, setModal] = useState<ModalKey>(null)
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null)
  const [documents, setDocuments] = useState<DocumentItem[]>([])
  const [tasks, setTasks] = useState<TaskItem[]>([])
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([])
  const [loading, setLoading] = useState(false)
  const [messageApi, contextHolder] = message.useMessage()

  async function loadAll() {
    setLoading(true)
    try {
      const [dashboardData, documentData, taskData, bookmarkData] =
        await Promise.all([
          api.dashboard(),
          api.documents(),
          api.tasks(),
          api.bookmarks(),
        ])
      setDashboard(dashboardData)
      setDocuments(documentData)
      setTasks(taskData)
      setBookmarks(bookmarkData)
    } catch (error) {
      messageApi.error(error instanceof Error ? error.message : '加载失败')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadAll()
  }, [])

  async function createDocument(payload: CreateDocumentPayload) {
    await api.createDocument(payload)
    messageApi.success('文档已创建')
    setModal(null)
    await loadAll()
  }

  async function createTask(payload: CreateTaskPayload) {
    await api.createTask(payload)
    messageApi.success('任务已加入日程')
    setModal(null)
    await loadAll()
  }

  async function createBookmark(payload: CreateBookmarkPayload) {
    await api.createBookmark(payload)
    messageApi.success('链接已保存')
    setModal(null)
    await loadAll()
  }

  async function toggleTask(id: number) {
    await api.toggleTask(id)
    await loadAll()
  }

  async function deleteDocument(id: number) {
    await api.deleteDocument(id)
    messageApi.success('文档已删除')
    await loadAll()
  }

  async function deleteTask(id: number) {
    await api.deleteTask(id)
    messageApi.success('任务已删除')
    await loadAll()
  }

  async function deleteBookmark(id: number) {
    await api.deleteBookmark(id)
    messageApi.success('链接已删除')
    await loadAll()
  }

  async function visitBookmark(bookmark: BookmarkItem) {
    window.open(bookmark.url, '_blank', 'noopener,noreferrer')
    await api.visitBookmark(bookmark.id)
    await loadAll()
  }

  const current = pageTitles[page]

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: '#245FBE',
          colorSuccess: '#2F9E8F',
          borderRadius: 8,
          colorBgLayout: '#F3F6FA',
          colorText: '#162031',
          fontFamily:
            'Geist, Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif',
        },
        components: {
          Card: { borderRadiusLG: 8 },
          Modal: { borderRadiusLG: 12 },
          Table: {
            headerBg: '#F8FBFF',
            rowHoverBg: '#F4F8FD',
          },
        },
      }}
    >
      <AntApp>
        {contextHolder}
        <Layout className="min-h-screen">
          <Sider width={224} className="!bg-[#172334]">
            <div className="h-14 flex items-center px-5 border-b border-[#26364C]">
              <div>
                <div className="text-white font-700 text-base">Personal OS</div>
                <div className="text-[#91A6C0] text-xs">后台管理系统</div>
              </div>
            </div>
            <Menu
              theme="dark"
              mode="inline"
              selectedKeys={[page]}
              items={menuItems}
              onClick={({ key }) => setPage(key as PageKey)}
              className="!bg-transparent !border-0 py-3"
            />
          </Sider>

          <Layout>
            <Header className="!h-14 !bg-white !px-6 border-b border-[#D8E5F3] flex items-center justify-between">
              <Space size={16}>
                <Text strong>个人管理后台</Text>
                <Input
                  prefix={<SearchOutlined />}
                  placeholder="全局搜索"
                  className="w-72"
                />
              </Space>
              <Space>
                <Button icon={<ReloadOutlined />} onClick={() => void loadAll()}>
                  刷新
                </Button>
                <Button icon={<SettingOutlined />}>设置</Button>
                <Avatar icon={<UserOutlined />} />
              </Space>
            </Header>

            <Content className="p-6">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <Title level={3} className="!mb-1">
                    {current.title}
                  </Title>
                  <Text type="secondary">{current.subtitle}</Text>
                </div>
              </div>

              {page === 'overview' && (
                <OverviewPage
                  loading={loading}
                  dashboard={dashboard}
                  documents={documents}
                  tasks={tasks}
                  bookmarks={bookmarks}
                  onNavigate={setPage}
                />
              )}
              {page === 'documents' && (
                <DocumentsAdminPage
                  loading={loading}
                  documents={documents}
                  onCreate={() => setModal('document')}
                  onDelete={deleteDocument}
                />
              )}
              {page === 'calendar' && (
                <TasksAdminPage
                  loading={loading}
                  tasks={tasks}
                  onCreate={() => setModal('task')}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                />
              )}
              {page === 'bookmarks' && (
                <BookmarksAdminPage
                  loading={loading}
                  bookmarks={bookmarks}
                  onCreate={() => setModal('bookmark')}
                  onVisit={visitBookmark}
                  onDelete={deleteBookmark}
                />
              )}
              {page === 'habits' && <HabitsAdminPage />}
            </Content>
          </Layout>
        </Layout>

        <NewDocumentModal
          open={modal === 'document'}
          onCancel={() => setModal(null)}
          onSubmit={createDocument}
        />
        <NewTaskModal
          open={modal === 'task'}
          onCancel={() => setModal(null)}
          onSubmit={createTask}
        />
        <NewBookmarkModal
          open={modal === 'bookmark'}
          onCancel={() => setModal(null)}
          onSubmit={createBookmark}
        />
      </AntApp>
    </ConfigProvider>
  )
}

function OverviewPage({
  loading,
  documents,
  tasks,
  bookmarks,
  onNavigate,
}: {
  loading: boolean
  dashboard: DashboardResponse | null
  documents: DocumentItem[]
  tasks: TaskItem[]
  bookmarks: BookmarkItem[]
  onNavigate: (page: PageKey) => void
}) {
  const unfinishedTasks = tasks.filter((task) => !task.done)
  const pendingDocuments = documents.filter(
    (document) => document.status === '待发布',
  )
  const cleanupLinks = bookmarks.filter((bookmark) => bookmark.cleanup)

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-4">
        <MetricCard
          title="文档总数"
          value={documents.length}
          suffix="篇"
          icon={<FileTextOutlined />}
          onClick={() => onNavigate('documents')}
        />
        <MetricCard
          title="待处理任务"
          value={unfinishedTasks.length}
          suffix="项"
          icon={<CalendarOutlined />}
          onClick={() => onNavigate('calendar')}
        />
        <MetricCard
          title="收藏链接"
          value={bookmarks.length}
          suffix="个"
          icon={<BookOutlined />}
          onClick={() => onNavigate('bookmarks')}
        />
        <MetricCard
          title="待清理链接"
          value={cleanupLinks.length}
          suffix="个"
          icon={<DeleteOutlined />}
          onClick={() => onNavigate('bookmarks')}
        />
      </div>

      <div className="grid grid-cols-[1fr_420px] gap-4">
        <Card
          title="今日待办"
          extra={<Button type="link" onClick={() => onNavigate('calendar')}>查看全部</Button>}
          loading={loading}
        >
          <Table
            rowKey="id"
            size="middle"
            pagination={false}
            dataSource={unfinishedTasks.slice(0, 5)}
            columns={[
              { title: '任务', dataIndex: 'title' },
              { title: '优先级', dataIndex: 'priority', width: 110, render: priorityTag },
              { title: '时间块', dataIndex: 'timeBlock', width: 140 },
              { title: '状态', width: 90, render: () => <Badge status="processing" text="进行中" /> },
            ]}
          />
        </Card>
        <Card title="发布提醒" loading={loading}>
          <div className="space-y-3">
            {pendingDocuments.slice(0, 4).map((document) => (
              <div key={document.id} className="border border-[#D8E5F3] rounded-2 p-3">
                <Text strong>{document.title}</Text>
                <div className="mt-1">
                  <Text type="secondary" className="text-xs">
                    {document.nextStep || document.summary}
                  </Text>
                </div>
              </div>
            ))}
            {pendingDocuments.length === 0 && <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />}
          </div>
        </Card>
      </div>
    </div>
  )
}

function MetricCard({
  title,
  value,
  suffix,
  icon,
  onClick,
}: {
  title: string
  value: number
  suffix: string
  icon: ReactNode
  onClick: () => void
}) {
  return (
    <Card hoverable onClick={onClick} className="cursor-pointer">
      <div className="flex items-center justify-between">
        <Statistic title={title} value={value} suffix={suffix} />
        <div className="h-10 w-10 rounded-2 bg-[#DCEBFA] text-[#245FBE] grid place-items-center">
          {icon}
        </div>
      </div>
    </Card>
  )
}

function DocumentsAdminPage({
  documents,
  loading,
  onCreate,
  onDelete,
}: {
  documents: DocumentItem[]
  loading: boolean
  onCreate: () => void
  onDelete: (id: number) => Promise<void>
}) {
  const [status, setStatus] = useState<string>('全部')
  const [keyword, setKeyword] = useState('')
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])

  const data = useMemo(() => {
    return documents.filter((document) => {
      const statusMatched = status === '全部' || document.status === status
      const keywordMatched =
        keyword.trim() === '' ||
        document.title.includes(keyword) ||
        document.location.includes(keyword) ||
        document.tags.some((tag) => tag.includes(keyword))
      return statusMatched && keywordMatched
    })
  }, [documents, keyword, status])

  const columns: TableColumnsType<DocumentItem> = [
    {
      title: '标题',
      dataIndex: 'title',
      render: (title, record) => (
        <div>
          <Text strong>{title}</Text>
          <div>
            <Text type="secondary" className="text-xs">
              {record.summary}
            </Text>
          </div>
        </div>
      ),
    },
    { title: '状态', dataIndex: 'status', width: 110, render: documentStatusTag },
    { title: '保存位置', dataIndex: 'location', width: 220 },
    {
      title: '标签',
      dataIndex: 'tags',
      width: 200,
      render: (tags: string[]) => tags.map((tag) => <Tag key={tag}>{tag}</Tag>),
    },
    { title: '更新', dataIndex: 'updated', width: 110 },
    {
      title: '操作',
      width: 210,
      render: (_, record) => (
        <Space size={4}>
          <Button className="table-action table-action-primary" type="text" size="small" icon={<EditOutlined />}>编辑</Button>
          <Button className="table-action table-action-info" type="text" size="small">检查</Button>
          <ConfirmDeleteButton
            title="确定删除这篇文档吗？"
            onConfirm={() => onDelete(record.id)}
          />
        </Space>
      ),
    },
  ]

  return (
    <Card>
      <AdminToolbar
        left={
          <>
            <Input
              allowClear
              prefix={<SearchOutlined />}
              placeholder="搜索标题、位置、标签"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              className="w-72"
            />
            <Select
              value={status}
              onChange={setStatus}
              className="w-36"
              options={['全部', ...documentStatuses].map((value) => ({ value }))}
            />
          </>
        }
        right={
          <>
            <Button disabled={!selectedRowKeys.length}>批量归档</Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={onCreate}>
              新建文档
            </Button>
          </>
        }
      />
      <Table
        rowKey="id"
        loading={loading}
        dataSource={data}
        columns={columns}
        rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
        pagination={{ pageSize: 8, showSizeChanger: false }}
      />
    </Card>
  )
}

function TasksAdminPage({
  tasks,
  loading,
  onCreate,
  onToggle,
  onDelete,
}: {
  tasks: TaskItem[]
  loading: boolean
  onCreate: () => void
  onToggle: (id: number) => Promise<void>
  onDelete: (id: number) => Promise<void>
}) {
  const [schedule, setSchedule] = useState<string>('全部')
  const [priority, setPriority] = useState<string>('全部')
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])

  const data = useMemo(() => {
    return tasks.filter((task) => {
      const scheduleMatched = schedule === '全部' || task.schedule === schedule
      const priorityMatched = priority === '全部' || task.priority === priority
      return scheduleMatched && priorityMatched
    })
  }, [priority, schedule, tasks])

  const columns: TableColumnsType<TaskItem> = [
    {
      title: '任务名称',
      dataIndex: 'title',
      render: (title, record) => (
        <div>
          <Text strong delete={record.done}>{title}</Text>
          <div>
            <Text type="secondary" className="text-xs">
              {record.description}
            </Text>
          </div>
        </div>
      ),
    },
    { title: '优先级', dataIndex: 'priority', width: 110, render: priorityTag },
    { title: '安排到', dataIndex: 'schedule', width: 100 },
    { title: '时间块', dataIndex: 'timeBlock', width: 140 },
    {
      title: '提醒',
      dataIndex: 'reminder',
      width: 90,
      render: (reminder: boolean) => reminder ? <Tag color="blue">已开启</Tag> : <Tag>关闭</Tag>,
    },
    {
      title: '状态',
      dataIndex: 'done',
      width: 110,
      render: (done: boolean) =>
        done ? <Badge status="success" text="已完成" /> : <Badge status="processing" text="进行中" />,
    },
    {
      title: '操作',
      width: 220,
      render: (_, record) => (
        <Space size={4}>
          <Button
            className={`table-action ${record.done ? 'table-action-warning' : 'table-action-success'}`}
            type="text"
            size="small"
            onClick={() => void onToggle(record.id)}
          >
            {record.done ? '恢复' : '完成'}
          </Button>
          <Button className="table-action table-action-primary" type="text" size="small" icon={<EditOutlined />}>编辑</Button>
          <ConfirmDeleteButton
            title="确定删除这个任务吗？"
            onConfirm={() => onDelete(record.id)}
          />
        </Space>
      ),
    },
  ]

  return (
    <Card>
      <AdminToolbar
        left={
          <>
            <Select
              value={schedule}
              onChange={setSchedule}
              className="w-32"
              options={['全部', ...schedules].map((value) => ({ value }))}
            />
            <Select
              value={priority}
              onChange={setPriority}
              className="w-36"
              options={['全部', ...priorities].map((value) => ({ value }))}
            />
          </>
        }
        right={
          <>
            <Button disabled={!selectedRowKeys.length}>批量完成</Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={onCreate}>
              新增任务
            </Button>
          </>
        }
      />
      <Table
        rowKey="id"
        loading={loading}
        dataSource={data}
        columns={columns}
        rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
        pagination={{ pageSize: 8, showSizeChanger: false }}
      />
    </Card>
  )
}

function BookmarksAdminPage({
  bookmarks,
  loading,
  onCreate,
  onVisit,
  onDelete,
}: {
  bookmarks: BookmarkItem[]
  loading: boolean
  onCreate: () => void
  onVisit: (bookmark: BookmarkItem) => Promise<void>
  onDelete: (id: number) => Promise<void>
}) {
  const groups = useMemo(
    () => ['全部', ...Array.from(new Set(bookmarks.map((bookmark) => bookmark.group)))],
    [bookmarks],
  )
  const [group, setGroup] = useState('全部')
  const [keyword, setKeyword] = useState('')
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])

  const data = useMemo(() => {
    return bookmarks.filter((bookmark) => {
      const groupMatched = group === '全部' || bookmark.group === group
      const keywordMatched =
        keyword.trim() === '' ||
        bookmark.name.includes(keyword) ||
        bookmark.description.includes(keyword) ||
        bookmark.tags.some((tag) => tag.includes(keyword))
      return groupMatched && keywordMatched
    })
  }, [bookmarks, group, keyword])

  const columns: TableColumnsType<BookmarkItem> = [
    {
      title: '站点',
      dataIndex: 'name',
      render: (name, record) => (
        <div>
          <Text strong>{name}</Text>
          <div>
            <Text type="secondary" className="text-xs">
              {record.url}
            </Text>
          </div>
        </div>
      ),
    },
    { title: '用途', dataIndex: 'description' },
    { title: '分组', dataIndex: 'group', width: 120 },
    {
      title: '标签',
      dataIndex: 'tags',
      width: 180,
      render: (tags: string[]) => tags.map((tag) => <Tag key={tag}>{tag}</Tag>),
    },
    {
      title: '访问统计',
      dataIndex: 'frequency',
      width: 120,
      render: (frequency: string, record) => (
        <div>
          <Tag color={frequencyTagColor(frequency)}>{frequency}</Tag>
          <div className="mt-1">
            <Text type="secondary" className="text-xs">
              {record.visitCount} 次
            </Text>
          </div>
        </div>
      ),
    },
    {
      title: '清理',
      dataIndex: 'cleanup',
      width: 100,
      render: (cleanup: boolean) => cleanup ? <Tag color="red">待清理</Tag> : <Tag color="green">正常</Tag>,
    },
    {
      title: '操作',
      width: 230,
      render: (_, record) => (
        <Space size={4}>
          <Button
            className="table-action table-action-primary"
            type="text"
            size="small"
            icon={<LinkOutlined />}
            onClick={() => void onVisit(record)}
          >
            打开
          </Button>
          <Button className="table-action table-action-primary" type="text" size="small" icon={<EditOutlined />}>编辑</Button>
          <ConfirmDeleteButton
            title="确定删除这个链接吗？"
            onConfirm={() => onDelete(record.id)}
          />
        </Space>
      ),
    },
  ]

  return (
    <Card>
      <AdminToolbar
        left={
          <>
            <Input
              allowClear
              prefix={<SearchOutlined />}
              placeholder="搜索站点、用途、标签"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              className="w-72"
            />
            <Select
              value={group}
              onChange={setGroup}
              className="w-36"
              options={groups.map((value) => ({ value }))}
            />
          </>
        }
        right={
          <>
            <Button disabled={!selectedRowKeys.length}>批量归档</Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={onCreate}>
              新增链接
            </Button>
          </>
        }
      />
      <Table
        rowKey="id"
        loading={loading}
        dataSource={data}
        columns={columns}
        rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
        pagination={{ pageSize: 8, showSizeChanger: false }}
      />
    </Card>
  )
}

function HabitsAdminPage() {
  return (
    <Card>
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description="习惯管理模块待实现：后续建议用表格维护习惯名称、周期、连续天数和打卡记录。"
      />
    </Card>
  )
}

function AdminToolbar({
  left,
  right,
}: {
  left: ReactNode
  right: ReactNode
}) {
  return (
    <div className="mb-4 flex items-center justify-between gap-4">
      <Space wrap>{left}</Space>
      <Space wrap>{right}</Space>
    </div>
  )
}

function ConfirmDeleteButton({
  title,
  onConfirm,
}: {
  title: string
  onConfirm: () => Promise<void>
}) {
  return (
    <Popconfirm
      title={title}
      description="删除后当前内存数据会立即移除。"
      okText="删除"
      cancelText="取消"
      okButtonProps={{ danger: true }}
      onConfirm={() => void onConfirm()}
    >
      <Button className="table-action table-action-danger" danger type="text" size="small" icon={<DeleteOutlined />}>
        删除
      </Button>
    </Popconfirm>
  )
}

function documentStatusTag(status: DocumentStatus) {
  const colorMap: Record<DocumentStatus, string> = {
    草稿: 'default',
    整理中: 'blue',
    待发布: 'green',
  }
  return <Tag color={colorMap[status]}>{status}</Tag>
}

function priorityTag(priority: TaskPriority) {
  const colorMap: Record<TaskPriority, string> = {
    高优先: 'red',
    中优先: 'blue',
    低优先: 'default',
  }
  return <Tag color={colorMap[priority]}>{priority}</Tag>
}

function frequencyTagColor(frequency: string) {
  const colorMap: Record<string, string> = {
    每天: 'green',
    高频: 'blue',
    每周: 'purple',
    低频: 'default',
  }
  return colorMap[frequency] ?? 'default'
}

function NewDocumentModal({
  open,
  onCancel,
  onSubmit,
}: {
  open: boolean
  onCancel: () => void
  onSubmit: (payload: CreateDocumentPayload) => Promise<void>
}) {
  const [form] = Form.useForm<CreateDocumentPayload>()
  return (
    <Modal
      title="新建文档"
      open={open}
      onCancel={onCancel}
      okText="创建文档"
      cancelText="取消"
      onOk={() => form.submit()}
      destroyOnHidden
    >
      <Paragraph type="secondary">新增文档会进入文档管理表，后续可以继续补编辑、归档和发布检查。</Paragraph>
      <Form
        form={form}
        layout="vertical"
        initialValues={{ status: '草稿', tags: ['AI', '写作'] }}
        onFinish={(values) => void onSubmit(values)}
      >
        <Form.Item name="title" label="标题" rules={[{ required: true, message: '请输入标题' }]}>
          <Input placeholder="例如：Agent 学习路径复盘" />
        </Form.Item>
        <Form.Item name="location" label="保存位置">
          <Input placeholder="Obsidian / Personal OS / Drafts" />
        </Form.Item>
        <Form.Item name="status" label="状态">
          <Segmented options={documentStatuses} />
        </Form.Item>
        <Form.Item name="tags" label="标签">
          <Select
            mode="tags"
            options={['AI', '写作', '项目复盘', '学习资料'].map((value) => ({ value }))}
          />
        </Form.Item>
        <Form.Item name="summary" label="摘要">
          <Input.TextArea placeholder="先写一句这篇文档要解决什么问题。" />
        </Form.Item>
        <Form.Item name="nextStep" label="下一步">
          <Input placeholder="补齐结构后进入发布检查。" />
        </Form.Item>
      </Form>
    </Modal>
  )
}

function NewTaskModal({
  open,
  onCancel,
  onSubmit,
}: {
  open: boolean
  onCancel: () => void
  onSubmit: (payload: CreateTaskPayload) => Promise<void>
}) {
  const [form] = Form.useForm<CreateTaskPayload>()
  return (
    <Modal
      title="新增任务"
      open={open}
      onCancel={onCancel}
      okText="加入日程"
      cancelText="取消"
      onOk={() => form.submit()}
      destroyOnHidden
    >
      <Paragraph type="secondary">新增任务会进入任务日程表，可在表格里筛选、完成或编辑。</Paragraph>
      <Form
        form={form}
        layout="vertical"
        initialValues={{ priority: '高优先', schedule: '今天', timeBlock: '14:00 - 15:30', reminder: true }}
        onFinish={(values) => void onSubmit(values)}
      >
        <Form.Item name="title" label="任务名称" rules={[{ required: true, message: '请输入任务名称' }]}>
          <Input placeholder="例如：评审个人管理台弹窗设计" />
        </Form.Item>
        <Form.Item name="description" label="说明">
          <Input.TextArea placeholder="写下完成标准，而不是只写一个模糊标题。" />
        </Form.Item>
        <Form.Item name="priority" label="优先级">
          <Segmented options={priorities} />
        </Form.Item>
        <Form.Item name="schedule" label="安排到">
          <Segmented options={schedules} />
        </Form.Item>
        <Form.Item name="timeBlock" label="时间块">
          <Input placeholder="14:00 - 15:30" />
        </Form.Item>
        <Form.Item name="reminder" valuePropName="checked">
          <Checkbox>提前 10 分钟提醒</Checkbox>
        </Form.Item>
      </Form>
    </Modal>
  )
}

function NewBookmarkModal({
  open,
  onCancel,
  onSubmit,
}: {
  open: boolean
  onCancel: () => void
  onSubmit: (payload: CreateBookmarkPayload) => Promise<void>
}) {
  const [form] = Form.useForm<CreateBookmarkPayload>()
  return (
    <Modal
      title="新增链接"
      open={open}
      onCancel={onCancel}
      okText="保存链接"
      cancelText="取消"
      onOk={() => form.submit()}
      destroyOnHidden
      width={640}
    >
      <Paragraph type="secondary">新增链接会进入收藏链接表，访问频率由后台根据打开次数自动统计。</Paragraph>
      <Form
        form={form}
        layout="vertical"
        initialValues={{ group: '学习资料', tags: ['AI', 'API', '官方文档'] }}
        onFinish={(values) => void onSubmit(values)}
      >
        <div className="grid grid-cols-2 gap-4">
          <Form.Item name="name" label="网站名称" rules={[{ required: true, message: '请输入网站名称' }]}>
            <Input placeholder="例如：OpenAI Docs" />
          </Form.Item>
          <Form.Item name="url" label="网址" rules={[{ required: true, message: '请输入网址' }]}>
            <Input placeholder="https://platform.openai.com/docs" />
          </Form.Item>
        </div>
        <Form.Item name="description" label="用途说明">
          <Input.TextArea placeholder="查模型、API 文档和官方示例。" />
        </Form.Item>
        <Form.Item name="group" label="分组">
          <Segmented options={['日常常用', '开发工具', '写作发布', '学习资料']} />
        </Form.Item>
        <Form.Item name="tags" label="标签">
          <Select
            mode="tags"
            options={['AI', 'API', '官方文档', '示例'].map((value) => ({ value }))}
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default App
