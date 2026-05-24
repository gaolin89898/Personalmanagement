<script setup lang="ts">
import { computed } from "vue";
import type { PersonalSection, WorkspaceMenuItem } from "@/features/personal-management/composables/usePersonalWorkspace";

interface Props {
  activeSection: PersonalSection;
  sections: readonly WorkspaceMenuItem[];
  pageTitle: string;
  pageDescription: string;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  changeSection: [section: PersonalSection];
}>();

const selectedKeys = computed(() => [props.activeSection]);
</script>

<template>
  <a-layout class="workspace-shell">
    <a-layout-sider :width="260" class="workspace-sider" :collapsed="false" breakpoint="lg">
      <div class="workspace-brand">
        <div class="workspace-brand__mark">P</div>
        <div class="workspace-brand__copy">
          <div class="workspace-brand__title">个人管理台</div>
          <div class="workspace-brand__subtitle">PERSONAL OS</div>
        </div>
      </div>

      <div class="workspace-sider__section-label">工作空间</div>

      <a-menu
        class="workspace-menu"
        theme="light"
        :selected-keys="selectedKeys"
        @menu-item-click="emit('changeSection', $event as PersonalSection)"
      >
        <a-menu-item v-for="item in sections" :key="item.key">
          <div class="workspace-menu__item">
            <span>{{ item.label }}</span>
            <a-badge v-if="item.badge" :count="Number(item.badge)" />
          </div>
        </a-menu-item>
      </a-menu>

      <a-card class="workspace-sider__focus" :bordered="false" size="small">
        <template #title>本周重心</template>
        <p class="workspace-sider__focus-copy">
          优先保持文档输出、日历执行和收藏整理这三个系统同时有推进。
        </p>
        <a-progress :percent="0.74" :show-text="false" />
        <div class="workspace-sider__focus-meta">
          <span>系统同步度 74%</span>
          <span>3 个模块待细化</span>
        </div>
      </a-card>
    </a-layout-sider>

    <a-layout class="workspace-main">
      <a-layout-header class="workspace-header">
        <div class="workspace-header__copy">
          <h1 class="workspace-header__title">{{ pageTitle }}</h1>
          <p class="workspace-header__desc">{{ pageDescription }}</p>
        </div>

        <div class="workspace-header__actions">
          <a-input-search allow-clear placeholder="搜索模块、事项、笔记" size="large" />
          <a-button type="primary" size="large">快速进入</a-button>
        </div>
      </a-layout-header>

      <a-layout-content class="workspace-content">
        <slot />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<style scoped>
.workspace-shell {
  min-height: 100vh;
  background: transparent;
}

.workspace-sider {
  padding: 24px 20px;
  background: linear-gradient(180deg, #1c2a3a 0%, #162233 100%);
  border-right: 1px solid rgba(255, 255, 255, 0.06);
}

.workspace-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 26px;
}

.workspace-brand__mark {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 14px;
  background: linear-gradient(135deg, #60a5fa 0%, #2563eb 100%);
  color: #eff6ff;
  font-size: 18px;
  font-weight: 700;
}

.workspace-brand__title {
  color: #f8fbff;
  font-size: 18px;
  font-weight: 700;
}

.workspace-brand__subtitle {
  color: #b8cbe0;
  font-size: 11px;
  letter-spacing: 0.08em;
}

.workspace-sider__section-label {
  margin-bottom: 10px;
  color: #8ea3bc;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.workspace-menu {
  background: transparent;
  border: 0;
}

.workspace-menu :deep(.arco-menu-inner) {
  padding: 0;
}

.workspace-menu :deep(.arco-menu-item) {
  margin-bottom: 8px;
  border-radius: 14px;
  background: #dfeaff !important;
  overflow: hidden;
  box-shadow: 0 1px 0 rgba(15, 23, 42, 0.02), 0 10px 20px rgba(15, 23, 42, 0.05);
}

.workspace-menu :deep(.arco-menu-item:hover) {
  background: #e7f1ff !important;
}

.workspace-menu :deep(.arco-menu-item-inner) {
  width: 100%;
  padding: 14px 16px;
  background: transparent !important;
  color: #244672 !important;
}

.workspace-menu :deep(.arco-menu-item .arco-menu-title) {
  font-size: 14px;
  font-weight: 500;
}

.workspace-menu :deep(.arco-menu-item:not(.arco-menu-selected) .arco-menu-title) {
  color: #244672 !important;
}

.workspace-menu :deep(.arco-menu-item.arco-menu-selected) {
  background: #eef4ff !important;
}

.workspace-menu :deep(.arco-menu-item.arco-menu-selected .arco-menu-item-inner) {
  color: #15335e !important;
}

.workspace-menu :deep(.arco-menu-item.arco-menu-selected .arco-menu-title) {
  color: #15335e !important;
}

.workspace-menu :deep(.arco-menu-item .arco-badge-number) {
  background-color: #ef4444;
  color: #ffffff;
}

.workspace-menu__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
}

.workspace-sider__focus {
  margin-top: 24px;
  background: rgba(59, 130, 246, 0.14);
}

.workspace-sider__focus-copy {
  margin: 0 0 14px;
  color: #d9e7f5;
  font-size: 13px;
  line-height: 1.6;
}

.workspace-sider__focus-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
  color: #b8cbe0;
  font-size: 11px;
}

.workspace-main {
  background: transparent;
}

.workspace-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  height: auto;
  padding: 28px 28px 0;
  background: transparent;
}

.workspace-header__title {
  margin: 0;
  color: #122033;
  font-size: 30px;
  font-weight: 700;
  line-height: 1.1;
}

.workspace-header__desc {
  margin: 8px 0 0;
  color: #5b6b82;
  font-size: 14px;
}

.workspace-header__actions {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 360px;
}

.workspace-content {
  padding: 20px 28px 28px;
}

@media (max-width: 1100px) {
  .workspace-header {
    flex-direction: column;
  }

  .workspace-header__actions {
    min-width: 0;
    width: 100%;
    flex-wrap: wrap;
  }
}
</style>
