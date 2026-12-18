import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { PlantsSelectors } from '../selectors/plantsSelectors';

export class PlantsPage extends BasePage {

    readonly pageHeading: Locator;
    readonly filterForm: Locator;
    readonly searchInput: Locator;
    readonly statusDropdown: Locator;
    readonly regionDropdown: Locator;
    readonly filterButton: Locator;
    readonly resetButton: Locator;

    readonly plantCards: Locator;
    readonly plantNames: Locator;
    readonly plantLocations: Locator;
    readonly plantStatuses: Locator;
    readonly plantRegions: Locator;

    readonly metricBoxes: Locator;
    readonly activeAlerts: Locator;
    readonly viewDetailsLinks: Locator;

    readonly noPlantsFound: Locator;
    readonly noPlantsMessage: Locator;

    constructor(page: Page) {
        super(page);

        this.pageHeading = page.getByRole('heading', {
            name: PlantsSelectors.pageHeading
        });

        this.filterForm = page.locator(
            PlantsSelectors.filterForm
        ).filter({
            has: page.locator(PlantsSelectors.searchInput)
        });

        this.searchInput = this.filterForm.locator(
            PlantsSelectors.searchInput
        );

        this.statusDropdown = this.filterForm.locator(
            PlantsSelectors.statusDropdown
        );

        this.regionDropdown = this.filterForm.locator(
            PlantsSelectors.regionDropdown
        );

        this.filterButton = this.filterForm.locator(
            PlantsSelectors.filterButton
        );

        this.resetButton = this.filterForm.locator(
            PlantsSelectors.resetButton
        );

        this.plantCards = page.locator(
            PlantsSelectors.plantCards
        );

        this.plantNames = this.plantCards.locator(
            PlantsSelectors.plantName
        );

        this.plantLocations = this.plantCards.locator(
            PlantsSelectors.plantLocation
        );

        this.plantStatuses = this.plantCards.locator(
            PlantsSelectors.plantStatus
        );

        this.plantRegions = this.plantCards.locator(
            PlantsSelectors.plantRegion
        );

        this.metricBoxes = this.plantCards.locator(
            PlantsSelectors.metricBoxes
        );

        this.activeAlerts = this.plantCards.locator(
            PlantsSelectors.activeAlerts
        );

        this.viewDetailsLinks = this.plantCards.getByRole(
            'link', {
                name: PlantsSelectors.viewDetailsLink,
                exact: false
            }
        );

        this.noPlantsFound = page.getByRole('heading', {
            name: PlantsSelectors.noPlantsFound
        });

        this.noPlantsMessage = page.getByText(
            PlantsSelectors.noPlantsMessage,
            { exact: true }
        );
    }

    // Navigate to Plants page
    async open(): Promise<void> {
        await this.navigateTo('/Plants');
    }

    // Search by plant name or location
    async searchPlant(searchText: string): Promise<void> {
        await this.searchInput.fill(searchText);
        await this.filterButton.click();
    }

    // Filter by plant status
    async filterByStatus(status: string): Promise<void> {
        await this.statusDropdown.selectOption(status);
        await this.filterButton.click();
    }

    // Filter by region
    async filterByRegion(region: string): Promise<void> {
        await this.regionDropdown.selectOption(region);
        await this.filterButton.click();
    }

    // Reset all filters
    async resetFilters(): Promise<void> {
        await this.resetButton.click();
    }

    // Get total displayed plants
    async getPlantCount(): Promise<number> {
        return await this.plantCards.count();
    }

    // Get all displayed plant names
    async getPlantNames(): Promise<string[]> {
        return await this.plantNames.allTextContents();
    }

    // Get all displayed plant locations
    async getPlantLocations(): Promise<string[]> {
        return await this.plantLocations.allTextContents();
    }

    // Open first plant details
    async openFirstPlantDetails(): Promise<void> {
        await this.viewDetailsLinks.first().click();
    }
}