import { createRouter } from "@tanstack/react-router";
import { routeTree } from "../.tanstack/routeTree.gen";

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
