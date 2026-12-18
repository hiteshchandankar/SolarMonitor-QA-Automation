
export const DashboardSelectors = {
  dashboardHeading: 'Fleet Dashboard',
  lastUpdated: '#lastUpdated',

  // KPI Cards
  kpiCards: '.kpi-card',
  totalCapacity: 'Total Capacity',
  todayGeneration: "Today's Generation",
  fleetPerformance: 'Fleet Performance',
  co2Avoided: 'CO₂ Avoided',

  // Plant Status
  plantStatusHeading: 'Plant Status',
  viewAllPlants: 'View All Plants',

  // Production Chart
  productionHeading: "Today's Fleet Production (kWh)",
  hourlyChart: '#hourlyChart',

  // Plants Overview
  plantsOverviewHeading: 'Plants Overview',
  plantsTable: 'table',
  plantRows: 'table tbody tr',

  // Recent Alerts
  recentAlertsHeading: 'Recent Alerts',
  recentAlertItems: '.list-group-item',
  noRecentAlerts: 'No recent alerts',

  // Navigation
  card: '.card',
  viewAllLink: 'View all'
} as const;
