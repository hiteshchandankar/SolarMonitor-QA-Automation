import { test, expect } from '../base/baseTest';
import { Users } from '../../test-data/users';
import { ReportsData } from '../../test-data/reports';
import { NumberUtils } from '../../utils/numberUtils';
import { DateUtils } from '../../utils/dateUtils';

test.describe('Reports Functionality - Viewer Role', () => {

    test.beforeEach(async ({
        loginPage,
        dashboardPage,
        reportsPage
    }) => {

        await loginPage.open();

        await loginPage.login(
            Users.viewer.username,
            Users.viewer.password
        );

        await expect(
            dashboardPage.dashboardHeading
        ).toBeVisible();

        await reportsPage.open();

        await expect(
            reportsPage.pageHeading
        ).toBeVisible();

    });

    // TC_050
    test('TC_050 - Verify Reports page and filter controls',
        async ({ reportsPage }) => {

        await expect(
            reportsPage.pageHeading
        ).toBeVisible();

        await expect(
            reportsPage.parametersHeading
        ).toBeVisible();

        await expect(
            reportsPage.plantDropdown
        ).toBeVisible();

        await expect(
            reportsPage.startDateInput
        ).toBeVisible();

        await expect(
            reportsPage.endDateInput
        ).toBeVisible();

        await expect(
            reportsPage.reportTypeDropdown
        ).toBeVisible();

        await expect(
            reportsPage.generateReportButton
        ).toBeEnabled();

        await expect(
            reportsPage.resetButton
        ).toBeVisible();

    });

    // TC_051
    test('TC_051 - Verify default report parameters',
        async ({ reportsPage }) => {

        const today = DateUtils.getToday();

        const expectedStartDate = DateUtils.addDays(
            today,
            -ReportsData.defaultParameters.dateRangeDays
        );

        await expect(
            reportsPage.plantDropdown
        ).toHaveValue(
            ReportsData.defaultParameters.plant
        );

        await expect(
            reportsPage.reportTypeDropdown
        ).toHaveValue(
            ReportsData.defaultParameters.reportType
        );

        await expect(
            reportsPage.startDateInput
        ).toHaveValue(expectedStartDate);

        await expect(
            reportsPage.endDateInput
        ).toHaveValue(today);

    });

    // TC_052
    test('TC_052 - Verify default report contains data',
        async ({ reportsPage }) => {

        await expect(
            reportsPage.reportTable
        ).toBeVisible();

        await expect(
            reportsPage.tableRows.first()
        ).toBeVisible();

        expect(
            await reportsPage.getReportRowCount()
        ).toBeGreaterThan(0);

        await expect(
            reportsPage.noDataHeading
        ).not.toBeVisible();

    });

    // TC_053
    test('TC_053 - Verify report generation for individual plant',
        async ({ reportsPage, page }) => {

        const allPlantEnergy = NumberUtils.parseNumber(
            (await reportsPage.getFooterValues())[1]
        );

        await reportsPage.selectPlant(
            ReportsData.plantFilter.plantName
        );

        const selectedPlantId =
            await reportsPage.plantDropdown.inputValue();

        expect(selectedPlantId).not.toBe('');

        await reportsPage.generateReport();

        await expect(
            reportsPage.tableRows.first()
        ).toBeVisible();

        await expect(
            reportsPage.plantDropdown
        ).toHaveValue(selectedPlantId);

        expect(
            new URL(page.url()).searchParams.get('plantId')
        ).toBe(selectedPlantId);

        const individualPlantEnergy =
            NumberUtils.parseNumber(
                (await reportsPage.getFooterValues())[1]
            );

        expect(individualPlantEnergy).toBeGreaterThan(0);

        expect(individualPlantEnergy).toBeLessThan(
            allPlantEnergy
        );

    });

    // TC_054
    test('TC_054 - Verify hourly report generation',
        async ({ reportsPage }) => {

        const endDate =
            await reportsPage.getEndDate();

        const startDate = DateUtils.addDays(
            endDate,
            -ReportsData.dateRange.hourlyRangeDays
        );

        await reportsPage.setDateRange(
            startDate,
            endDate
        );

        await reportsPage.selectReportType(
            ReportsData.reportTypes.hourly
        );

        await reportsPage.generateReport();

        await expect(
            reportsPage.reportTypeDropdown
        ).toHaveValue(
            ReportsData.reportTypes.hourly
        );

        await expect(
            reportsPage.tableRows.first()
        ).toBeVisible();

        const periods = await reportsPage.getPeriods();

        for (const period of periods) {

            expect(period.trim()).toMatch(
                ReportsData.periodFormats.hourly
            );

            expect(
                DateUtils.isDateWithinRange(
                    period.trim().slice(0, 10),
                    startDate,
                    endDate
                )
            ).toBeTruthy();

        }

    });

    // TC_055
    test('TC_055 - Verify daily report generation',
        async ({ reportsPage }) => {

        await reportsPage.selectReportType(
            ReportsData.reportTypes.daily
        );

        await reportsPage.generateReport();

        await expect(
            reportsPage.reportTypeDropdown
        ).toHaveValue(
            ReportsData.reportTypes.daily
        );

        await expect(
            reportsPage.tableRows.first()
        ).toBeVisible();

        const periods = await reportsPage.getPeriods();

        for (const period of periods) {

            expect(period.trim()).toMatch(
                ReportsData.periodFormats.daily
            );

        }

    });

    // TC_056
    test('TC_056 - Verify monthly report generation',
        async ({ reportsPage }) => {

        await reportsPage.selectReportType(
            ReportsData.reportTypes.monthly
        );

        await reportsPage.generateReport();

        await expect(
            reportsPage.reportTypeDropdown
        ).toHaveValue(
            ReportsData.reportTypes.monthly
        );

        await expect(
            reportsPage.tableRows.first()
        ).toBeVisible();

        const periods = await reportsPage.getPeriods();

        for (const period of periods) {

            expect(period.trim()).toMatch(
                ReportsData.periodFormats.monthly
            );

        }

    });

    // TC_057
    test('TC_057 - Verify report date range filtering',
        async ({ reportsPage }) => {

        const endDate =
            await reportsPage.getEndDate();

        const startDate = DateUtils.addDays(
            endDate,
            -ReportsData.dateRange.shortRangeDays
        );

        await reportsPage.setDateRange(
            startDate,
            endDate
        );

        await reportsPage.generateReport();

        await expect(
            reportsPage.startDateInput
        ).toHaveValue(startDate);

        await expect(
            reportsPage.endDateInput
        ).toHaveValue(endDate);

        await expect(
            reportsPage.tableRows.first()
        ).toBeVisible();

        const periods = await reportsPage.getPeriods();

        for (const period of periods) {

            expect(
                DateUtils.isDateWithinRange(
                    period.trim(),
                    startDate,
                    endDate
                )
            ).toBeTruthy();

        }

        const maximumRows =
            DateUtils.getDaysDifference(
                startDate,
                endDate
            ) + 1;

        expect(periods.length).toBeLessThanOrEqual(
            maximumRows
        );

    });

    // TC_058
    test('TC_058 - Verify report periods are sorted and unique',
        async ({ reportsPage }) => {

        await expect(
            reportsPage.tableRows.first()
        ).toBeVisible();

        const periods = (
            await reportsPage.getPeriods()
        ).map(period => period.trim());

        const sortedPeriods = [...periods].sort();

        expect(periods).toEqual(sortedPeriods);

        expect(
            new Set(periods).size
        ).toBe(periods.length);

    });

    // TC_059
    test('TC_059 - Verify empty report for reversed date range',
        async ({ reportsPage }) => {

        const startDate = DateUtils.getToday();

        const endDate = DateUtils.addDays(
            startDate,
            -7
        );

        await reportsPage.setDateRange(
            startDate,
            endDate
        );

        await reportsPage.generateReport();

        await expect(
            reportsPage.noDataHeading
        ).toBeVisible();

        await expect(
            reportsPage.noDataMessage
        ).toBeVisible();

        await expect(
            reportsPage.reportTable
        ).not.toBeVisible();

    });

    // TC_060
    test('TC_060 - Verify empty report for future date range',
        async ({ reportsPage }) => {

        const startDate = DateUtils.getFutureDate(
            ReportsData.dateRange.futureStartOffsetDays
        );

        const endDate = DateUtils.getFutureDate(
            ReportsData.dateRange.futureEndOffsetDays
        );

        await reportsPage.setDateRange(
            startDate,
            endDate
        );

        await reportsPage.generateReport();

        await expect(
            reportsPage.noDataHeading
        ).toBeVisible();

        await expect(
            reportsPage.noDataMessage
        ).toBeVisible();

        await expect(
            reportsPage.reportTable
        ).not.toBeVisible();

        await expect(
            reportsPage.reportChart
        ).not.toBeVisible();

        await expect(
            reportsPage.kpiCards
        ).toHaveCount(0);

    });

    // TC_061
    test('TC_061 - Verify reset report parameters',
        async ({ reportsPage }) => {

        const defaultStartDate =
            await reportsPage.getStartDate();

        const defaultEndDate =
            await reportsPage.getEndDate();

        await reportsPage.selectPlant(
            ReportsData.plantFilter.plantName
        );

        await reportsPage.selectReportType(
            ReportsData.reportTypes.monthly
        );

        await reportsPage.setDateRange(
            DateUtils.addDays(defaultEndDate, -7),
            defaultEndDate
        );

        await reportsPage.generateReport();

        await reportsPage.resetReport();

        await expect(
            reportsPage.plantDropdown
        ).toHaveValue(
            ReportsData.defaultParameters.plant
        );

        await expect(
            reportsPage.reportTypeDropdown
        ).toHaveValue(
            ReportsData.defaultParameters.reportType
        );

        await expect(
            reportsPage.startDateInput
        ).toHaveValue(defaultStartDate);

        await expect(
            reportsPage.endDateInput
        ).toHaveValue(defaultEndDate);

    });

    // TC_062
    test('TC_062 - Verify report summary KPI cards',
        async ({ reportsPage }) => {

        await expect(
            reportsPage.kpiCards
        ).toHaveCount(
            ReportsData.expectedKpiCount
        );

        const labels = (
            await reportsPage.getKpiLabels()
        ).map(label => label.trim());

        expect(labels).toEqual(
            ReportsData.kpiLabels
        );

        const values = NumberUtils.parseNumbers(
            await reportsPage.getKpiValues()
        );

        for (const value of values) {

            expect(value).toBeGreaterThanOrEqual(0);

        }

    });

    // TC_063
    test('TC_063 - Verify Energy Generation Trend chart',
        async ({ reportsPage }) => {

        await expect(
            reportsPage.chartHeading
        ).toBeVisible();

        await expect(
            reportsPage.reportChart
        ).toBeVisible();

        const chartSize =
            await reportsPage.reportChart.boundingBox();

        expect(chartSize).not.toBeNull();

        expect(
            chartSize!.width
        ).toBeGreaterThan(0);

        expect(
            chartSize!.height
        ).toBeGreaterThan(0);

    });

    // TC_064
    test('TC_064 - Verify detailed report table headers',
        async ({ reportsPage }) => {

        await expect(
            reportsPage.detailedDataHeading
        ).toBeVisible();

        await expect(
            reportsPage.reportTable
        ).toBeVisible();

        await expect(
            reportsPage.tableHeaders
        ).toHaveCount(
            ReportsData.expectedColumnCount
        );

        const headers = (
            await reportsPage.getTableHeaders()
        ).map(header => header.trim());

        expect(headers).toEqual(
            ReportsData.tableHeaders
        );

    });

    // TC_065
    test('TC_065 - Verify report records and row count consistency',
        async ({ reportsPage }) => {

        await expect(
            reportsPage.tableRows.first()
        ).toBeVisible();

        const rowCount =
            await reportsPage.getReportRowCount();

        expect(rowCount).toBeGreaterThan(0);

        await expect(
            reportsPage.rowCountBadge
        ).toHaveText(`${rowCount} rows`);

        const energyValues = NumberUtils.parseNumbers(
            await reportsPage.getEnergyValues()
        );

        const peakPowerValues = NumberUtils.parseNumbers(
            await reportsPage.getPeakPowerValues()
        );

        const prValues = NumberUtils.parseNumbers(
            await reportsPage.getPerformanceRatioValues()
        );

        const irradianceValues = NumberUtils.parseNumbers(
            await reportsPage.getIrradianceValues()
        );

        for (const values of [
            energyValues,
            peakPowerValues,
            prValues,
            irradianceValues
        ]) {

            expect(values.length).toBe(rowCount);

            for (const value of values) {

                expect(value).toBeGreaterThanOrEqual(0);

            }

        }

    });

    // TC_066
    test('TC_066 - Verify total energy calculation',
        async ({ reportsPage }) => {

        await expect(
            reportsPage.totalAverageLabel
        ).toBeVisible();

        const energyValues = NumberUtils.parseNumbers(
            await reportsPage.getEnergyValues()
        );

        expect(energyValues.length).toBeGreaterThan(0);

        const calculatedTotal = NumberUtils.sum(
            energyValues
        );

        const footerValues =
            await reportsPage.getFooterValues();

        const actualTotal = NumberUtils.parseNumber(
            footerValues[1]
        );

        const kpiValues = NumberUtils.parseNumbers(
            await reportsPage.getKpiValues()
        );

        expect(
            Math.abs(calculatedTotal - actualTotal)
        ).toBeLessThanOrEqual(
            ReportsData.calculations.energyTolerance
        );

        expect(
            Math.abs(kpiValues[0] - actualTotal)
        ).toBeLessThanOrEqual(
            ReportsData.calculations.kpiDisplayTolerance
        );

    });

    // TC_067
    test('TC_067 - Verify peak power calculation',
        async ({ reportsPage }) => {

        const peakPowerValues = NumberUtils.parseNumbers(
            await reportsPage.getPeakPowerValues()
        );

        const calculatedPeakPower =
            NumberUtils.max(peakPowerValues);

        const footerValues =
            await reportsPage.getFooterValues();

        const actualPeakPower = NumberUtils.parseNumber(
            footerValues[2]
        );

        const kpiValues = NumberUtils.parseNumbers(
            await reportsPage.getKpiValues()
        );

        expect(
            Math.abs(calculatedPeakPower - actualPeakPower)
        ).toBeLessThanOrEqual(
            ReportsData.calculations.peakPowerTolerance
        );

        expect(
            Math.abs(kpiValues[2] - actualPeakPower)
        ).toBeLessThanOrEqual(
            ReportsData.calculations.kpiDisplayTolerance
        );

    });

    // TC_068
    test('TC_068 - Verify average performance ratio calculation',
        async ({ reportsPage }) => {

        const prValues = NumberUtils.parseNumbers(
            await reportsPage.getPerformanceRatioValues()
        );

        const calculatedAverage =
            NumberUtils.average(prValues);

        const footerValues =
            await reportsPage.getFooterValues();

        const actualAverage = NumberUtils.parseNumber(
            footerValues[3]
        );

        const kpiValues = NumberUtils.parseNumbers(
            await reportsPage.getKpiValues()
        );

        expect(
            Math.abs(calculatedAverage - actualAverage)
        ).toBeLessThanOrEqual(
            ReportsData.calculations.performanceRatioTolerance
        );

        expect(kpiValues[1]).toBe(actualAverage);

    });

    // TC_069
    test('TC_069 - Verify CO2 avoided calculation',
        async ({ reportsPage }) => {

        const footerValues =
            await reportsPage.getFooterValues();

        const totalEnergy = NumberUtils.parseNumber(
            footerValues[1]
        );

        const expectedCO2 = NumberUtils.round(
            totalEnergy *
            ReportsData.calculations.co2ConversionFactor,
            2
        );

        const kpiValues = NumberUtils.parseNumbers(
            await reportsPage.getKpiValues()
        );

        const actualCO2 = kpiValues[3];

        expect(
            Math.abs(actualCO2 - expectedCO2)
        ).toBeLessThanOrEqual(
            ReportsData.calculations.co2Tolerance
        );

    });

});