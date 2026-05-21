import { RoutePlaceholder } from './RoutePlaceholder';

/** Catch-all route. */
export function NotFoundRoute() {
  return <RoutePlaceholder route="FAULT // 404" note="ROUTE NOT FOUND" />;
}
