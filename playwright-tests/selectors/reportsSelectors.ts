export const ReportsSelectors = {

    // Page Heading
    pageHeading: 'Energy Reports',

    // Report Parameters
    parametersHeading: 'Report Parameters',
    filterForm: 'form[method="get"]',

    // Filter Controls
    plantDropdown: 'select[name="plantId"]',
    startDateInput: 'input[name="startDate"]',
    endDateInput: 'input[name="endDate"]',
    reportTypeDropdown: 'select[name="reportType"]',

    // Action Buttons
    generateReportButton: 'button[type="submit"]',
    resetButton: 'a.btn-outline-secondary',

    // Summary KPI Cards
    kpiCards: '.card.text-center',
    kpiValue: '.fs-4.fw-bold',
    kpiLabel: '.text-muted.small',

    totalGeneration: 'Total kWh',
    averagePerformanceRatio: 'Avg Performance Ratio',
    peakPower: 'Peak Power (kW)',
    co2Avoided: 'CO₂ Avoided (t)',

    // Energy Generation Chart
    chartHeading: 'Energy Generation Trend',
    reportChart: '#reportChart',

    // Detailed Data Section
    card: '.card',
    detailedDataHeading: 'Detailed Data',
    rowCountBadge: '.badge.bg-primary-subtle',

    // Report Table
    reportTable: '#reportTable',
    tableHeaders: 'thead th',
    tableRows: 'tbody tr',
    tableCells: 'td',

    // Table Columns
    periodColumn: 'td:nth-child(1)',
    energyColumn: 'td:nth-child(2)',
    peakPowerColumn: 'td:nth-child(3)',
    performanceRatioColumn: 'td:nth-child(4)',
    irradianceColumn: 'td:nth-child(5)',

    // Table Footer
    tableFooter: 'tfoot',
    footerRow: 'tfoot tr',
    footerCells: 'tfoot td',
    totalAverageLabel: 'Total / Average',

    // Empty State
    noDataHeading: 'No data for selected parameters',
    noDataMessage:
        'Adjust the date range or plant selection and generate the report.'

} as const;