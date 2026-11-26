const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');

test('OrangeHRM smoke – critical navigation', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboard = new DashboardPage(page);

  // 1. Login
  await loginPage.goto();
  await loginPage.login();

  // Assert we are on the dashboard (URL contains /dashboard)
  await expect(page).toHaveURL(/dashboard/);

  // 2–6. Navigate through critical modules
  await dashboard.navigateToAdmin();
  await expect(page).toHaveURL(/admin\/viewSystemUsers/);

  await dashboard.navigateToPIM();
  await expect(page).toHaveURL(/pim\/viewEmployeeList/);

  await dashboard.navigateToLeave();
  await expect(page).toHaveURL(/leave\/viewLeaveList/);

  await dashboard.navigateToTime();
  await expect(page).toHaveURL(/time\/viewEmployeeTimesheet/);

  await dashboard.navigateToRecruitment();
  await expect(page).toHaveURL(/recruitment\/viewCandidates/);

  // 7. Logout
  await dashboard.logout();
  await expect(page).toHaveURL(/auth\/login/);
});