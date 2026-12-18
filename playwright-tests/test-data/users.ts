export const Users = {

    viewer: {
        username: 'viewer',
        email: 'viewer@solarmonitor.io',
        password: 'Viewer@123'
    },

    actionTaker: {
        username: 'actiontaker',
        email: 'actiontaker@solarmonitor.io',
        password: 'Action@123'
    },

    invalidUser: {
        username: 'invaliduser',
        password: 'Invalid@123'
    },

    emptyUser: {
        username: '',
        password: ''
    }

} as const;