<script setup lang="ts">
import { computed, shallowRef } from "vue";
import WorkspaceStatGrid from "@/features/personal-management/components/workspace/WorkspaceStatGrid.vue";
import type {
  ActivityItem,
  BlogDraftItem,
  DocumentNoteItem,
  HealthItem,
  QueueItem,
  WorkspaceStatItem
} from "@/features/personal-management/composables/usePersonalWorkspace";

interface Props {
  stats: readonly WorkspaceStatItem[];
  notes: readonly DocumentNoteItem[];
  drafts: readonly BlogDraftItem[];
  queueItems: readonly QueueItem[];
  healthItems: readonly HealthItem[];
  activities: readonly ActivityItem[];
}

const props = defineProps<Props>();

const activeTab = shallowRef("notes");

const visibleNotes = computed(() => [...props.notes]);
const visibleDrafts = computed(() => [...props.drafts]);
const visibleActivities = computed(() => [...props.activities]);

const noteColumns = [
  { title: "分类", dataIndex: "category", width: 110 },
  { title: "标题", dataIndex: "title", width: 180 },
  { title: "状态", dataIndex: "status", width: 110 },
  { title: "说明", dataIndex: "summary" },
  { title: "更新时间", dataIndex: "updatedAt", width: 110 }
];

const draftColumns = [
  { title: "文章", dataIndex: "title" },
  { title: "阶段", dataIndex: "stage", width: 120 },
  { title: "标签", dataIndex: "tagsLabel", width: 160 },
  { title: "更新时间", dataIndex: "updatedAt", width: 110 }
];

const draftsForTable = computed(() =>
  visibleDrafts.value.map((item) => ({
    ...item,
    tagsLabel: item.tags.join(" / ")
  }))
);

const activityColumns = [
  { title: "类型", dataIndex: "module", width: 110 },
  { title: "内容", dataIndex: "item" },
  { title: "状态", dataIndex: "status", width: 110 },
  { title: "来源", dataIndex: "source", width: 120 },
  { title: "时间", dataIndex: "updatedAt", width: 100 }
];
</script>

<template>
  <div class="workspace-view">
    <WorkspaceStatGrid :items="stats" />

    <a-row :gutter="[16, 16]" class="mt-4">
      <a-col :xs="24" :xl="16">
        <a-card class="workspace-card" :bordered="false">
          <template #title>内容工作台</template>
          <template #extra>
            <a-tag color="arcoblue">Vault: gl-obsidian</a-tag>
          </template>

          <a-tabs v-model:active-key="activeTab">
            <a-tab-pane key="notes" title="Obsidian 笔记">
              <a-table
                :pagination="false"
                :columns="noteColumns"
                :data="visibleNotes"
                row-key="title"
                size="small"
              />
            </a-tab-pane>
            <a-tab-pane key="drafts" title="博客草稿">
              <a-table
                :pagination="false"
                :columns="draftColumns"
                :data="draftsForTable"
                row-key="title"
                size="small"
              />
            </a-tab-pane>
          </a-tabs>
        </a-card>

        <a-card class="workspace-card mt-4" :bordered="false">
          <template #title>近期文档动态</template>
          <template #extra>
            <span class="card-extra">最近 7 天</span>
          </template>

          <a-table
            :pagination="false"
            :columns="activityColumns"
            :data="visibleActivities"
            row-key="item"
            size="small"
          />
        </a-card>
      </a-col>

      <a-col :xs="24" :xl="8">
        <a-card class="workspace-card" :bordered="false">
          <template #title>发布队列</template>
          <a-space direction="vertical" fill>
            <a-card v-for="item in queueItems" :key="item.title" class="queue-card" :bordered="false">
              <a-space direction="vertical" fill>
                <a-space>
                  <span class="queue-card__dot" :style="{ backgroundColor: item.color }"></span>
                  <span class="queue-card__title">{{ item.title }}</span>
                </a-space>
                <span class="queue-card__desc">{{ item.description }}</span>
              </a-space>
            </a-card>
          </a-space>
        </a-card>

        <a-card class="workspace-card mt-4" :bordered="false">
          <template #title>内容健康度</template>
          <div class="health-list">
            <div v-for="item in healthItems" :key="item.label" class="health-list__row">
              <a-space>
                <span class="health-list__dot" :style="{ backgroundColor: item.color }"></span>
                <span class="health-list__label">{{ item.label }}</span>
              </a-space>
              <span class="health-list__value">{{ item.value }}</span>
            </div>
          </div>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<style scoped>
.mt-4 {
  margin-top: 16px;
}

.card-extra {
  color: #8a9aaf;
  font-size: 12px;
}

.queue-card {
  background: #f8fbff;
}

.queue-card__dot,
.health-list__dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
}

.queue-card__title {
  color: #162031;
  font-size: 14px;
  font-weight: 600;
}

.queue-card__desc {
  color: #5b6b82;
  font-size: 13px;
  line-height: 1.6;
}

.health-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.health-list__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.health-list__label {
  color: #162031;
  font-size: 14px;
}

.health-list__value {
  color: #5b6b82;
  font-size: 12px;
}
</style>
