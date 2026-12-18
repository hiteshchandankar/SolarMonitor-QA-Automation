
import { test, expect } from '../base/baseTest';
import { Users } from '../../test-data/users';

test.describe('Dashboard Functionality', () => {

  test.beforeEach(async ({ loginPage, dashboardPage }) => {
    await loginPage.open();

    await loginPage.login(
      Users.viewer.username,
      Users.viewer.password
    );

    await expect(dashboardPage.dashboardHeading).toBeVisible();
  });

  test('TC_005 - Verify Fleet Dashboard is displayed', async ({ dashboardPage }) => {
    await expect(dashboardPage.dashboardHeading).toBeVisible();
    await expect(dashboardPage.lastUpdated).toBeVisible();
  });

  test('TC_006 - Verify all four KPI cards', async ({ dashboardPage }) => {
    await expect(dashboardPage.kpiCards).toHaveCount(4);
    await expect(dashboardPage.totalCapacity).toBeVisible();
    await expect(dashboardPage.todayGeneration).toBeVisible();
    await expect(dashboardPage.fleetPerformance).toBeVisible();
    await expect(dashboardPage.co2Avoided).toBeVisible();
  });

  test('TC_007 - Verify Plant Status section', async ({ dashboardPage }) => {
    await expect(dashboardPage.plantStatusHeading).toBeVisible();
    await expect(dashboardPage.viewAllPlants).toBeVisible();
  });

  test('TC_008 - Verify Fleet Production chart', async ({ dashboardPage }) => {
    await expect(dashboardPage.productionHeading).toBeVisible();
    await expect(dashboardPage.hourlyChart).toBeVisible();
  });

  test('TC_009 - Verify Plants Overview table', async ({ dashboardPage }) => {
    await expect(dashboardPage.plantsOverviewHeading).toBeVisible();
    await expect(dashboardPage.plantsTable).toBeVisible();

    await expect(dashboardPage.plantRows.first()).toBeVisible();
  });

  test('TC_010 - Verify Recent Alerts section', async ({ dashboardPage }) => {
    await expect(dashboardPage.recentAlertsHeading).toBeVisible();

    await expect(
      dashboardPage.recentAlertItems.first()
        .or(dashboardPage.noRecentAlerts)
    ).toBeVisible();
  });

  test('TC_011 - Verify navigation to Plants page', async ({ dashboardPage, page }) => {
    await dashboardPage.navigateToPlants();

    await expect(page).toHaveURL(/\/Plants\/?$/i);
  });

  test('TC_012 - Verify navigation to Alerts page', async ({ dashboardPage, page }) => {
    await dashboardPage.navigateToAlerts();

    await expect(page).toHaveURL(/\/Alerts\/?$/i);
  });

});
