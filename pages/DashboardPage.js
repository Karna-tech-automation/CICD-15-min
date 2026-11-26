class DashboardPage {
  constructor(page) {
    this.page = page;
    // Top navigation menu items
    this.adminLink = page.getByRole('link', { name: 'Admin' });
    this.pimLink = page.getByRole('link', { name: 'PIM' });
    this.leaveLink = page.getByRole('link', { name: 'Leave' });
    this.timeLink = page.getByRole('link', { name: 'Time' });
    this.recruitmentLink = page.getByRole('link', { name: 'Recruitment' });

    // User dropdown / logout
    this.userDropdown = page.locator('.oxd-userdropdown-tab');
    this.logoutLink = page.getByRole('menuitem', { name: 'Logout' });
  }

  async navigateToAdmin()   { await this.adminLink.click(); }
  async navigateToPIM()     { await this.pimLink.click(); }
  async navigateToLeave()   { await this.leaveLink.click(); }
  async navigateToTime()    { await this.timeLink.click(); }
  async navigateToRecruitment() { await this.recruitmentLink.click(); }

  async logout() {
    await this.userDropdown.click();
    await this.logoutLink.click();
  }
}

module.exports = { DashboardPage };