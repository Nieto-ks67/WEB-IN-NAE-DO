import { defineConfig, devices } from '@playwright/test';

/**
 * Pruebas de calidad sobre el build estático (dist/). Ver BUILD_PLAN paso 8 y QUALITY_CHECKLIST.
 * Local: `npm run build && npm test`. En CI: workflow .github/workflows/ci.yml.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: 0,
  reporter: process.env['CI'] ? [['github'], ['list']] : 'list',
  use: {
    baseURL: 'http://localhost:4321',
    trace: 'off',
  },
  projects: [
    { name: 'movil', use: { ...devices['Pixel 7'] } },
    // movil.spec.ts cambia el ancho de un celular (320–412 px): no aplica a escritorio.
    { name: 'escritorio', testIgnore: /movil\.spec\.ts/, use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    command: 'npx astro preview --port 4321',
    url: 'http://localhost:4321',
    reuseExistingServer: !process.env['CI'],
    timeout: 60_000,
  },
});
