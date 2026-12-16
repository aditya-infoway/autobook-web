import type { ReactNode } from "react";
import { routePath, type RouteKey } from "../types/routes";
export function AppLink({
  route,
  children,
  className,
}: {
  route: RouteKey;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a className={className} href={routePath(route)}>
      {children}
    </a>
  );
}
