import { createApp, type Component } from "vue";
import ArcoVue from "@arco-design/web-vue";
import type { Router } from "vue-router";
import "@arco-design/web-vue/dist/arco.css";
import "@unocss/reset/tailwind.css";
import "uno.css";
import "@/shared/styles/base.css";

export function bootstrap(App: Component, router?: Router) {
  const app = createApp(App);
  app.use(ArcoVue);
  if (router) {
    app.use(router);
  }
  app.mount("#app");
}
