import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    fullyParallel: false,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: 1,
    reporter: [
        ['html'],
        ['list']
    ],
    use: {
        baseURL: 'file://' + process.cwd().replace(/\\/g, '/') + '/index.html',
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'on',
    },

    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
    ],
});
