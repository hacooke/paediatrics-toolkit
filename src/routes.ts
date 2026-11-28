/**
 * Client-side router for tool routes.
 * Simple hash-based routing for PWA compatibility.
 */

export type Route =
  | 'home'
  | 'tools/maintenance-fluids'
  | 'tools/neonatal-jaundice'
  | 'tools/bp-percentile'
  | 'tools/growth-charts'
  | 'tools/paracetamol-overdose'
  | 'tools/weight-loss'
  | 'tools/wetflag'
  | 'settings';

export interface RouteMatch {
  route: Route;
  params: Record<string, string>;
}

const routePatterns: Array<{ pattern: RegExp; route: Route; paramNames: string[] }> = [
  { pattern: /^\/$/, route: 'home', paramNames: [] },
  { pattern: /^\/tools\/maintenance-fluids\/?$/, route: 'tools/maintenance-fluids', paramNames: [] },
  { pattern: /^\/tools\/neonatal-jaundice\/?$/, route: 'tools/neonatal-jaundice', paramNames: [] },
  { pattern: /^\/tools\/bp-percentile\/?$/, route: 'tools/bp-percentile', paramNames: [] },
  { pattern: /^\/tools\/growth-charts\/?$/, route: 'tools/growth-charts', paramNames: [] },
  { pattern: /^\/tools\/paracetamol-overdose\/?$/, route: 'tools/paracetamol-overdose', paramNames: [] },
  { pattern: /^\/tools\/weight-loss\/?$/, route: 'tools/weight-loss', paramNames: [] },
  { pattern: /^\/tools\/wetflag\/?$/, route: 'tools/wetflag', paramNames: [] },
  { pattern: /^\/settings\/?$/, route: 'settings', paramNames: [] },
];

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

export function navigate(route: Route, params?: Record<string, string>): void {
  let path: string;
  switch (route) {
    case 'home': path = '/'; break;
    case 'tools/maintenance-fluids': path = '/tools/maintenance-fluids'; break;
    case 'tools/neonatal-jaundice': path = '/tools/neonatal-jaundice'; break;
    case 'tools/bp-percentile': path = '/tools/bp-percentile'; break;
    case 'tools/growth-charts': path = '/tools/growth-charts'; break;
    case 'tools/paracetamol-overdose': path = '/tools/paracetamol-overdose'; break;
    case 'tools/weight-loss': path = '/tools/weight-loss'; break;
    case 'tools/wetflag': path = '/tools/wetflag'; break;
    case 'settings': path = '/settings'; break;
    default: path = '/';
  }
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
