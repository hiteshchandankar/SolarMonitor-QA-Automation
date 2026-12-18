export const PlantsData = {

    totalPlants: 5,

    // Search by plant name
    searchByName: {
        searchText: 'Gujarat Sun Park',
        expectedName: 'Gujarat Sun Park',
        expectedCount: 1
    },

    // Search by location
    searchByLocation: {
        searchText: 'Pune',
        expectedName: 'Maharashtra Sunrise Station',
        expectedLocation: 'Pune, Maharashtra',
        expectedCount: 1
    },

    // Status filter
    statusFilter: {
        status: 'Online',
        expectedCount: 3,
        expectedPlants: [
            'Gujarat Sun Park',
            'Rajasthan Solar Farm Alpha',
            'Tamil Nadu Coastal Array'
        ]
    },

    // Region filter
    regionFilter: {
        region: 'West India',
        expectedCount: 2,
        expectedPlants: [
            'Gujarat Sun Park',
            'Maharashtra Sunrise Station'
        ]
    },

    // Invalid search
    invalidSearch: {
        searchText: 'XYZ_Invalid_Plant_999',
        expectedCount: 0
    },

    // Expected metric labels
    metricLabels: [
        'Capacity',
        'Today',
        'Panels',
        'Commissioned'
    ]

} as const;