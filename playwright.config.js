require('dotenv').config();
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 1,
  workers: 1,               // smoke tests are small; parallelism not needed
  reporter: [
    ['list'],
    [
      'playwright-mail-reporter',
      {
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT, 10),
        secure: process.env.SMTP_SECURE === 'true',
        username: process.env.SMTP_USER,
        password: process.env.SMTP_PASS,
        from: process.env.EMAIL_FROM,
        to: process.env.EMAIL_TO,          // lakshminathakarna@gmail.com
        subject: 'OrangeHRM Smoke Test – Every 15 min',
        linkToResults: process.env.REPORT_URL || '',
        mailOnSuccess: true,                // send email even when tests pass
        showError: true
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