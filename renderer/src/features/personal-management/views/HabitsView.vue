<script setup lang="ts">
import WorkspaceStatGrid from "@/features/personal-management/components/workspace/WorkspaceStatGrid.vue";
import type { HabitItem, RitualItem, WorkspaceStatItem } from "@/features/personal-management/composables/usePersonalWorkspace";

interface Props {
  stats: readonly WorkspaceStatItem[];
  habits: readonly HabitItem[];
  rituals: readonly RitualItem[];
}

defineProps<Props>();
</script>

<template>
  <div class="workspace-view">
    <WorkspaceStatGrid :items="stats" />

    <a-row :gutter="[16, 16]" class="mt-4">
      <a-col :xs="24" :xl="14">
        <a-card class="workspace-card" :bordered="false">
          <template #title>习惯追踪</template>

          <a-space direction="vertical" fill>
            <a-card v-for="item in habits" :key="item.title" class="habit-card" :bordered="false">
              <div class="habit-card__row">
                <div>
                  <div class="habit-card__title">{{ item.title }}</div>
                  <div class="habit-card__meta">{{ item.streak }}</div>
                </div>
                <a-tag>{{ item.completion }}%</a-tag>
              </div>
              <a-progress :percent="item.completion / 100" :color="item.color" :show-text="false" />
            </a-card>
          </a-space>
        </a-card>
      </a-col>

      <a-col :xs="24" :xl="10">
        <a-card class="workspace-card" :bordered="false">
          <template #title>每日仪式</template>

          <a-timeline>
            <a-timeline-item v-for="item in rituals" :key="`${item.period}-${item.item}`">
              <div class="ritual-item__period">{{ item.period }}</div>
              <div class="ritual-item__title">{{ item.item }}</div>
              <div class="ritual-item__note">{{ item.note }}</div>
            </a-timeline-item>
          </a-timeline>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<style scoped>
.mt-4 {
  margin-top: 16px;
}

.habit-card {
  background: #f8fbff;
}

.habit-card__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.habit-card__title {
  color: #162031;
  font-size: 14px;
  font-weight: 600;
}

.habit-card__meta {
  margin-top: 4px;
  color: #5b6b82;
  font-size: 13px;
}

.ritual-item__period {
  color: #8a9aaf;
  font-size: 12px;
}

.ritual-item__title {
  color: #162031;
  font-size: 14px;
  font-weight: 600;
}

.ritual-item__note {
  color: #5b6b82;
  font-size: 13px;
  line-height: 1.5;
}
</style>
