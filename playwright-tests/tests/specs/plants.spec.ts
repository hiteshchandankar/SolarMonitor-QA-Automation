import { test, expect } from '../base/baseTest';
import { Users } from '../../test-data/users';
import { PlantsData } from '../../test-data/plants';

test.describe('Plants Functionality', () => {

    test.beforeEach(async ({ loginPage, plantsPage, dashboardPage }) => {

        await loginPage.open();

        await loginPage.login(
            Users.viewer.username,
            Users.viewer.password
        );

        await expect(dashboardPage.dashboardHeading).toBeVisible();

        await plantsPage.open();

        await expect(plantsPage.pageHeading).toBeVisible();
    });

    test('TC_013 - Verify Solar Plants page is displayed', async ({ plantsPage }) => {

        await expect(plantsPage.pageHeading).toBeVisible();
        await expect(plantsPage.searchInput).toBeVisible();
        await expect(plantsPage.statusDropdown).toBeVisible();
        await expect(plantsPage.regionDropdown).toBeVisible();
        await expect(plantsPage.filterButton).toBeEnabled();

        await expect(plantsPage.plantCards)
            .toHaveCount(PlantsData.totalPlants);
    });

    test('TC_014 - Verify plant cards and metrics', async ({ plantsPage }) => {

        await expect(plantsPage.plantCards)
            .toHaveCount(PlantsData.totalPlants);

        for (const card of await plantsPage.plantCards.all()) {

            for (const label of PlantsData.metricLabels) {

                await expect(
                    card.getByText(label, { exact: true })
                ).toBeVisible();
            }
        }

        await expect(plantsPage.metricBoxes)
            .toHaveCount(
                PlantsData.totalPlants * PlantsData.metricLabels.length
            );
    });

    test('TC_015 - Verify search by plant name', async ({ plantsPage }) => {

        const data = PlantsData.searchByName;

        await plantsPage.searchPlant(data.searchText);

        await expect(plantsPage.plantCards)
            .toHaveCount(data.expectedCount);

        await expect(plantsPage.plantNames.first())
            .toHaveText(data.expectedName);
    });

    test('TC_016 - Verify search by location', async ({ plantsPage }) => {

        const data = PlantsData.searchByLocation;

        await plantsPage.searchPlant(data.searchText);

        await expect(plantsPage.plantCards)
            .toHaveCount(data.expectedCount);

        await expect(plantsPage.plantNames.first())
            .toHaveText(data.expectedName);

        await expect(plantsPage.plantLocations.first())
            .toContainText(data.expectedLocation);
    });

    test('TC_017 - Verify filter by status', async ({ plantsPage }) => {

        const data = PlantsData.statusFilter;

        await plantsPage.filterByStatus(data.status);

        await expect(plantsPage.plantCards)
            .toHaveCount(data.expectedCount);

        await expect(plantsPage.statusDropdown)
            .toHaveValue(data.status);

        await expect(plantsPage.plantStatuses)
            .toHaveCount(data.expectedCount);

        for (const status of await plantsPage.plantStatuses.all()) {

            await expect(status).toContainText(data.status);
        }

        const actualNames = await plantsPage.getPlantNames();

        expect(actualNames.map(name => name.trim()).sort())
            .toEqual([...data.expectedPlants].sort());
    });

    test('TC_018 - Verify filter by region', async ({ plantsPage }) => {

        const data = PlantsData.regionFilter;

        await plantsPage.filterByRegion(data.region);

        await expect(plantsPage.plantCards)
            .toHaveCount(data.expectedCount);

        await expect(plantsPage.regionDropdown)
            .toHaveValue(data.region);

        await expect(plantsPage.plantRegions)
            .toHaveCount(data.expectedCount);

        for (const region of await plantsPage.plantRegions.all()) {

            await expect(region).toHaveText(data.region);
        }

        const actualNames = await plantsPage.getPlantNames();

        expect(actualNames.map(name => name.trim()).sort())
            .toEqual([...data.expectedPlants].sort());
    });

    test('TC_019 - Verify invalid search results', async ({ plantsPage }) => {

        const data = PlantsData.invalidSearch;

        await plantsPage.searchPlant(data.searchText);

        await expect(plantsPage.plantCards)
            .toHaveCount(data.expectedCount);

        await expect(plantsPage.noPlantsFound).toBeVisible();
        await expect(plantsPage.noPlantsMessage).toBeVisible();
    });

    test('TC_020 - Verify reset filters', async ({ plantsPage }) => {

        await plantsPage.searchPlant(
            PlantsData.searchByName.searchText
        );

        await expect(plantsPage.plantCards)
            .toHaveCount(PlantsData.searchByName.expectedCount);

        await plantsPage.resetFilters();

        await expect(plantsPage.searchInput).toHaveValue('');
        await expect(plantsPage.statusDropdown).toHaveValue('');
        await expect(plantsPage.regionDropdown).toHaveValue('');

        await expect(plantsPage.plantCards)
            .toHaveCount(PlantsData.totalPlants);
    });

    test('TC_021 - Verify View Details navigation', async ({ plantsPage, page }) => {

        await expect(plantsPage.viewDetailsLinks.first())
            .toBeVisible();

        await plantsPage.openFirstPlantDetails();

        await expect(page)
            .toHaveURL(/\/Plants\/Detail\/\d+\/?$/i);
    });

});