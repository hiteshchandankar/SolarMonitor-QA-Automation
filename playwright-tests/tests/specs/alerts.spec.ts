import { test, expect } from '../base/baseTest';
import { Users } from '../../test-data/users';
import { AlertsData } from '../../test-data/alerts';

test.describe('Alerts Functionality - Viewer', () => {

    test.beforeEach(async ({
        loginPage,
        dashboardPage,
        alertsPage
    }) => {

        await loginPage.open();

        await loginPage.login(
            Users.viewer.username,
            Users.viewer.password
        );

        await expect(dashboardPage.dashboardHeading)
            .toBeVisible();

        await alertsPage.open();

        await expect(alertsPage.pageHeading)
            .toBeVisible();
    });

    test('TC_033 - Verify Alerts page is displayed', async ({
        alertsPage
    }) => {

        await expect(alertsPage.pageHeading).toBeVisible();
        await expect(alertsPage.filterForm).toBeVisible();
        await expect(alertsPage.severityDropdown).toBeVisible();
        await expect(alertsPage.plantDropdown).toBeVisible();
        await expect(alertsPage.filterButton).toBeEnabled();
        await expect(alertsPage.clearButton).toBeVisible();
        await expect(alertsPage.activeTab).toBeVisible();
        await expect(alertsPage.resolvedTab).toBeVisible();
    });

    test('TC_034 - Verify all four summary cards', async ({
        alertsPage
    }) => {

        await expect(alertsPage.summaryCards)
            .toHaveCount(AlertsData.expectedSummaryCount);

        await expect(alertsPage.summaryLabels)
            .toHaveText([...AlertsData.summaryLabels]);

        for (const value of await alertsPage.summaryValues.all()) {

            await expect(value).toBeVisible();
            await expect(value).toHaveText(/^\d+$/);
        }
    });

    test('TC_035 - Verify summary counts consistency', async ({
        alertsPage
    }) => {

        await expect(alertsPage.summaryValues)
            .toHaveCount(AlertsData.expectedSummaryCount);

        const values =
            await alertsPage.summaryValues.allTextContents();

        const counts = values.map(value => Number(value.trim()));

        const [active, critical, warning, info] = counts;

        expect(active).toBe(critical + warning + info);

        await expect(alertsPage.activeAlertRows)
            .toHaveCount(active);

        await expect(alertsPage.activeTabCount)
            .toHaveText(String(active));
    });

    test('TC_036 - Verify Active Alerts records', async ({
        alertsPage
    }) => {

        await expect(alertsPage.activeAlertRows.first())
            .toBeVisible();

        const count = await alertsPage.getActiveAlertCount();

        await expect(alertsPage.alertTitles).toHaveCount(count);
        await expect(alertsPage.alertDescriptions).toHaveCount(count);
        await expect(alertsPage.alertMetadata).toHaveCount(count);
        await expect(alertsPage.alertSeverities).toHaveCount(count);

        for (const title of await alertsPage.alertTitles.all()) {
            await expect(title).not.toHaveText(/^\s*$/);
        }

        for (const severity of await alertsPage.getAlertSeverities()) {
            expect(AlertsData.severities)
                .toContain(severity.trim());
        }
    });

    test('TC_037 - Verify Critical severity filter', async ({
        alertsPage
    }) => {

        const severity = AlertsData.severityFilter.critical;

        await alertsPage.filterBySeverity(severity);

        await expect(alertsPage.severityDropdown)
            .toHaveValue(severity);

        await expect(alertsPage.activeAlertRows.first())
            .toBeVisible();

        for (const badge of await alertsPage.alertSeverities.all()) {
            await expect(badge).toHaveText(severity);
        }
    });

    test('TC_038 - Verify Warning severity filter', async ({
        alertsPage
    }) => {

        const severity = AlertsData.severityFilter.warning;

        await alertsPage.filterBySeverity(severity);

        await expect(alertsPage.severityDropdown)
            .toHaveValue(severity);

        await expect(alertsPage.activeAlertRows.first())
            .toBeVisible();

        for (const badge of await alertsPage.alertSeverities.all()) {
            await expect(badge).toHaveText(severity);
        }
    });

    test('TC_039 - Verify Info severity filter', async ({
        alertsPage
    }) => {

        const severity = AlertsData.severityFilter.info;

        await alertsPage.filterBySeverity(severity);

        await expect(alertsPage.severityDropdown)
            .toHaveValue(severity);

        await expect(alertsPage.activeAlertRows.first())
            .toBeVisible();

        for (const badge of await alertsPage.alertSeverities.all()) {
            await expect(badge).toHaveText(severity);
        }
    });

    test('TC_040 - Verify Plant filter', async ({
        alertsPage
    }) => {

        const plantName = AlertsData.plantFilter.plantName;

        await alertsPage.filterByPlant(plantName);

        await expect(alertsPage.activeAlertRows.first())
            .toBeVisible();

        for (const metadata of await alertsPage.alertMetadata.all()) {
            await expect(metadata).toContainText(plantName);
        }
    });

    test('TC_041 - Verify Clear filters functionality', async ({
        alertsPage
    }) => {

        const initialCount =
            await alertsPage.getActiveAlertCount();

        await alertsPage.filterBySeverity(
            AlertsData.severityFilter.warning
        );

        await alertsPage.clearFilters();

        await expect(alertsPage.severityDropdown)
            .toHaveValue(AlertsData.defaultFilters.severity);

        await expect(alertsPage.plantDropdown)
            .toHaveValue(AlertsData.defaultFilters.plant);

        await expect(alertsPage.activeAlertRows)
            .toHaveCount(initialCount);
    });

    test('TC_042 - Verify Resolved Alerts tab', async ({
        alertsPage
    }) => {

        await alertsPage.openResolvedTab();

        await expect(alertsPage.selectedTab)
            .toContainText(AlertsData.tabs.resolved);

        const count = Number(
            await alertsPage.resolvedTabCount.innerText()
        );

        await expect(alertsPage.resolvedAlertRows)
            .toHaveCount(count);

        if (count > 0) {

            for (const status of await alertsPage.resolvedStatuses.all()) {
                await expect(status)
                    .toHaveText(AlertsData.resolvedStatus);
            }

        } else {

            await expect(alertsPage.noResolvedAlerts)
                .toBeVisible();
        }

        await expect(alertsPage.acknowledgeButtons)
            .toHaveCount(0);
    });

    test('TC_043 - Verify navigation back to Active Alerts', async ({
        alertsPage
    }) => {

        await alertsPage.openResolvedTab();
        await alertsPage.openActiveTab();

        await expect(alertsPage.selectedTab)
            .toContainText(AlertsData.tabs.active);

        await expect(
            alertsPage.activeAlertRows.first()
                .or(alertsPage.noActiveAlerts)
        ).toBeVisible();
    });

    test('TC_044 - Verify Viewer cannot acknowledge Critical alerts', async ({
        alertsPage
    }) => {

        await alertsPage.filterBySeverity(
            AlertsData.severityFilter.critical
        );

        await expect(alertsPage.acknowledgeButtons.first())
            .toBeVisible();

        for (const button of await alertsPage.acknowledgeButtons.all()) {
            await expect(button).toBeDisabled();
        }
    });

    test('TC_045 - Verify Viewer cannot acknowledge Warning alerts', async ({
        alertsPage
    }) => {

        await alertsPage.filterBySeverity(
            AlertsData.severityFilter.warning
        );

        await expect(alertsPage.acknowledgeButtons.first())
            .toBeVisible();

        for (const button of await alertsPage.acknowledgeButtons.all()) {
            await expect(button).toBeDisabled();
        }
    });

    test('TC_046 - BUG-001 - Verify Viewer cannot acknowledge Info alerts', async ({
        alertsPage
    }) => {

        await alertsPage.filterBySeverity(
            AlertsData.knownDefect.severity
        );

        await expect(alertsPage.acknowledgeButtons.first())
            .toBeVisible();

        for (const button of await alertsPage.acknowledgeButtons.all()) {

            await expect(
                button,
                'BUG-001: Viewer must not acknowledge Info alerts'
            ).toBeDisabled();
        }
    });

});


test.describe('Alerts Functionality - Action Taker', () => {

    test.beforeEach(async ({
        loginPage,
        dashboardPage,
        alertsPage
    }) => {

        await loginPage.open();

        await loginPage.login(
            Users.actionTaker.username,
            Users.actionTaker.password
        );

        await expect(dashboardPage.dashboardHeading)
            .toBeVisible();

        await alertsPage.open();

        await expect(alertsPage.pageHeading)
            .toBeVisible();
    });

    test('TC_047 - Verify Action Taker can acknowledge active alerts', async ({
        alertsPage
    }) => {

        await expect(alertsPage.acknowledgeButtons.first())
            .toBeVisible();

        const count = await alertsPage.getActiveAlertCount();

        await expect(alertsPage.acknowledgeButtons)
            .toHaveCount(count);

        for (const button of await alertsPage.acknowledgeButtons.all()) {
            await expect(button).toBeEnabled();
        }
    });

    test('TC_048 - Verify Acknowledge modal details', async ({
        alertsPage
    }) => {

        await expect(alertsPage.activeAlertRows.first())
            .toBeVisible();

        const alertTitle =
            await alertsPage.alertTitles.first().innerText();

        const alertId = await alertsPage.getAlertId(0);

        expect(alertId).toBeTruthy();

        await alertsPage.openAcknowledgeModal(0);

        await expect(alertsPage.acknowledgeModal)
            .toBeVisible();

        await expect(alertsPage.modalHeading)
            .toHaveText(AlertsData.acknowledgement.modalHeading);

        await expect(alertsPage.modalAlertTitle)
            .toHaveText(alertTitle);

        await expect(alertsPage.modalAlertId)
            .toHaveValue(alertId!);

        await expect(alertsPage.acknowledgedByInput)
            .toBeVisible();

        await expect(alertsPage.confirmAcknowledgeButton)
            .toBeEnabled();

        await alertsPage.cancelAcknowledgement();

        await expect(alertsPage.acknowledgeModal)
            .toBeHidden();
    });

    test('TC_049 - Verify Cancel acknowledgement preserves alert state', async ({
        alertsPage
    }) => {

        await expect(alertsPage.activeAlertRows.first())
            .toBeVisible();

        const initialCount =
            await alertsPage.getActiveAlertCount();

        const initialTitles =
            await alertsPage.getAlertTitles();

        await alertsPage.openAcknowledgeModal(0);

        await expect(alertsPage.acknowledgeModal)
            .toBeVisible();

        await alertsPage.enterAcknowledgedBy(
            AlertsData.acknowledgement.acknowledgedBy
        );

        await alertsPage.cancelAcknowledgement();

        await expect(alertsPage.acknowledgeModal)
            .toBeHidden();

        await alertsPage.open();

        await expect(alertsPage.activeAlertRows)
            .toHaveCount(initialCount);

        await expect(alertsPage.alertTitles)
            .toHaveText(initialTitles);
    });

});