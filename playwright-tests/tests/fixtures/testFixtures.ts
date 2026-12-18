import { test as base } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { PlantsPage } from '../../pages/PlantsPage';
import { PlantDetailsPage } from '../../pages/PlantDetailsPage';
import { AlertsPage } from '../../pages/AlertsPage';
import { ReportsPage } from '../../pages/ReportsPage';

type TestFixtures = {

    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    plantsPage: PlantsPage;
    plantDetailsPage: PlantDetailsPage;
    alertsPage: AlertsPage;
    reportsPage: ReportsPage;

};

export const test = base.extend<TestFixtures>({

    loginPage: async ({ page }, use) => {

        const loginPage = new LoginPage(page);
        await use(loginPage);

    },

    dashboardPage: async ({ page }, use) => {

        const dashboardPage = new DashboardPage(page);
        await use(dashboardPage);

    },

    plantsPage: async ({ page }, use) => {

        const plantsPage = new PlantsPage(page);
        await use(plantsPage);

    },

    plantDetailsPage: async ({ page }, use) => {

        const plantDetailsPage = new PlantDetailsPage(page);
        await use(plantDetailsPage);

    },

    alertsPage: async ({ page }, use) => {

        const alertsPage = new AlertsPage(page);
        await use(alertsPage);

    },

    reportsPage: async ({ page }, use) => {

        const reportsPage = new ReportsPage(page);
        await use(reportsPage);

    }

});