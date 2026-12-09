import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import AboutView from "../views/AboutView.vue";
import HistoryView from "../views/SejarahView.vue";
import KamusJomokView from "../views/KamusJomokView.vue";
import AlternatifView from "../views/AlternatifView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", component: HomeView },
    { path: "/tentang", component: AboutView },
    { path: "/sejarah", component: HistoryView },
    { path: "/kamusjomok", component: KamusJomokView },
    { path: "/alternatif", component: AlternatifView },
  ],
});

export default router;
