
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { DashboardSelectors } from '../selectors/dashboardSelectors';

export class DashboardPage extends BasePage {

  readonly dashboardHeading: Locator;
  readonly lastUpdated: Locator;
  readonly kpiCards: Locator;
  readonly totalCapacity: Locator;
  readonly todayGeneration: Locator;
  readonly fleetPerformance: Locator;
  readonly co2Avoided: Locator;

  readonly plantStatusHeading: Locator;
  readonly viewAllPlants: Locator;
  readonly productionHeading: Locator;
  readonly hourlyChart: Locator;

  readonly plantsOverviewHeading: Locator;
  readonly plantsTable: Locator;
  readonly plantRows: Locator;

  readonly recentAlertsHeading: Locator;
  readonly recentAlertItems: Locator;
  readonly noRecentAlerts: Locator;

  readonly plantsViewAllLink: Locator;
  readonly alertsViewAllLink: Locator;

  constructor(page: Page) {
    super(page);

    this.dashboardHeading = page.getByRole('heading', {
      name: DashboardSelectors.dashboardHeading
    });

    this.lastUpdated = page.locator(DashboardSelectors.lastUpdated);
    this.kpiCards = page.locator(DashboardSelectors.kpiCards);

    this.totalCapacity = this.kpiCards.getByText(
      DashboardSelectors.totalCapacity, { exact: true }
    );

    this.todayGeneration = this.kpiCards.getByText(
      DashboardSelectors.todayGeneration, { exact: true }
    );

    this.fleetPerformance = this.kpiCards.getByText(
      DashboardSelectors.fleetPerformance, { exact: true }
    );

    this.co2Avoided = this.kpiCards.getByText(
      DashboardSelectors.co2Avoided, { exact: true }
    );

    this.plantStatusHeading = page.getByRole('heading', {
      name: DashboardSelectors.plantStatusHeading
    });

   this.viewAllPlants = page.getByRole('link', {
      name: DashboardSelectors.viewAllPlants,
      exact: false
   });

    this.productionHeading = page.getByRole('heading', {
      name: DashboardSelectors.productionHeading
    });

    this.hourlyChart = page.locator(DashboardSelectors.hourlyChart);

    this.plantsOverviewHeading = page.getByRole('heading', {
      name: DashboardSelectors.plantsOverviewHeading
    });

    const plantsCard = page.locator(DashboardSelectors.card)
      .filter({ has: this.plantsOverviewHeading });

    this.plantsTable = plantsCard.locator(DashboardSelectors.plantsTable);
    this.plantRows = plantsCard.locator(DashboardSelectors.plantRows);

    this.recentAlertsHeading = page.getByRole('heading', {
      name: DashboardSelectors.recentAlertsHeading
    });

    const alertsCard = page.locator(DashboardSelectors.card)
      .filter({ has: this.recentAlertsHeading });

    this.recentAlertItems = alertsCard.locator(
      DashboardSelectors.recentAlertItems
    );

    this.noRecentAlerts = alertsCard.getByText(
      DashboardSelectors.noRecentAlerts
    );

    this.plantsViewAllLink = plantsCard.getByRole('link', {
      name: DashboardSelectors.viewAllLink,
      exact: true
    });

    this.alertsViewAllLink = alertsCard.getByRole('link', {
      name: DashboardSelectors.viewAllLink,
      exact: true
    });
  }

  async open(): Promise<void> {
    await this.navigateTo('/');
  }

  async navigateToPlants(): Promise<void> {
    await this.viewAllPlants.click();
  }

  async navigateToPlantsOverview(): Promise<void> {
    await this.plantsViewAllLink.click();
  }

 async navigateToAlerts(): Promise<void> {
    await this.alertsViewAllLink.scrollIntoViewIfNeeded();
    await this.alertsViewAllLink.click();
}
}
