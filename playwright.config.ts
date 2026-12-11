import { defineConfig, devices } from '@playwright/test';

// Tests run against the static export (`npm run build` first), served the way a static host would serve it.
export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL: 'http://localhost:4321' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: { command: 'npx serve out -l 4321', url: 'http://localhost:4321', reuseExistingServer: !process.env.CI },
});
