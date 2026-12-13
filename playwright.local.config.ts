import base from './playwright.config';
import { defineConfig } from '@playwright/test';
export default defineConfig({
  ...base,
  use: { ...base.use, baseURL: 'http://localhost:4484' },
  webServer: { command: 'npx astro preview --port 4484 --ignore-lock', url: 'http://localhost:4484', reuseExistingServer: false },
});
