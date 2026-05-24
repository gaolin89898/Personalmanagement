import { defineConfig, presetUno, transformerVariantGroup } from "unocss";

export default defineConfig({
  presets: [presetUno()],
  transformers: [transformerVariantGroup()],
  shortcuts: {
    "panel-card":
      "rounded-[28px] border border-white/50 bg-white/78 shadow-[0_24px_60px_rgba(31,41,55,0.08)] backdrop-blur-sm",
    "panel-card-soft":
      "rounded-[24px] border border-[#eadfce] bg-[rgba(250,248,244,0.92)] shadow-[0_10px_24px_rgba(31,41,55,0.04)]",
    "kicker-text": "text-[11px] font-700 uppercase tracking-[0.18em] text-[#9a6c2f]",
    "section-title": "text-[1.5rem] font-700 leading-[1.2] text-[#1f2937]",
    "muted-text": "text-[0.95rem] leading-[1.75] text-[#6b7280]",
    "input-base":
      "w-full rounded-2xl border border-[#e5d7c3] bg-white/88 px-4 py-3 text-[15px] text-[#1f2937] outline-none transition focus:border-[#cf8c34] focus:ring-2 focus:ring-[#f7ddb5] placeholder:text-[#a8a29e]",
    "button-base": "inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-600 transition duration-200",
    "button-primary":
      "button-base bg-[#1f2937] text-white shadow-[0_14px_30px_rgba(31,41,55,0.16)] hover:bg-[#111827] hover:-translate-y-[1px]",
    "button-secondary":
      "button-base border border-[#e5d7c3] bg-white/88 text-[#1f2937] hover:border-[#d1b48f] hover:-translate-y-[1px]",
    "button-danger":
      "button-base border border-[#efc6c0] bg-[#fff4f2] text-[#b42318] hover:border-[#e7a39a] hover:-translate-y-[1px]"
  }
});
