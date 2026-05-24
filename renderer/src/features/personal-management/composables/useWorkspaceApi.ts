import { computed, onMounted, readonly, shallowRef } from "vue";
import { usePersonalWorkspace, type PersonalWorkspaceData } from "@/features/personal-management/composables/usePersonalWorkspace";

export interface WorkspacePayload extends PersonalWorkspaceData {}

const fallbackWorkspace = usePersonalWorkspace();

export function useWorkspaceApi() {
  const workspace = shallowRef<WorkspacePayload | null>(null);
  const loading = shallowRef(false);
  const error = shallowRef<string | null>(null);
  const apiBase = computed(() => import.meta.env.VITE_API_BASE_URL || "");

  async function loadWorkspace() {
    loading.value = true;
    error.value = null;

    try {
      const response = await fetch(`${apiBase.value}/api/workspace`);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      workspace.value = await response.json();
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Failed to load workspace";
      workspace.value = fallbackWorkspace;
    } finally {
      loading.value = false;
    }
  }

  onMounted(() => {
    void loadWorkspace();
  });

  return {
    workspace: computed(() => workspace.value ?? fallbackWorkspace),
    loading: readonly(loading),
    error: readonly(error),
    loadWorkspace
  };
}
