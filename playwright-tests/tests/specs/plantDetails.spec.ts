import { test, expect } from '../base/baseTest';
import { Users } from '../../test-data/users';
import { PlantDetailsData } from '../../test-data/plantDetails';

test.describe('Plant Details Functionality', () => {

    test.beforeEach(async ({
        loginPage,
        dashboardPage,
        plantsPage,
        plantDetailsPage
    }) => {

        await loginPage.open();

        await loginPage.login(
            Users.viewer.username,
            Users.viewer.password
        );

        await expect(dashboardPage.dashboardHeading)
            .toBeVisible();

        await plantsPage.open();

        await expect(plantsPage.pageHeading)
            .toBeVisible();

        await plantsPage.searchPlant(
            PlantDetailsData.plant.name
        );

        await expect(plantsPage.plantCards)
            .toHaveCount(1);

        await plantsPage.openFirstPlantDetails();

        await expect(plantDetailsPage.plantHeading)
            .toHaveText(PlantDetailsData.plant.name);
    });

    test('TC_022 - Verify Plant Details page', async ({
        plantDetailsPage, page
    }) => {

        await expect(page)
            .toHaveURL(/\/Plants\/Detail\/\d+\/?$/i);

        await expect(plantDetailsPage.plantHeading)
            .toBeVisible();

        await expect(plantDetailsPage.breadcrumb)
            .toBeVisible();

        await expect(plantDetailsPage.activeBreadcrumb)
            .toHaveText(PlantDetailsData.plant.name);
    });

    test('TC_023 - Verify plant basic information', async ({
        plantDetailsPage
    }) => {

        const data = PlantDetailsData.plant;

        await expect(plantDetailsPage.plantHeading)
            .toHaveText(data.name);

        await expect(plantDetailsPage.plantMetadata)
            .toContainText(data.location);

        await expect(plantDetailsPage.plantMetadata)
            .toContainText(data.region);

        await expect(plantDetailsPage.plantMetadata)
            .toContainText(data.commissioned);

        await expect(plantDetailsPage.plantStatus)
            .toHaveText(data.status);
    });

    test('TC_024 - Verify all six KPI cards', async ({
        plantDetailsPage
    }) => {

        await expect(plantDetailsPage.kpiCards)
            .toHaveCount(PlantDetailsData.expectedKpiCount);

        await expect(plantDetailsPage.kpiLabels)
            .toHaveText([...PlantDetailsData.kpiLabels]);

        await expect(plantDetailsPage.kpiValues)
            .toHaveCount(PlantDetailsData.expectedKpiCount);

        for (const value of await plantDetailsPage.kpiValues.all()) {

            await expect(value).toBeVisible();
            await expect(value).toHaveText(/\d/);
        }
    });

    test('TC_025 - Verify Hourly Production chart', async ({
        plantDetailsPage
    }) => {

        await expect(plantDetailsPage.hourlyProductionHeading)
            .toBeVisible();

        await expect(plantDetailsPage.hourlyChart)
            .toBeVisible();
    });

    test('TC_026 - Verify Daily Production chart', async ({
        plantDetailsPage
    }) => {

        await expect(plantDetailsPage.dailyProductionHeading)
            .toBeVisible();

        await expect(plantDetailsPage.dailyChart)
            .toBeVisible();
    });

    test('TC_027 - Verify Plant Information section', async ({
        plantDetailsPage
    }) => {

        const data = PlantDetailsData.plant;

        await expect(plantDetailsPage.plantInformationHeading)
            .toBeVisible();

        await expect(plantDetailsPage.informationList)
            .toBeVisible();

        await expect(plantDetailsPage.informationLabels)
            .toHaveText([...PlantDetailsData.informationLabels]);

        await expect(plantDetailsPage.informationValues)
            .toHaveCount(PlantDetailsData.informationLabels.length);

        await expect(plantDetailsPage.informationValues.nth(0))
            .toHaveText(data.capacity);

        await expect(plantDetailsPage.informationValues.nth(1))
            .toHaveText(data.totalPanels);

        await expect(plantDetailsPage.informationValues.nth(6))
            .toHaveText(data.region);
    });

    test('TC_028 - Verify Panel Inventory table headers', async ({
        plantDetailsPage
    }) => {

        await expect(plantDetailsPage.panelInventoryHeading)
            .toBeVisible();

        await expect(plantDetailsPage.panelsTable)
            .toBeVisible();

        await expect(plantDetailsPage.tableHeaders)
            .toHaveText([
                ...PlantDetailsData.panelInventory.tableHeaders
            ]);
    });

    test('TC_029 - Verify Panel Inventory records', async ({
        plantDetailsPage
    }) => {

        const data = PlantDetailsData.panelInventory;

        await expect(plantDetailsPage.panelRows)
            .toHaveCount(data.expectedCount);

        await expect(plantDetailsPage.panelCountBadge)
            .toHaveText(`${data.expectedCount} shown`);

        await expect(plantDetailsPage.panelStatuses)
            .toHaveCount(data.expectedCount);

        const statuses =
            await plantDetailsPage.panelStatuses.allTextContents();

        for (const status of statuses) {

            expect(data.validStatuses)
                .toContain(status.trim());
        }
    });

    test('TC_030 - Verify Active Alerts banner', async ({
        plantDetailsPage
    }) => {

        await expect(plantDetailsPage.activeAlertsBanner)
            .toBeVisible();

        await expect(plantDetailsPage.activeAlertsCount)
            .toHaveText(/\d+ active alert\(s\)/);

        const alertText =
            await plantDetailsPage.activeAlertsCount.innerText();

        const alertCount = parseInt(alertText, 10);

        expect(alertCount).toBeGreaterThanOrEqual(
            PlantDetailsData.activeAlerts.minimumCount
        );

        await expect(plantDetailsPage.activeAlertTitles.first())
            .toBeVisible();

        await expect(plantDetailsPage.viewAlertsLink)
            .toBeVisible();
    });

    test('TC_031 - Verify breadcrumb navigation to Solar Plants', async ({
        plantDetailsPage, plantsPage, page
    }) => {

        await plantDetailsPage.navigateToSolarPlants();

        await expect(page)
            .toHaveURL(/\/Plants\/?$/i);

        await expect(plantsPage.pageHeading)
            .toBeVisible();
    });

    test('TC_032 - Verify breadcrumb navigation to Dashboard', async ({
        plantDetailsPage, dashboardPage, page
    }) => {

        await plantDetailsPage.navigateToDashboard();

        await expect(page).toHaveURL(/\/$/);

        await expect(dashboardPage.dashboardHeading)
            .toBeVisible();
    });

});