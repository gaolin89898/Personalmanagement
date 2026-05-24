import { reactive, readonly } from "vue";

type ToastTone = "success" | "warning" | "error" | "info";

interface ToastItem {
  id: number;
  message: string;
  tone: ToastTone;
}

const toastState = reactive({
  items: [] as ToastItem[]
});

let toastSeed = 0;

function removeToast(id: number) {
  toastState.items = toastState.items.filter((item) => item.id !== id);
}

function showToast(message: string, tone: ToastTone = "info", duration = 2600) {
  const trimmedMessage = message.trim();
  if (!trimmedMessage) {
    return;
  }

  const id = ++toastSeed;
  toastState.items.push({
    id,
    message: trimmedMessage,
    tone
  });

  window.setTimeout(() => {
    removeToast(id);
  }, duration);
}

export function useToast() {
  return {
    toastState: readonly(toastState),
    removeToast,
    showToast,
    showSuccess: (message: string, duration?: number) => showToast(message, "success", duration),
    showWarning: (message: string, duration?: number) => showToast(message, "warning", duration),
    showError: (message: string, duration?: number) => showToast(message, "error", duration),
    showInfo: (message: string, duration?: number) => showToast(message, "info", duration)
  };
}
