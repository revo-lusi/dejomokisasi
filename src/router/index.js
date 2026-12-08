import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import AboutView from "../views/AboutView.vue";
import HistoryView from "../views/SejarahView.vue";
import KamusJomokView from "../views/KamusJomokView.vue";
import AlternatifView from "../views/AlternatifView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/dejomokisasi/", component: HomeView },
    { path: "/dejomokisasi/tentang", component: AboutView },
    { path: "/dejomokisasi/sejarah", component: HistoryView },
    { path: "/dejomokisasi/kamusjomok", component: KamusJomokView },
    { path: "/dejomokisasi/alternatif", component: AlternatifView },
  ],
});

export default router;
