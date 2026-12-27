import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  rootRouteId,
  RouterProvider,
} from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ClinicFooter } from "@/components/clinic/shell";
import { Route as PrivacyPolicyRoute } from "@/routes/privacy-policy";
import { Route as TermsRoute } from "@/routes/terms";
import { routeTree } from "@/routeTree.gen";

function renderInTestRouter(initialEntry: string) {
  const queryClient = new QueryClient();
  const testRoot = createRootRoute({
    component: () => (
      <QueryClientProvider client={queryClient}>
        <main>
          <Outlet />
        </main>
        <ClinicFooter />
      </QueryClientProvider>
    ),
  });
  const PrivacyComponent = PrivacyPolicyRoute.options.component!;
  const TermsComponent = TermsRoute.options.component!;
  const testTree = testRoot.addChildren([
    createRoute({
      getParentRoute: () => testRoot,
      path: "/privacy-policy",
      component: PrivacyComponent,
    }),
    createRoute({
      getParentRoute: () => testRoot,
      path: "/terms",
      component: TermsComponent,
    }),
  ]);
  const router = createRouter({
    routeTree: testTree,
    history: createMemoryHistory({ initialEntries: [initialEntry] }),
  });

  return render(<RouterProvider router={router} />);
}

// Match full-app routes without rendering RootShell (which renders <html> for SSR).
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches privacy policy and terms routes", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/privacy-policy").at(-1)?.routeId).toBe("/privacy-policy");
    expect(router.matchRoutes("/terms").at(-1)?.routeId).toBe("/terms");
  });

  it("renders footer links and privacy policy content", async () => {
    renderInTestRouter("/privacy-policy");

    expect(
      await screen.findByRole("heading", { name: /your privacy, explained clearly/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute(
      "href",
      "/privacy-policy",
    );
    expect(screen.getByRole("link", { name: "Terms & Disclaimer" })).toHaveAttribute(
      "href",
      "/terms",
    );
  });

  it("renders the terms and medical disclaimer page", async () => {
    renderInTestRouter("/terms");

    expect(
      await screen.findByRole("heading", { name: /important information before you visit/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /medical disclaimer/i })).toBeInTheDocument();
  });
});
