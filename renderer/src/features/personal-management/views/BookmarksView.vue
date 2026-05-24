<script setup lang="ts">
import { computed } from "vue";
import WorkspaceStatGrid from "@/features/personal-management/components/workspace/WorkspaceStatGrid.vue";
import type {
  BookmarkGroupItem,
  BookmarkSiteItem,
  CleanupLinkItem,
  PlanChangeItem,
  QuickLinkItem,
  WorkspaceStatItem
} from "@/features/personal-management/composables/usePersonalWorkspace";

interface Props {
  stats: readonly WorkspaceStatItem[];
  groups: readonly BookmarkGroupItem[];
  sites: readonly BookmarkSiteItem[];
  quickLinks: readonly QuickLinkItem[];
  cleanupItems: readonly CleanupLinkItem[];
  activities: readonly PlanChangeItem[];
}

const props = defineProps<Props>();

const siteColumns = [
  { title: "站点", dataIndex: "name", width: 220 },
  { title: "用途", dataIndex: "purpose" },
  { title: "标签", dataIndex: "tag", width: 120 },
  { title: "频率", dataIndex: "frequency", width: 100 }
];

const activityColumns = [
  { title: "类型", dataIndex: "type", width: 100 },
  { title: "事项", dataIndex: "item" },
  { title: "状态", dataIndex: "status", width: 140 },
  { title: "时间", dataIndex: "updatedAt", width: 100 }
];

const visibleGroups = computed(() => [...props.groups]);
const visibleSites = computed(() => [...props.sites]);
const visibleQuickLinks = computed(() => [...props.quickLinks]);
const visibleCleanupItems = computed(() => [...props.cleanupItems]);
const visibleActivities = computed(() => [...props.activities]);
</script>

<template>
  <div class="workspace-view">
    <WorkspaceStatGrid :items="stats" />

    <a-row :gutter="[16, 16]" class="mt-4">
      <a-col :xs="24" :xl="16">
        <a-card class="workspace-card" :bordered="false">
          <template #title>分组收藏夹</template>
          <template #extra>
            <span class="card-extra">5 个核心分组</span>
          </template>

          <a-space direction="vertical" fill>
            <a-card v-for="item in visibleGroups" :key="item.title" class="group-card" :bordered="false">
              <div class="group-card__head">
                <a-space>
                  <span class="group-card__dot" :style="{ backgroundColor: item.color }"></span>
                  <span class="group-card__title">{{ item.title }}</span>
                </a-space>
                <a-tag>{{ item.count }}</a-tag>
              </div>
              <div class="group-card__desc">{{ item.description }}</div>
            </a-card>
          </a-space>
        </a-card>

        <a-card class="workspace-card mt-4" :bordered="false">
          <template #title>网站清单</template>
          <template #extra>
            <span class="card-extra">按最近访问排序</span>
          </template>

          <a-table :pagination="false" :columns="siteColumns" :data="visibleSites" row-key="name" size="small" />
        </a-card>
      </a-col>

      <a-col :xs="24" :xl="8">
        <a-card class="workspace-card" :bordered="false">
          <template #title>快捷入口</template>
          <template #extra>
            <span class="card-extra">Daily 4</span>
          </template>

          <a-space direction="vertical" fill>
            <a-card v-for="item in visibleQuickLinks" :key="item.name" class="quick-card" :bordered="false">
              <a-space direction="vertical" fill>
                <a-space>
                  <span class="group-card__dot" :style="{ backgroundColor: item.color }"></span>
                  <span class="quick-card__title">{{ item.name }}</span>
                </a-space>
                <span class="quick-card__desc">{{ item.description }}</span>
              </a-space>
            </a-card>
          </a-space>
        </a-card>

        <a-card class="workspace-card mt-4" :bordered="false">
          <template #title>待清理链接</template>
          <a-space direction="vertical" fill>
            <a-alert v-for="item in visibleCleanupItems" :key="item.title" type="warning" show-icon>
              <template #title>{{ item.title }}</template>
              {{ item.note }}
            </a-alert>
          </a-space>
        </a-card>
      </a-col>
    </a-row>

    <a-card class="workspace-card mt-4" :bordered="false">
      <template #title>收藏变更记录</template>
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

.group-card,
.quick-card {
  background: #f8fbff;
}

.group-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.group-card__dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
}

.group-card__title,
.quick-card__title {
  color: #162031;
  font-size: 14px;
  font-weight: 600;
}

.group-card__desc,
.quick-card__desc {
  margin-top: 10px;
  color: #5b6b82;
  font-size: 13px;
  line-height: 1.6;
}
</style>
