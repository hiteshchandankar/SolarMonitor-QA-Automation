import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { AlertsSelectors } from '../selectors/alertsSelectors';

export class AlertsPage extends BasePage {

    // Page Heading
    readonly pageHeading: Locator;

    // Summary Cards
    readonly summaryCards: Locator;
    readonly summaryValues: Locator;
    readonly summaryLabels: Locator;

    // Filter Section
    readonly filterForm: Locator;
    readonly severityDropdown: Locator;
    readonly plantDropdown: Locator;
    readonly filterButton: Locator;
    readonly clearButton: Locator;

    // Alert Tabs
    readonly alertTabs: Locator;
    readonly activeTab: Locator;
    readonly resolvedTab: Locator;
    readonly selectedTab: Locator;
    readonly activeTabCount: Locator;
    readonly resolvedTabCount: Locator;

    // Active Alerts
    readonly activeAlertsList: Locator;
    readonly activeAlertRows: Locator;
    readonly alertTitles: Locator;
    readonly alertDescriptions: Locator;
    readonly alertMetadata: Locator;
    readonly alertSeverities: Locator;
    readonly acknowledgeButtons: Locator;

    // Resolved Alerts
    readonly resolvedAlertRows: Locator;
    readonly resolvedAlertTitles: Locator;
    readonly resolvedStatuses: Locator;

    // Empty States
    readonly noActiveAlerts: Locator;
    readonly noResolvedAlerts: Locator;
    readonly noActiveAlertsMessage: Locator;

    // Acknowledge Modal
    readonly acknowledgeModal: Locator;
    readonly modalHeading: Locator;
    readonly modalAlertId: Locator;
    readonly modalAlertTitle: Locator;
    readonly acknowledgedByInput: Locator;
    readonly confirmAcknowledgeButton: Locator;
    readonly cancelButton: Locator;
    readonly closeModalButton: Locator;

    constructor(page: Page) {
        super(page);

        // Page Heading
        this.pageHeading = page.getByRole('heading', {
            name: AlertsSelectors.pageHeading
        });

        // Summary Cards
        this.summaryCards = page.locator(
            AlertsSelectors.summaryCards
        );

        this.summaryValues = this.summaryCards.locator(
            AlertsSelectors.summaryValue
        );

        this.summaryLabels = this.summaryCards.locator(
            AlertsSelectors.summaryLabel
        );

        // Filter Section
        this.filterForm = page.locator(
            AlertsSelectors.filterForm
        ).filter({
            has: page.locator(AlertsSelectors.severityDropdown)
        });

        this.severityDropdown = this.filterForm.locator(
            AlertsSelectors.severityDropdown
        );

        this.plantDropdown = this.filterForm.locator(
            AlertsSelectors.plantDropdown
        );

        this.filterButton = this.filterForm.locator(
            AlertsSelectors.filterButton
        );

        this.clearButton = this.filterForm.locator(
            AlertsSelectors.clearButton
        );

        // Alert Tabs
        this.alertTabs = page.locator(
            AlertsSelectors.alertTabs
        );

        this.activeTab = this.alertTabs.locator(
            AlertsSelectors.activeTab
        );

        this.resolvedTab = this.alertTabs.locator(
            AlertsSelectors.resolvedTab
        );

        this.selectedTab = this.alertTabs.locator(
            AlertsSelectors.selectedTab
        );

        this.activeTabCount = this.activeTab.locator(
            AlertsSelectors.tabCount
        );

        this.resolvedTabCount = this.resolvedTab.locator(
            AlertsSelectors.tabCount
        );

        // Active Alerts
        this.activeAlertsList = page.locator(
            AlertsSelectors.activeAlertsList
        );

        this.activeAlertRows = this.activeAlertsList.locator(
            AlertsSelectors.activeAlertRows
        );

        this.alertTitles = this.activeAlertRows.locator(
            AlertsSelectors.alertTitle
        );

        this.alertDescriptions = this.activeAlertRows.locator(
            AlertsSelectors.alertDescription
        );

        this.alertMetadata = this.activeAlertRows.locator(
            AlertsSelectors.alertMetadata
        );

        this.alertSeverities = this.activeAlertRows.locator(
            AlertsSelectors.alertSeverity
        );

        this.acknowledgeButtons = this.activeAlertRows.getByRole(
            'button', {
                name: AlertsSelectors.acknowledgeButton,
                exact: false
            }
        );

        // Resolved Alerts
        this.resolvedAlertRows = page.locator(
            AlertsSelectors.resolvedAlertRows
        );

        this.resolvedAlertTitles = this.resolvedAlertRows.locator(
            AlertsSelectors.resolvedAlertTitle
        );

        this.resolvedStatuses = this.resolvedAlertRows.locator(
            AlertsSelectors.resolvedStatus
        );

        // Empty States
        this.noActiveAlerts = page.getByRole('heading', {
            name: AlertsSelectors.noActiveAlerts
        });

        this.noResolvedAlerts = page.getByRole('heading', {
            name: AlertsSelectors.noResolvedAlerts
        });

        this.noActiveAlertsMessage = page.getByText(
            AlertsSelectors.noActiveAlertsMessage,
            { exact: true }
        );

        // Acknowledge Modal
        this.acknowledgeModal = page.locator(
            AlertsSelectors.acknowledgeModal
        );

        this.modalHeading = this.acknowledgeModal.locator(
            AlertsSelectors.modalHeading
        );

        this.modalAlertId = this.acknowledgeModal.locator(
            AlertsSelectors.modalAlertId
        );

        this.modalAlertTitle = this.acknowledgeModal.locator(
            AlertsSelectors.modalAlertTitle
        );

        this.acknowledgedByInput = this.acknowledgeModal.locator(
            AlertsSelectors.acknowledgedByInput
        );

        this.confirmAcknowledgeButton =
            this.acknowledgeModal.locator(
                AlertsSelectors.confirmAcknowledgeButton
            );

        this.cancelButton = this.acknowledgeModal.getByRole(
            'button', {
                name: AlertsSelectors.cancelButton,
                exact: true
            }
        );

        this.closeModalButton = this.acknowledgeModal.locator(
            AlertsSelectors.closeModalButton
        );
    }

    // Navigate to Alerts page
    async open(): Promise<void> {
        await this.navigateTo('/Alerts');
    }

    // Filter alerts by severity
    async filterBySeverity(severity: string): Promise<void> {
        await this.severityDropdown.selectOption(severity);
        await this.filterButton.click();
    }

    // Filter alerts by plant name
    async filterByPlant(plantName: string): Promise<void> {
        await this.plantDropdown.selectOption({
            label: plantName
        });

        await this.filterButton.click();
    }

    // Clear all filters
    async clearFilters(): Promise<void> {
        await this.clearButton.click();
    }

    // Open Active Alerts tab
    async openActiveTab(): Promise<void> {
        await this.activeTab.click();
    }

    // Open Resolved Alerts tab
    async openResolvedTab(): Promise<void> {
        await this.resolvedTab.click();
    }

    // Get active alert count
    async getActiveAlertCount(): Promise<number> {
        return await this.activeAlertRows.count();
    }

    // Get resolved alert count
    async getResolvedAlertCount(): Promise<number> {
        return await this.resolvedAlertRows.count();
    }

    // Get active alert titles
    async getAlertTitles(): Promise<string[]> {
        return await this.alertTitles.allTextContents();
    }

    // Get active alert severities
    async getAlertSeverities(): Promise<string[]> {
        return await this.alertSeverities.allTextContents();
    }

    // Get alert ID
    async getAlertId(index: number): Promise<string | null> {
        return await this.activeAlertRows.nth(index)
            .getAttribute(AlertsSelectors.alertIdAttribute);
    }

    // Get alerts by severity
    getAlertsBySeverity(severity: string): Locator {

        return this.activeAlertRows.filter({
            has: this.page.locator(
                AlertsSelectors.alertSeverity
            ).filter({
                hasText: severity
            })
        });
    }

    // Open Acknowledge modal for a specific alert
    async openAcknowledgeModal(index: number): Promise<void> {

        await this.activeAlertRows.nth(index)
            .getByRole('button', {
                name: AlertsSelectors.acknowledgeButton,
                exact: false
            }).click();
    }

    // Enter acknowledgement name
    async enterAcknowledgedBy(name: string): Promise<void> {
        await this.acknowledgedByInput.fill(name);
    }

    // Confirm acknowledgement and resolution
    async confirmAcknowledgement(): Promise<void> {
        await this.confirmAcknowledgeButton.click();
    }

    // Cancel acknowledgement
    async cancelAcknowledgement(): Promise<void> {
        await this.cancelButton.click();
    }

    // Close modal
    async closeModal(): Promise<void> {
        await this.closeModalButton.click();
    }
}