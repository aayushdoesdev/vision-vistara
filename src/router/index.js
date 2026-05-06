import BaseLayout from "@/layouts/BaseLayout.vue";
import HomeView from "@/views/HomeView.vue";
import AboutView from "@/views/AboutView.vue";
import ServicesView from "@/views/ServicesView.vue";
import ProjectsView from "@/views/ProjectsView.vue";
import BuildersView from "@/views/BuildersView.vue";
import ContactView from "@/views/ContactView.vue";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) return { el: to.hash, behavior: "smooth", top: 80 };
    return { top: 0 };
  },
  routes: [
    {
      path: "/",
      component: BaseLayout,
      children: [
        {
          name: "home",
          path: "",
          component: HomeView,
        },
        {
          name: "about",
          path: "about",
          component: AboutView,
        },
        {
          name: "services",
          path: "services",
          component: ServicesView,
        },
        {
          name: "projects",
          path: "projects",
          component: ProjectsView,
        },
        {
          name: "builders",
          path: "builders",
          component: BuildersView,
        },
        {
          name: "contact",
          path: "contact",
          component: ContactView,
        },
      ],
    },
  ],
});

export default router;
