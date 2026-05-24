<script setup lang="ts">
import { useToast } from "@/shared/composables/useToast";

const { toastState, removeToast } = useToast();

function toneClasses(tone: "success" | "warning" | "error" | "info") {
  switch (tone) {
    case "success":
      return "border-[#d6e9ca] bg-[#f5fbf0] text-[#245c1c]";
    case "warning":
      return "border-[#f1dfb2] bg-[#fff9eb] text-[#8a5b14]";
    case "error":
      return "border-[#f4c7c3] bg-[#fff5f4] text-[#a3362a]";
    default:
      return "border-[#d7dde8] bg-[#f7f9fc] text-[#344054]";
  }
}
</script>

<template>
  <div class="pointer-events-none fixed right-4 top-4 z-50 flex w-[min(360px,calc(100vw-2rem))] flex-col gap-3">
    <div
      v-for="toast in toastState.items"
      :key="toast.id"
      :class="toneClasses(toast.tone)"
      class="pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-[0_18px_36px_rgba(31,41,55,0.12)] backdrop-blur-sm"
    >
      <div class="mt-0.5 text-sm font-700">
        {{ toast.tone === "success" ? "成功" : toast.tone === "warning" ? "提醒" : toast.tone === "error" ? "错误" : "信息" }}
      </div>
      <div class="min-w-0 flex-1 text-sm leading-6">
        {{ toast.message }}
      </div>
      <button class="shrink-0 text-xs font-700 opacity-70 transition hover:opacity-100" type="button" @click="removeToast(toast.id)">
        关闭
      </button>
    </div>
  </div>
</template>
