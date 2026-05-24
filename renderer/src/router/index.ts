import { createRouter, createWebHistory } from "vue-router";
import DashboardOverviewView from "@/features/personal-management/views/DashboardOverviewView.vue";
import DocumentCenterView from "@/features/personal-management/views/DocumentCenterView.vue";
import PlannerView from "@/features/personal-management/views/PlannerView.vue";
import BookmarksView from "@/features/personal-management/views/BookmarksView.vue";
import HabitsView from "@/features/personal-management/views/HabitsView.vue";

export const personalRoutes = [
  { path: "/", redirect: "/overview" },
  { path: "/overview", name: "overview", component: DashboardOverviewView },
  { path: "/documents", name: "documents", component: DocumentCenterView },
  { path: "/planner", name: "planner", component: PlannerView },
  { path: "/bookmarks", name: "bookmarks", component: BookmarksView },
  { path: "/habits", name: "habits", component: HabitsView }
];

const router = createRouter({
  history: createWebHistory(),
  routes: personalRoutes,
  scrollBehavior() {
    return { top: 0 };
  }
});

export default router;
