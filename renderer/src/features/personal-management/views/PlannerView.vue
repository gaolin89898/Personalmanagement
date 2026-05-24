<script setup lang="ts">
import { computed } from "vue";
import { shallowRef } from "vue";
import WorkspaceStatGrid from "@/features/personal-management/components/workspace/WorkspaceStatGrid.vue";
import type {
  PlanChangeItem,
  PlannerTaskGroup,
  ReminderItem,
  SnapshotItem,
  WorkspaceStatItem
} from "@/features/personal-management/composables/usePersonalWorkspace";

interface Props {
  stats: readonly WorkspaceStatItem[];
  agendaItems: readonly SnapshotItem[];
  taskGroups: readonly PlannerTaskGroup[];
  reminders: readonly ReminderItem[];
  changes: readonly PlanChangeItem[];
}

const props = defineProps<Props>();

const currentDate = shallowRef(new Date());
const visibleAgenda = computed(() => [...props.agendaItems]);
const visibleTaskGroups = computed(() => [...props.taskGroups]);
const visibleReminders = computed(() => [...props.reminders]);
const visibleChanges = computed(() => [...props.changes]);
</script>

<template>
  <div class="workspace-view">
    <WorkspaceStatGrid :items="stats" />

    <a-row :gutter="[16, 16]" class="mt-4">
      <a-col :xs="24" :xl="16">
        <a-card class="workspace-card" :bordered="false">
          <template #title>本月排期</template>
          <template #extra>
            <a-radio-group type="button" size="small" default-value="month">
              <a-radio value="week">周视图</a-radio>
              <a-radio value="month">月视图</a-radio>
            </a-radio-group>
          </template>

          <a-calendar v-model="currentDate" :fullscreen="false" />
        </a-card>

        <a-card class="workspace-card mt-4" :bordered="false">
          <template #title>今日执行栈</template>
          <template #extra>
            <span class="card-extra">共 {{ agendaItems.length }} 项</span>
          </template>

          <a-list :bordered="false">
            <a-list-item v-for="item in visibleAgenda" :key="`${item.time}-${item.title}`">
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
          <template #title>待办清单</template>
          <template #extra>
            <span class="card-extra">高优先 3 项</span>
          </template>

          <a-space direction="vertical" fill>
            <a-card v-for="group in visibleTaskGroups" :key="group.title" class="group-card" :bordered="false">
              <template #title>
                <a-space>
                  <span class="group-card__dot" :style="{ backgroundColor: group.color }"></span>
                  <span>{{ group.title }}</span>
                </a-space>
              </template>

              <a-list size="small" :bordered="false">
                <a-list-item v-for="item in group.items" :key="item">{{ item }}</a-list-item>
              </a-list>
            </a-card>
          </a-space>
        </a-card>

        <a-card class="workspace-card mt-4" :bordered="false">
          <template #title>提醒与延后</template>
          <a-space direction="vertical" fill>
            <a-alert v-for="item in visibleReminders" :key="item.title" type="warning" show-icon>
              <template #title>{{ item.title }}</template>
              {{ item.deadline }}
            </a-alert>
          </a-space>
        </a-card>
      </a-col>
    </a-row>

    <a-card class="workspace-card mt-4" :bordered="false">
      <template #title>计划变更记录</template>
      <template #extra>
        <span class="card-extra">今日更新</span>
      </template>

      <a-table
        :pagination="false"
        :columns="[
          { title: '类型', dataIndex: 'type', width: 100 },
          { title: '事项', dataIndex: 'item' },
          { title: '状态', dataIndex: 'status', width: 120 },
          { title: '时间', dataIndex: 'updatedAt', width: 100 }
        ]"
        :data="visibleChanges"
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

.group-card {
  background: #f8fbff;
}

.group-card__dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
}
</style>
