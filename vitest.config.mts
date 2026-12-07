/// <reference types="vitest" />
// `.mts`, not `.ts`. This package has no `"type": "module"`, so Vite loads a
// plain `.ts` config as CommonJS and warns that the ESM syntax below is
// unsupported by the native config loader it plans to default to. Adding
// `"type": "module"` would be the other fix, but that reinterprets every `.js`
// in the package — including the CommonJS cache handler Next `require`s at
// runtime — so the extension is the narrower change.
import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  test: {
    // `node`, not `jsdom`. Nothing here renders a component yet — these suites
    // cover route-handler auth and pure invalidation logic — and jsdom would
    // pull in a DOM these tests never touch. Switch to jsdom (and add
    // @vitejs/plugin-react) the day a component test lands.
    environment: 'node',
    globals: true,
    // `deploy/` holds the release tooling (bash). Its tests run the real scripts against throwaway git repos and directories.
    include: ['src/**/*.{test,spec}.{ts,tsx}', 'deploy/**/*.test.ts'],
  },
});
