import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { PlantDetailsSelectors } from '../selectors/plantDetailsSelectors';

export class PlantDetailsPage extends BasePage {

    // Breadcrumb Navigation
    readonly breadcrumb: Locator;
    readonly dashboardLink: Locator;
    readonly solarPlantsLink: Locator;
    readonly activeBreadcrumb: Locator;

    // Plant Header
    readonly plantHeading: Locator;
    readonly plantHeader: Locator;
    readonly plantMetadata: Locator;
    readonly plantStatus: Locator;

    // Active Alerts
    readonly activeAlertsBanner: Locator;
    readonly activeAlertsCount: Locator;
    readonly activeAlertTitles: Locator;
    readonly viewAlertsLink: Locator;

    // KPI Cards
    readonly kpiCards: Locator;
    readonly kpiValues: Locator;
    readonly kpiLabels: Locator;

    // Production Charts
    readonly hourlyProductionHeading: Locator;
    readonly dailyProductionHeading: Locator;
    readonly hourlyChart: Locator;
    readonly dailyChart: Locator;

    // Plant Information
    readonly plantInformationHeading: Locator;
    readonly informationList: Locator;
    readonly informationLabels: Locator;
    readonly informationValues: Locator;

    // Panel Inventory
    readonly panelInventoryHeading: Locator;
    readonly panelCountBadge: Locator;
    readonly panelsTable: Locator;
    readonly tableHeaders: Locator;
    readonly panelRows: Locator;
    readonly panelStatuses: Locator;

    constructor(page: Page) {
        super(page);

        // Breadcrumb Navigation
        this.breadcrumb = page.locator(
            PlantDetailsSelectors.breadcrumb
        );

        this.dashboardLink = this.breadcrumb.getByRole('link', {
            name: PlantDetailsSelectors.dashboardLink,
            exact: true
        });

        this.solarPlantsLink = this.breadcrumb.getByRole('link', {
            name: PlantDetailsSelectors.solarPlantsLink,
            exact: true
        });

        this.activeBreadcrumb = this.breadcrumb.locator(
            PlantDetailsSelectors.activeBreadcrumb
        );

        // Plant Header
        this.plantHeader = page.locator(
            PlantDetailsSelectors.plantHeader
        );

        this.plantHeading = this.plantHeader.locator(
            PlantDetailsSelectors.plantHeading
        );

        this.plantMetadata = this.plantHeader.locator(
            PlantDetailsSelectors.plantMetadata
        );

        this.plantStatus = this.plantHeader.locator(
            PlantDetailsSelectors.plantStatus
        );

        // Active Alerts
        this.activeAlertsBanner = page.locator(
            PlantDetailsSelectors.activeAlertsBanner
        );

        this.activeAlertsCount = this.activeAlertsBanner.locator(
            PlantDetailsSelectors.activeAlertsCount
        );

        this.activeAlertTitles = this.activeAlertsBanner.locator(
            PlantDetailsSelectors.activeAlertTitles
        );

        this.viewAlertsLink = this.activeAlertsBanner.getByRole('link', {
            name: PlantDetailsSelectors.viewAlertsLink
        });

        // KPI Cards
        this.kpiCards = page.locator(
            PlantDetailsSelectors.kpiCards
        );

        this.kpiValues = this.kpiCards.locator(
            PlantDetailsSelectors.kpiValue
        );

        this.kpiLabels = this.kpiCards.locator(
            PlantDetailsSelectors.kpiLabel
        );

        // Production Charts
        this.hourlyProductionHeading = page.getByRole('heading', {
            name: PlantDetailsSelectors.hourlyProductionHeading
        });

        this.dailyProductionHeading = page.getByRole('heading', {
            name: PlantDetailsSelectors.dailyProductionHeading
        });

        this.hourlyChart = page.locator(
            PlantDetailsSelectors.hourlyChart
        );

        this.dailyChart = page.locator(
            PlantDetailsSelectors.dailyChart
        );

        // Plant Information
        this.plantInformationHeading = page.getByRole('heading', {
            name: PlantDetailsSelectors.plantInformationHeading
        });

        const informationCard = page.locator(
            PlantDetailsSelectors.card
        ).filter({
            has: this.plantInformationHeading
        });

        this.informationList = informationCard.locator(
            PlantDetailsSelectors.informationList
        );

        this.informationLabels = this.informationList.locator(
            PlantDetailsSelectors.informationLabels
        );

        this.informationValues = this.informationList.locator(
            PlantDetailsSelectors.informationValues
        );

        // Panel Inventory
        this.panelInventoryHeading = page.getByRole('heading', {
            name: PlantDetailsSelectors.panelInventoryHeading
        });

        const inventoryCard = page.locator(
            PlantDetailsSelectors.card
        ).filter({
            has: this.panelInventoryHeading
        });

        this.panelCountBadge = inventoryCard.locator(
            PlantDetailsSelectors.panelCountBadge
        );

        this.panelsTable = inventoryCard.locator(
            PlantDetailsSelectors.panelsTable
        );

        this.tableHeaders = this.panelsTable.locator(
            PlantDetailsSelectors.tableHeaders
        );

        this.panelRows = this.panelsTable.locator(
            PlantDetailsSelectors.panelRows
        );

        this.panelStatuses = this.panelRows.locator(
            PlantDetailsSelectors.panelStatus
        );
    }

    // Get displayed plant name
    async getPlantName(): Promise<string> {
        return await this.plantHeading.innerText();
    }

    // Get displayed plant status
    async getPlantStatus(): Promise<string> {
        return await this.plantStatus.innerText();
    }

    // Get displayed KPI labels
    async getKpiLabels(): Promise<string[]> {
        return await this.kpiLabels.allTextContents();
    }

    // Get panel inventory headers
    async getTableHeaders(): Promise<string[]> {
        return await this.tableHeaders.allTextContents();
    }

    // Get displayed panel count
    async getPanelCount(): Promise<number> {
        return await this.panelRows.count();
    }

    // Navigate back to Solar Plants
    async navigateToSolarPlants(): Promise<void> {
        await this.solarPlantsLink.click();
    }

    // Navigate back to Dashboard
    async navigateToDashboard(): Promise<void> {
        await this.dashboardLink.click();
    }

    // Navigate to Alerts
    async navigateToAlerts(): Promise<void> {
        await this.viewAlertsLink.click();
    }
}