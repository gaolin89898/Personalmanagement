<script setup lang="ts">
import { computed } from "vue";
import type { WorkspaceStatItem } from "@/features/personal-management/composables/usePersonalWorkspace";

interface Props {
  items: readonly WorkspaceStatItem[];
}

const props = defineProps<Props>();

const normalizedItems = computed(() =>
  props.items.map((item) => {
    const numericValue = Number(item.value);

    return {
      ...item,
      statisticValue: Number.isNaN(numericValue) ? undefined : numericValue
    };
  })
);
</script>

<template>
  <a-row :gutter="[16, 16]">
    <a-col v-for="item in normalizedItems" :key="item.key" :xs="24" :sm="12" :xl="6">
      <a-card class="workspace-card stat-card" :bordered="false">
        <div class="stat-card__header">
          <span class="stat-card__label">{{ item.label }}</span>
          <span class="stat-card__dot" :style="{ backgroundColor: item.color }"></span>
        </div>
        <a-statistic v-if="item.statisticValue !== undefined" :value="item.statisticValue" />
        <div v-else class="stat-card__string-value">{{ item.value }}</div>
        <div class="stat-card__meta">{{ item.meta }}</div>
      </a-card>
    </a-col>
  </a-row>
</template>

<style scoped>
.stat-card {
  min-height: 132px;
}

.stat-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.stat-card__label {
  color: #5b6b82;
  font-size: 13px;
  font-weight: 500;
}

.stat-card__dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
}

.stat-card__meta {
  margin-top: 12px;
  color: #8292a8;
  font-size: 12px;
  line-height: 1.5;
}

.stat-card__string-value {
  color: #162031;
  font-size: 30px;
  font-weight: 700;
  line-height: 1.2;
}
</style>
