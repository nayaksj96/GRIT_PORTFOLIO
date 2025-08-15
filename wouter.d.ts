declare module 'wouter' {
  import { FC, ReactNode, ComponentType } from 'react';

  export function useRoute(pattern: string): [boolean, Record<string, string> | null];
  export function useLocation(): [string, (path: string, options?: { replace?: boolean }) => void];

  export const Link: FC<{ href: string; children: ReactNode; onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void; }>;
  export const Route: FC<{ path?: string; component?: ComponentType<any>; children?: ReactNode | ((params: Record<string, string>) => ReactNode); }>;
  export const Switch: FC<{ children: ReactNode; }>;
  export const Router: FC<{ children: ReactNode; hook: any; }>;
}

declare module 'wouter/use-hash-location' {
  export default function useHashLocation(): [string, (path: string, options?: { replace?: boolean }) => void];
}