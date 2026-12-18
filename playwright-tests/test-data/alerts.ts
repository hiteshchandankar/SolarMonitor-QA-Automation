export const AlertsData = {

    // Summary Cards
    expectedSummaryCount: 4,

    summaryLabels: [
        'Active Alerts',
        'Critical',
        'Warning',
        'Info'
    ],

    // Alert Severities
    severities: [
        'Critical',
        'Warning',
        'Info'
    ],

    // Severity Filter
    severityFilter: {
        critical: 'Critical',
        warning: 'Warning',
        info: 'Info'
    },

    // Plant Filter
    plantFilter: {
        plantName: 'Andhra Pradesh Solar Hub'
    },

    // Alert Tabs
    tabs: {
        active: 'Active',
        resolved: 'Resolved'
    },

    // Default Filter Values
    defaultFilters: {
        severity: '',
        plant: ''
    },

    // Resolved Alert
    resolvedStatus: 'Resolved',

    // Acknowledge Modal
    acknowledgement: {
        modalHeading: 'Acknowledge Alert',
        acknowledgedBy: 'QA Automation Engineer',
        confirmButton: 'Confirm Acknowledge'
    },

    // Role-Based Access Control
    permissions: {
        viewerCanAcknowledge: false,
        actionTakerCanAcknowledge: true
    },

    // Known Defect
    knownDefect: {
        bugId: 'BUG-001',
        severity: 'Info',
        alertTitle: 'Scheduled Maintenance Started',
        expectedButtonEnabled: false
    }

} as const;