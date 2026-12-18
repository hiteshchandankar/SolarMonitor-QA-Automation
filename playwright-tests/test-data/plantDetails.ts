export const PlantDetailsData = {

    // Plant Basic Information
    plant: {
        name: 'Andhra Pradesh Solar Hub',
        location: 'Kurnool, Andhra Pradesh',
        status: 'Degraded',
        region: 'South India',
        commissioned: 'January 2022',
        capacity: '7,500 kW',
        totalPanels: '18,750'
    },

    // KPI Cards
    expectedKpiCount: 6,

    kpiLabels: [
        'kWh Today',
        'kWh This Month',
        'kW Current',
        'Performance Ratio',
        'Panels Active',
        'Panels Faulty'
    ],

    // Plant Information Section
    informationLabels: [
        'Capacity',
        'Total Panels',
        'Peak Power',
        'Avg Irradiance',
        'Latitude',
        'Longitude',
        'Region'
    ],

    // Panel Inventory Table
    panelInventory: {
        expectedCount: 20,

        tableHeaders: [
            'Serial No.',
            'Model',
            'String',
            'Efficiency',
            'Status'
        ],

        validStatuses: [
            'Active',
            'Faulty',
            'Offline',
            'Underperforming'
        ]
    },

    // Active Alerts
    activeAlerts: {
        minimumCount: 1
    }

} as const;