export const ReportsData = {

    // Default Report Parameters
    defaultParameters: {
        plant: '',
        reportType: 'daily',
        dateRangeDays: 30
    },

    // Plant Filter Test Data
    plantFilter: {
        plantName: 'Andhra Pradesh Solar Hub'
    },

    // Report Types
    reportTypes: {
        hourly: 'hourly',
        daily: 'daily',
        monthly: 'monthly'
    },

    // Expected Report Period Formats
    periodFormats: {
        hourly: /^\d{4}-\d{2}-\d{2} \d{2}:00$/,
        daily: /^\d{4}-\d{2}-\d{2}$/,
        monthly: /^\d{4}-\d{2}$/
    },

    // Summary KPI Data
    expectedKpiCount: 4,

    kpiLabels: [
        'Total kWh',
        'Avg Performance Ratio',
        'Peak Power (kW)',
        'CO₂ Avoided (t)'
    ],

    // Report Table Data
    expectedColumnCount: 5,

    tableHeaders: [
        'Period',
        'Energy (kWh)',
        'Peak Power (kW)',
        'Avg PR',
        'Avg Irradiance (W/m²)'
    ],

    // Table Footer
    footerLabel: 'Total / Average',

    // Empty State
    emptyState: {
        heading: 'No data for selected parameters',
        message:
            'Adjust the date range or plant selection and generate the report.'
    },

    // Date Range Test Data
    dateRange: {
        shortRangeDays: 7,
        hourlyRangeDays: 1,
        futureStartOffsetDays: 30,
        futureEndOffsetDays: 40
    },

    // Numerical Validation
    calculations: {
        co2ConversionFactor: 0.000716,

        energyTolerance: 0.01,
        peakPowerTolerance: 0.01,
        performanceRatioTolerance: 0.051,
        co2Tolerance: 0.01,
        kpiDisplayTolerance: 0.051
    }

} as const;