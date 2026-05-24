<script setup lang="ts">
import { computed } from "vue";
import WorkspaceStatGrid from "@/features/personal-management/components/workspace/WorkspaceStatGrid.vue";
import type {
  ActivityItem,
  HealthItem,
  OverviewModuleCard,
  SnapshotItem,
  WorkspaceStatItem
} from "@/features/personal-management/composables/usePersonalWorkspace";

interface Props {
  stats: readonly WorkspaceStatItem[];
  moduleCards: readonly OverviewModuleCard[];
  snapshotItems: readonly SnapshotItem[];
  activities: readonly ActivityItem[];
  healthItems: readonly HealthItem[];
}

const props = defineProps<Props>();

const visibleModules = computed(() => props.moduleCards);
const visibleSnapshots = computed(() => props.snapshotItems);
const visibleActivities = computed(() => [...props.activities]);

const activityColumns = [
  { title: "模块", dataIndex: "module", width: 120 },
  { title: "事项", dataIndex: "item" },
  { title: "状态", dataIndex: "status", width: 140 },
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
          <template #title>核心模块</template>
          <template #extra>
            <a-link>查看页面</a-link>
          </template>

          <a-row :gutter="[16, 16]">
            <a-col v-for="item in visibleModules" :key="item.key" :xs="24" :md="8">
              <a-card class="module-card" :bordered="false">
                <div class="module-card__line" :style="{ backgroundColor: item.color }"></div>
                <div class="module-card__title">{{ item.title }}</div>
                <div class="module-card__desc">{{ item.description }}</div>
                <a-tag color="arcoblue" size="small">{{ item.hint }}</a-tag>
              </a-card>
            </a-col>
          </a-row>
        </a-card>

        <a-card class="workspace-card mt-4" :bordered="false">
          <template #title>今日快照</template>
          <template #extra>
            <span class="card-extra">4 个模块联动</span>
          </template>

          <a-list :bordered="false">
            <a-list-item v-for="item in visibleSnapshots" :key="`${item.time}-${item.title}`">
              <a-space align="start">
                <a-tag color="arcoblue">{{ item.time }}</a-tag>
                <div>
                  <div class="list-title">{{ item.title }}</div>
                  <div class="list-desc">{{ item.description }}</div>
                </div>
              </a-space>
              <template #actions>
                <a-tag>{{ item.status }}</a-tag>
              </template>
            </a-list-item>
          </a-list>
        </a-card>
      </a-col>

      <a-col :xs="24" :xl="8">
        <a-card class="workspace-card" :bordered="false">
          <template #title>系统健康度</template>
          <template #extra>
            <span class="card-extra">4/4 在线</span>
          </template>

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

        <a-card class="workspace-card mt-4" :bordered="false">
          <template #title>当前建议</template>
          <a-alert type="info" show-icon>
            先进入日历与待办页处理高优先事项，再回到文档中心推进输出，最后做收藏和习惯维护。
          </a-alert>
        </a-card>
      </a-col>
    </a-row>

    <a-card class="workspace-card mt-4" :bordered="false">
      <template #title>最近更新</template>
      <template #extra>
        <span class="card-extra">今日变化</span>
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

.module-card {
  height: 100%;
  background: #f8fbff;
}

.module-card__line {
  width: 42px;
  height: 4px;
  border-radius: 999px;
  margin-bottom: 14px;
}

.module-card__title {
  color: #162031;
  font-size: 16px;
  font-weight: 600;
}

.module-card__desc {
  min-height: 44px;
  margin: 8px 0 12px;
  color: #5b6b82;
  font-size: 13px;
  line-height: 1.6;
}

.card-extra {
  color: #8a9aaf;
  font-size: 12px;
}

.list-title {
  color: #162031;
  font-size: 14px;
  font-weight: 600;
}

.list-desc {
  margin-top: 4px;
  color: #5b6b82;
  font-size: 13px;
  line-height: 1.5;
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

.health-list__dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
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
