export const PlantsSelectors = {

    // Page Heading
    pageHeading: 'Solar Plants',

    // Filter Section
    filterForm: 'form[method="get"]',
    searchInput: 'input[name="search"]',
    statusDropdown: 'select[name="status"]',
    regionDropdown: 'select[name="region"]',
    filterButton: 'button[type="submit"]',
    resetButton: 'a.btn-outline-secondary',

    // Plant Cards
    plantCards: '.plant-card',
    plantName: 'h6.fw-bold',
    plantLocation: 'small.text-muted',
    plantStatus: '.badge:not(.bg-secondary-subtle)',
    plantRegion: '.badge.bg-secondary-subtle',

    // Plant Metrics
    metricBoxes: '.metric-box',
    capacity: 'Capacity',
    todayGeneration: 'Today',
    panels: 'Panels',
    commissioned: 'Commissioned',

    // Active Alerts
    activeAlerts: '.alert-danger',

    // Navigation
    viewDetailsLink: 'View Details',

    // Empty Search Results
    noPlantsFound: 'No plants found',
    noPlantsMessage: 'Try adjusting your filters.'

} as const;