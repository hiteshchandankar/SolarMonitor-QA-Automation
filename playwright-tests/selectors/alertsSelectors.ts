export const AlertsSelectors = {

    // Page Heading
    pageHeading: 'Alerts & Notifications',

    // Summary Cards
    summaryCards: '.card.text-center',
    summaryValue: '.fs-3.fw-bold',
    summaryLabel: '.text-muted.small',

    activeAlertsLabel: 'Active Alerts',
    criticalLabel: 'Critical',
    warningLabel: 'Warning',
    infoLabel: 'Info',

    // Filter Section
    filterForm: 'form[method="get"]',
    severityDropdown: 'select[name="severity"]',
    plantDropdown: 'select[name="plantId"]',
    filterButton: 'button[type="submit"]',
    clearButton: 'a.btn-outline-secondary',

    // Alert Tabs
    alertTabs: '#alertTabs',
    activeTab: 'a[href^="?tab=active"]',
    resolvedTab: 'a[href^="?tab=resolved"]',
    selectedTab: '.nav-link.active',
    tabCount: '.badge',

    // Active Alerts
    activeAlertsList: '#active-alerts-list',
    activeAlertRows: '.list-group-item[data-alert-id]',
    alertTitle: '.fw-bold',
    alertDescription: '.text-muted.small.mb-1',
    alertMetadata: '.d-flex.gap-3.small.text-muted',
    alertSeverity: '.badge',
    alertIdAttribute: 'data-alert-id',

    // Acknowledge Button
    acknowledgeButton: 'Acknowledge',

    // Resolved Alerts
    resolvedAlertRows: '.list-group-item.opacity-75',
    resolvedAlertTitle: '.text-decoration-line-through',
    resolvedStatus: '.badge.bg-secondary',

    // Empty States
    noActiveAlerts: 'No active alerts',
    noResolvedAlerts: 'No resolved alerts',
    noActiveAlertsMessage: 'All systems are operating normally.',

    // Acknowledge Modal
    acknowledgeModal: '#ackModal',
    modalHeading: '#ackModalLabel',
    modalAlertId: '#ackAlertId',
    modalAlertTitle: '#ackAlertTitle',
    acknowledgedByInput: 'input[name="acknowledgedBy"]',
    confirmAcknowledgeButton: 'button[type="submit"]',
    cancelButton: 'Cancel',
    closeModalButton: '.btn-close'

} as const;