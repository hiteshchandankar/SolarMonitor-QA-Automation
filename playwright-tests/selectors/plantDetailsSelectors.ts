export const PlantDetailsSelectors = {

    // Breadcrumb Navigation
    breadcrumb: 'nav[aria-label="breadcrumb"]',
    dashboardLink: 'Dashboard',
    solarPlantsLink: 'Solar Plants',
    activeBreadcrumb: '.breadcrumb-item.active',

    // Plant Header
    plantHeading: 'h1.h3',
    plantHeader: '.d-flex.justify-content-between.align-items-start.mb-4',
    plantMetadata: 'p.text-muted',
    plantStatus: '.badge.fs-6',

    // Active Alerts
    activeAlertsBanner: '.alert.alert-danger',
    activeAlertsCount: 'strong',
    activeAlertTitles: '.badge.bg-danger',
    viewAlertsLink: 'View Alerts',

    // KPI Cards
    kpiCards: '.card.text-center',
    kpiValue: '.fs-4.fw-bold',
    kpiLabel: '.text-muted.small',

    todayGeneration: 'kWh Today',
    monthGeneration: 'kWh This Month',
    currentPower: 'kW Current',
    performanceRatio: 'Performance Ratio',
    activePanels: 'Panels Active',
    faultyPanels: 'Panels Faulty',

    // Production Charts
    hourlyProductionHeading: 'Hourly Production — Today',
    dailyProductionHeading: 'Daily Production — This Month',
    hourlyChart: '#hourlyChart',
    dailyChart: '#dailyChart',

    // Common Card
    card: '.card',

    // Plant Information
    plantInformationHeading: 'Plant Information',
    informationList: 'dl',
    informationLabels: 'dt',
    informationValues: 'dd',

    // Panel Inventory
    panelInventoryHeading: 'Panel Inventory (sample)',
    panelCountBadge: '.badge.bg-primary-subtle',
    panelsTable: 'table',
    tableHeaders: 'thead th',
    panelRows: 'tbody tr',
    panelCells: 'td',
    panelStatus: '.badge'

} as const;