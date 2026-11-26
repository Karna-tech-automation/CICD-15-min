require('dotenv').config();
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 1,
  workers: 1,
  
  reporter: [
    ['list'],
    [
      '@playwright-labs/reporter-email',
      {
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT, 10),
        secure: process.env.SMTP_SECURE === 'true',
        username: process.env.SMTP_USER,
        password: process.env.SMTP_PASS,
        from: process.env.EMAIL_FROM,
        to: process.env.EMAIL_TO,
        

        send: 'always', 
        // --- The Magic Part ---
        template: 'shadcn-chart', 
        // Other options: 'shadcn', 'shadcn-themes', 'shadcn-button'
        
        subject: 'OrangeHRM Smoke Test - Report',
        
        // This ensures you get an email every 15 minutes, even if it passes
        statusFilter: ['passed', 'failed', 'timedout', 'interrupted'], 
      }
    ]
  ],

  use: {
    baseURL: process.env.BASE_URL,
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  }
});