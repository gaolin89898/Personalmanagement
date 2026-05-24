<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import PersonalWorkspaceShell from "@/features/personal-management/components/workspace/PersonalWorkspaceShell.vue";
import { type PersonalSection, usePersonalWorkspace } from "@/features/personal-management/composables/usePersonalWorkspace";
import { useWorkspaceApi } from "@/features/personal-management/composables/useWorkspaceApi";
import DashboardOverviewView from "@/features/personal-management/views/DashboardOverviewView.vue";
import DocumentCenterView from "@/features/personal-management/views/DocumentCenterView.vue";
import PlannerView from "@/features/personal-management/views/PlannerView.vue";
import BookmarksView from "@/features/personal-management/views/BookmarksView.vue";
import HabitsView from "@/features/personal-management/views/HabitsView.vue";

const route = useRoute();
const router = useRouter();
const workspace = usePersonalWorkspace();
const { workspace: apiWorkspace, loading, error } = useWorkspaceApi();

const pageCopy: Record<PersonalSection, { title: string; description: string }> = {
  overview: {
    title: "个人管理总览",
    description: "把文档、计划、收藏与习惯放在同一个控制面板里。"
  },
  documents: {
    title: "文档中心",
    description: "统一管理 Obsidian 笔记、博客草稿与发布节奏。"
  },
  planner: {
    title: "日历与待办",
    description: "把排期和执行放在一起，今天做什么一眼看清。"
  },
  bookmarks: {
    title: "收藏网站管理",
    description: "管理常用工具、灵感来源与高价值参考站点。"
  },
  habits: {
    title: "习惯追踪",
    description: "让稳定重复的动作真正变成你的系统能力。"
  }
};

const activeSection = computed<PersonalSection>(() => {
  const section = route.path.replace(/^\//, "");
  return (section in pageCopy ? section : "overview") as PersonalSection;
});

const currentPage = computed(() => pageCopy[activeSection.value]);
const sourceWorkspace = computed(() => apiWorkspace.value ?? workspace);

function handleChangeSection(section: PersonalSection) {
  void router.push(`/${section}`);
}
</script>

<template>
  <PersonalWorkspaceShell
    :active-section="activeSection"
    :sections="sourceWorkspace.menuItems"
    :page-title="currentPage.title"
    :page-description="currentPage.description"
    @change-section="handleChangeSection"
  >
    <a-alert v-if="loading" type="info" class="mb-4" show-icon>正在从 Go 后端加载个人管理台数据...</a-alert>
    <a-alert v-else-if="error" type="warning" class="mb-4" show-icon>
      后端接口暂时不可用，当前使用本地回退数据：{{ error }}
    </a-alert>

    <DashboardOverviewView
      v-if="activeSection === 'overview'"
      :stats="sourceWorkspace.overviewStats"
      :module-cards="sourceWorkspace.moduleCards"
      :snapshot-items="sourceWorkspace.todaySnapshot"
      :activities="sourceWorkspace.recentActivities"
      :health-items="sourceWorkspace.documentHealth"
    />

    <DocumentCenterView
      v-else-if="activeSection === 'documents'"
      :stats="sourceWorkspace.documentStats"
      :notes="sourceWorkspace.documentNotes"
      :drafts="sourceWorkspace.blogDrafts"
      :queue-items="sourceWorkspace.publishQueue"
      :health-items="sourceWorkspace.documentHealth"
      :activities="sourceWorkspace.documentActivities"
    />

    <PlannerView
      v-else-if="activeSection === 'planner'"
      :stats="sourceWorkspace.plannerStats"
      :agenda-items="sourceWorkspace.plannerAgenda"
      :task-groups="sourceWorkspace.plannerTaskGroups"
      :reminders="sourceWorkspace.plannerReminders"
      :changes="sourceWorkspace.plannerChanges"
    />

    <BookmarksView
      v-else-if="activeSection === 'bookmarks'"
      :stats="sourceWorkspace.bookmarkStats"
      :groups="sourceWorkspace.bookmarkGroups"
      :sites="sourceWorkspace.bookmarkSites"
      :quick-links="sourceWorkspace.quickLinks"
      :cleanup-items="sourceWorkspace.cleanupLinks"
      :activities="sourceWorkspace.bookmarkActivities"
    />

    <HabitsView
      v-else
      :stats="sourceWorkspace.habitStats"
      :habits="sourceWorkspace.habits"
      :rituals="sourceWorkspace.rituals"
    />
  </PersonalWorkspaceShell>
</template>
