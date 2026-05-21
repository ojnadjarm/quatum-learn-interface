import { RouterProvider } from 'react-router-dom';
import { router } from './routes/router';

/**
 * App root. Mounts the HashRouter — hash mode (`createHashRouter`) is
 * intentional so the built `dist/index.html` works when opened directly
 * via `file://`. The persistent 4-panel HUD shell is wired in Phase B
 * (see `src/shell/AppShell.tsx`).
 */
export default function App() {
  return <RouterProvider router={router} />;
}
