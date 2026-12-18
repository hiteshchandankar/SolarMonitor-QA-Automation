import { test, expect } from '../base/baseTest';
import { Users } from '../../test-data/users';

test.describe('Login Functionality', () => {

    test.beforeEach(async ({ loginPage }) => {
        await loginPage.open();
    });

    test('TC_001 - Verify login page is displayed',
        async ({ loginPage }) => {

        await expect(loginPage.loginHeading).toBeVisible();
        await expect(loginPage.usernameInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.loginButton).toBeEnabled();
    });

    test('TC_002 - Verify login with valid Viewer credentials',
        async ({ loginPage, dashboardPage }) => {

        await loginPage.login(
            Users.viewer.username,
            Users.viewer.password
        );

        await expect(
            dashboardPage.dashboardHeading
        ).toBeVisible();
    });

    test('TC_003 - Verify login with valid Action Taker credentials',
        async ({ loginPage, dashboardPage }) => {

        await loginPage.login(
            Users.actionTaker.username,
            Users.actionTaker.password
        );

        await expect(
            dashboardPage.dashboardHeading
        ).toBeVisible();
    });

    test('TC_004 - Verify login with invalid credentials',
        async ({ loginPage }) => {

        await loginPage.login(
            Users.invalidUser.username,
            Users.invalidUser.password
        );

        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.loginHeading).toBeVisible();
    });

    test('TC_070 - Verify login with valid email',
        async ({ loginPage, dashboardPage }) => {

        await loginPage.login(
            Users.viewer.email,
            Users.viewer.password
        );

        await expect(
            dashboardPage.dashboardHeading
        ).toBeVisible();
    });

    test('TC_071 - Verify login with empty credentials',
        async ({ loginPage, page }) => {

        await loginPage.login(
            Users.emptyUser.username,
            Users.emptyUser.password
        );

        await expect(loginPage.loginHeading).toBeVisible();

        await expect(page).toHaveURL(
            /\/Account\/Login/i
        );

        await expect(
            loginPage.userMenuButton
        ).not.toBeVisible();
    });

});

test.describe('Authentication and Session Management', () => {

    test('TC_072 - Verify unauthenticated access to protected pages',
        async ({ page, loginPage }) => {

        const protectedRoutes = [
            '/',
            '/Plants',
            '/Plants/Detail/1',
            '/Alerts',
            '/Reports'
        ];

        for (const route of protectedRoutes) {

            await page.goto(route);

           await expect.soft(
            page,
            `Unauthenticated access to ${route}`
            ).toHaveURL(/\/Account\/Login/i);

            await expect.soft(
            loginPage.loginHeading,
            `Login page should be displayed for ${route}`
            ).toBeVisible();
        }
    });

    test('TC_073 - Verify session persistence after page reload',
        async ({ loginPage, dashboardPage, page }) => {

        await loginPage.open();

        await loginPage.login(
            Users.viewer.username,
            Users.viewer.password
        );

        await expect(
            dashboardPage.dashboardHeading
        ).toBeVisible();

        await page.reload();

        await expect(
            dashboardPage.dashboardHeading
        ).toBeVisible();

        await expect(
            loginPage.userMenuButton
        ).toContainText(Users.viewer.username);
    });

    test('TC_074 - Verify Remember Me creates persistent cookie',
        async ({ loginPage, dashboardPage, context }) => {

        await loginPage.open();

        const cookiesBeforeLogin = await context.cookies();

        await loginPage.selectRememberMe();

        await loginPage.login(
            Users.viewer.username,
            Users.viewer.password
        );

        await expect(
            dashboardPage.dashboardHeading
        ).toBeVisible();

        const cookiesAfterLogin = await context.cookies();

        const persistentCookies = cookiesAfterLogin.filter(
            cookie =>
                cookie.httpOnly &&
                cookie.expires > Date.now() / 1000 &&
                !cookiesBeforeLogin.some(
                    previous =>
                        previous.name === cookie.name &&
                        previous.value === cookie.value
                )
        );

        expect(persistentCookies.length).toBeGreaterThan(0);

        const sevenDaysInSeconds = 7 * 24 * 60 * 60;

        const matchingCookie = persistentCookies.find(
            cookie => Math.abs(
                cookie.expires -
                Date.now() / 1000 -
                sevenDaysInSeconds
            ) <= 120
        );

        expect(matchingCookie).toBeDefined();
    });

    test('TC_075 - Verify logout and protected page access after logout',
        async ({ loginPage, dashboardPage, page }) => {

        await loginPage.open();

        await loginPage.login(
            Users.viewer.username,
            Users.viewer.password
        );

        await expect(
            dashboardPage.dashboardHeading
        ).toBeVisible();

        await loginPage.logout();

        await expect(
            loginPage.loginHeading
        ).toBeVisible();

        await expect(page).toHaveURL(
            /\/Account\/Login/i
        );

        await expect(
            loginPage.userMenuButton
        ).not.toBeVisible();

        await page.goto('/Reports');

        await expect(page).toHaveURL(
            /\/Account\/Login/i
        );

        await expect(
            loginPage.loginHeading
        ).toBeVisible();
    });

});