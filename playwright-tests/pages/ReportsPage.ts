import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { ReportsSelectors } from '../selectors/reportsSelectors';

export class ReportsPage extends BasePage {

    // Page Heading
    readonly pageHeading: Locator;

    // Report Parameters
    readonly parametersHeading: Locator;
    readonly filterForm: Locator;

    // Filter Controls
    readonly plantDropdown: Locator;
    readonly startDateInput: Locator;
    readonly endDateInput: Locator;
    readonly reportTypeDropdown: Locator;

    // Action Buttons
    readonly generateReportButton: Locator;
    readonly resetButton: Locator;

    // Summary KPI Cards
    readonly kpiCards: Locator;
    readonly kpiValues: Locator;
    readonly kpiLabels: Locator;

    // Chart
    readonly chartHeading: Locator;
    readonly reportChart: Locator;

    // Detailed Data
    readonly detailedDataHeading: Locator;
    readonly rowCountBadge: Locator;

    // Report Table
    readonly reportTable: Locator;
    readonly tableHeaders: Locator;
    readonly tableRows: Locator;

    // Table Columns
    readonly periodColumn: Locator;
    readonly energyColumn: Locator;
    readonly peakPowerColumn: Locator;
    readonly performanceRatioColumn: Locator;
    readonly irradianceColumn: Locator;

    // Table Footer
    readonly tableFooter: Locator;
    readonly footerRow: Locator;
    readonly footerCells: Locator;
    readonly totalAverageLabel: Locator;

    // Empty State
    readonly noDataHeading: Locator;
    readonly noDataMessage: Locator;

    constructor(page: Page) {
        super(page);

        // Page Heading
        this.pageHeading = page.getByRole('heading', {
            name: ReportsSelectors.pageHeading
        });

        // Report Parameters
        this.parametersHeading = page.getByRole('heading', {
            name: ReportsSelectors.parametersHeading
        });

        this.filterForm = page.locator(
            ReportsSelectors.filterForm
        ).filter({
            has: page.locator(
                ReportsSelectors.reportTypeDropdown
            )
        });

        // Filter Controls
        this.plantDropdown = this.filterForm.locator(
            ReportsSelectors.plantDropdown
        );

        this.startDateInput = this.filterForm.locator(
            ReportsSelectors.startDateInput
        );

        this.endDateInput = this.filterForm.locator(
            ReportsSelectors.endDateInput
        );

        this.reportTypeDropdown = this.filterForm.locator(
            ReportsSelectors.reportTypeDropdown
        );

        // Action Buttons
        this.generateReportButton = this.filterForm.locator(
            ReportsSelectors.generateReportButton
        );

        this.resetButton = this.filterForm.locator(
            ReportsSelectors.resetButton
        );

        // Summary KPI Cards
        this.kpiCards = page.locator(
            ReportsSelectors.kpiCards
        );

        this.kpiValues = this.kpiCards.locator(
            ReportsSelectors.kpiValue
        );

        this.kpiLabels = this.kpiCards.locator(
            ReportsSelectors.kpiLabel
        );

        // Chart
        this.chartHeading = page.getByRole('heading', {
            name: ReportsSelectors.chartHeading
        });

        this.reportChart = page.locator(
            ReportsSelectors.reportChart
        );

        // Detailed Data
        this.detailedDataHeading = page.getByRole('heading', {
            name: ReportsSelectors.detailedDataHeading
        });

        const detailedDataCard = page.locator(
            ReportsSelectors.card
        ).filter({
            has: this.detailedDataHeading
        });

        this.rowCountBadge = detailedDataCard.locator(
            ReportsSelectors.rowCountBadge
        );

        // Report Table
        this.reportTable = detailedDataCard.locator(
            ReportsSelectors.reportTable
        );

        this.tableHeaders = this.reportTable.locator(
            ReportsSelectors.tableHeaders
        );

        this.tableRows = this.reportTable.locator(
            ReportsSelectors.tableRows
        );

        // Table Columns
        this.periodColumn = this.tableRows.locator(
            ReportsSelectors.periodColumn
        );

        this.energyColumn = this.tableRows.locator(
            ReportsSelectors.energyColumn
        );

        this.peakPowerColumn = this.tableRows.locator(
            ReportsSelectors.peakPowerColumn
        );

        this.performanceRatioColumn = this.tableRows.locator(
            ReportsSelectors.performanceRatioColumn
        );

        this.irradianceColumn = this.tableRows.locator(
            ReportsSelectors.irradianceColumn
        );

        // Table Footer
        this.tableFooter = this.reportTable.locator(
            ReportsSelectors.tableFooter
        );

        this.footerRow = this.reportTable.locator(
            ReportsSelectors.footerRow
        );

        this.footerCells = this.reportTable.locator(
            ReportsSelectors.footerCells
        );

        this.totalAverageLabel = this.tableFooter.getByText(
            ReportsSelectors.totalAverageLabel,
            { exact: true }
        );

        // Empty State
        this.noDataHeading = page.getByRole('heading', {
            name: ReportsSelectors.noDataHeading
        });

        this.noDataMessage = page.getByText(
            ReportsSelectors.noDataMessage,
            { exact: true }
        );
    }

    // Navigate to Reports page
    async open(): Promise<void> {
        await this.navigateTo('/Reports');
    }

    // Select individual plant
    async selectPlant(plantName: string): Promise<void> {

        await this.plantDropdown.selectOption({
            label: plantName
        });
    }

    // Select All Plants
    async selectAllPlants(): Promise<void> {
        await this.plantDropdown.selectOption('');
    }

    // Set report date range
    async setDateRange(
        startDate: string,
        endDate: string
    ): Promise<void> {

        await this.startDateInput.fill(startDate);
        await this.endDateInput.fill(endDate);
    }

    // Select report type
    async selectReportType(
        reportType: string
    ): Promise<void> {

        await this.reportTypeDropdown.selectOption(
            reportType
        );
    }

    // Generate report
    async generateReport(): Promise<void> {
        await this.generateReportButton.click();
    }

    // Reset report parameters
    async resetReport(): Promise<void> {
        await this.resetButton.click();
    }

    // Get selected start date
    async getStartDate(): Promise<string> {
        return await this.startDateInput.inputValue();
    }

    // Get selected end date
    async getEndDate(): Promise<string> {
        return await this.endDateInput.inputValue();
    }

    // Get selected report type
    async getReportType(): Promise<string> {
        return await this.reportTypeDropdown.inputValue();
    }

    // Get report row count
    async getReportRowCount(): Promise<number> {
        return await this.tableRows.count();
    }

    // Get KPI labels
    async getKpiLabels(): Promise<string[]> {
        return await this.kpiLabels.allTextContents();
    }

    // Get KPI values
    async getKpiValues(): Promise<string[]> {
        return await this.kpiValues.allTextContents();
    }

    // Get table headers
    async getTableHeaders(): Promise<string[]> {
        return await this.tableHeaders.allTextContents();
    }

    // Get report periods
    async getPeriods(): Promise<string[]> {
        return await this.periodColumn.allTextContents();
    }

    // Get energy values
    async getEnergyValues(): Promise<string[]> {
        return await this.energyColumn.allTextContents();
    }

    // Get peak power values
    async getPeakPowerValues(): Promise<string[]> {
        return await this.peakPowerColumn.allTextContents();
    }

    // Get performance ratio values
    async getPerformanceRatioValues(): Promise<string[]> {
        return await this.performanceRatioColumn.allTextContents();
    }

    // Get irradiance values
    async getIrradianceValues(): Promise<string[]> {
        return await this.irradianceColumn.allTextContents();
    }

    // Get table footer values
    async getFooterValues(): Promise<string[]> {
        return await this.footerCells.allTextContents();
    }
}