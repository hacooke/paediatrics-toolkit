/**
 * Client-side router for tool routes.
 * Simple hash-based routing for PWA compatibility.
 * Single source of truth: src/lib/tools.ts
 */

import { tools, type AppRoute } from './lib/tools';

// Build route patterns from tools config (single source of truth)
const toolRoutePatterns = tools.map(tool => ({
  pattern: new RegExp(`^/tools/${tool.id}\\/?$`),
  route: `tools/${tool.id}` as AppRoute,
  paramNames: [] as string[],
}));

const routePatterns: Array<{ pattern: RegExp; route: AppRoute; paramNames: string[] }> = [
  { pattern: /^\/$/, route: 'home', paramNames: [] },
  ...toolRoutePatterns,
  { pattern: /^\/settings\/?$/, route: 'settings', paramNames: [] },
];

export type RouteMatch = {
  route: AppRoute;
  params: Record<string, string>;
};

export function parseRoute(pathname: string): RouteMatch {
  for (const { pattern, route, paramNames } of routePatterns) {
    const match = pathname.match(pattern);
    if (match) {
      const params: Record<string, string> = {};
      paramNames.forEach((name, i) => { params[name] = match[i + 1]; });
      return { route, params };
    }
  }
  return { route: 'home', params: {} };
}

export function getPathname(): string {
  const hash = window.location.hash.slice(1);
  return hash || window.location.pathname;
}

/** Derive path from routePatterns (single source of truth) */
function routeToPath(route: AppRoute, params?: Record<string, string>): string {
  // Find the pattern for this route
  const entry = routePatterns.find(p => p.route === route);
  if (!entry) return '/';

  // For static routes (no params), extract the base path from the regex
  const staticRoutes: Record<AppRoute, string> = {
    home: '/',
    settings: '/settings',
    ...Object.fromEntries(tools.map(t => [`tools/${t.id}` as AppRoute, `/tools/${t.id}`])),
  } as Record<AppRoute, string>;

  let path = staticRoutes[route] || '/';

  // Replace params if any (future-proofing for dynamic routes)
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      path = path.replace(`:${key}`, value);
    });
  }

  return path;
}

export function navigate(route: AppRoute, params?: Record<string, string>): void {
  const path = routeToPath(route, params);
  window.location.hash = path;
}

import { writable } from 'svelte/store';

export const currentRoute = writable<RouteMatch>({ route: 'home', params: {} });

export function initRouter(): () => void {
  const handleChange = () => {
    currentRoute.set(parseRoute(getPathname()));
  };
  handleChange();
  window.addEventListener('hashchange', handleChange);
  window.addEventListener('popstate', handleChange);
  return () => {
    window.removeEventListener('hashchange', handleChange);
    window.removeEventListener('popstate', handleChange);
  };
}