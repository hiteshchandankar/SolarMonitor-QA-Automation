
# SolarMonitor IIoT Platform - QA Automation Assignment

## 1. Project Overview

SolarMonitor is a customer-facing industrial IoT (IIoT) solar energy monitoring application built using ASP.NET Core MVC and PostgreSQL.

The application provides solar plant monitoring, energy production metrics, alert management, historical energy reports, authentication, and role-based access control.

This repository contains the application source code, Docker setup, Playwright TypeScript end-to-end automation framework, defect evidence, and GitHub Actions CI workflow.

## 2. QA Automation Objectives

- Validate authentication and session management.
- Verify role-based access control for Viewer and Action Taker users.
- Validate application navigation and functional workflows.
- Verify search, filtering, charts, tables, and report calculations.
- Identify, reproduce, and document application defects.
- Execute automated tests through GitHub Actions.
- Publish HTML reports, screenshots, and traces.

## 3. Technology Stack

| Component | Technology |
|---|---|
| Backend | ASP.NET Core MVC (.NET 10) |
| ORM | Entity Framework Core |
| Database | PostgreSQL 16 |
| Frontend | Bootstrap, Chart.js |
| Automation Tool | Playwright |
| Programming Language | TypeScript |
| Design Pattern | Page Object Model (POM) |
| Test Runner | Playwright Test |
| Browser | Chromium |
| Containerization | Docker and Docker Compose |
| CI | GitHub Actions |
| Version Control | Git and GitHub |
| Reporting | Playwright HTML and JSON Reports |

## 4. Prerequisites

For Docker-based execution:

- Git
- Docker Desktop or Docker Engine with Docker Compose
- Node.js 22 LTS recommended
- npm
- Visual Studio Code (optional)

For execution without Docker:

- .NET 10 SDK
- PostgreSQL 14 or later
- Node.js and npm

## 5. Application Setup Using Docker (Recommended)

Clone this repository and open its root directory.

Start the application and database:

```bash
docker compose up -d --build
```

Check container status:

```bash
docker compose ps
```

The application is available at:

http://localhost:8080

Login page:

http://localhost:8080/Account/Login

On the first startup, the application applies database migrations and seeds demonstration data automatically.

Wait until the application is ready before executing automated tests.

Check application availability:

```bash
curl --fail http://localhost:8080/Account/Login
```

On Windows PowerShell, use curl.exe instead of curl if required.

View application logs:

```bash
docker compose logs app
```

View database logs:

```bash
docker compose logs db
```

Stop the application:

```bash
docker compose down
```

### Reset Demonstration Data

WARNING: The following commands permanently delete the existing Docker database volume and recreate the demonstration database. Use only in a disposable test environment.

```bash
docker compose down -v
docker compose up -d --build
```

A normal Docker restart preserves existing database records.

## 6. Application Setup Without Docker

Install the .NET 10 SDK and PostgreSQL.

Connect to PostgreSQL using an administrative account and create the demonstration database and user:

```sql
CREATE USER solaruser WITH PASSWORD 'solarpass';
CREATE DATABASE solarmonitor OWNER solaruser;
```

Configure the database connection string.

Windows PowerShell:

```powershell
$env:ConnectionStrings__DefaultConnection = "Host=localhost;Port=5432;Database=solarmonitor;Username=solaruser;Password=solarpass"
```

Linux/macOS:

```bash
export ConnectionStrings__DefaultConnection="Host=localhost;Port=5432;Database=solarmonitor;Username=solaruser;Password=solarpass"
```

From the repository root, restore dependencies and start the application:

```bash
dotnet restore
dotnet run --no-launch-profile --urls http://localhost:8080
```

Open:

http://localhost:8080/Account/Login

The application should apply migrations and seed demonstration data on its first startup.

Ensure PostgreSQL is running and the configured database user has the required permissions.

The Docker-based setup was used for local QA execution. The non-Docker setup has not been independently executed.

## 7. Test Accounts

The following credentials are pre-configured demonstration accounts supplied with the application.

| Role | Username | Email | Password |
|---|---|---|---|
| Viewer | viewer | viewer@solarmonitor.io | Viewer@123 |
| Action Taker | actiontaker | actiontaker@solarmonitor.io | Action@123 |

Both username-based and email-based authentication are supported.

These credentials are intended only for the demonstration environment.

## 8. Expected Role-Based Access Control

| Resource | Anonymous | Viewer | Action Taker |
|---|---|---|---|
| Login | Allowed | Allowed | Allowed |
| Logout | Denied | Allowed | Allowed |
| Dashboard | Denied | Allowed | Allowed |
| Solar Plants | Denied | Allowed | Allowed |
| Plant Details | Denied | Allowed | Allowed |
| Alerts | Denied | Read-only | Allowed |
| Acknowledge and Resolve Alerts | Denied | Denied | Allowed |
| Reports | Denied | Allowed | Allowed |

This matrix describes the expected behaviour, not the observed behaviour for every endpoint.

Known authorization deviations are documented in the defect reports below.

## 9. Application Modules

| Module | URL | Description |
|---|---|---|
| Login | /Account/Login | User authentication |
| Dashboard | / | Fleet KPIs, plant status, production charts and recent alerts |
| Solar Plants | /Plants | Plant listing, search and filters |
| Plant Details | /Plants/Detail/{id} | Plant metrics, information and panel inventory |
| Alerts | /Alerts | Active and resolved alerts |
| Reports | /Reports | Energy reports and calculations |
| Access Denied | /Account/AccessDenied | Unauthorized action handling |

## 10. Repository Structure

```text
Repository Root/
|-- .github/
|   `-- workflows/
|       `-- ci.yml
|-- Controllers/
|-- Data/
|-- Migrations/
|-- Models/
|-- Properties/
|-- Scripts/
|-- Services/
|-- Views/
|-- wwwroot/
|-- playwright-tests/
|-- appsettings.json
|-- appsettings.Development.json
|-- IoT_Test.csproj
|-- Dockerfile
|-- docker-compose.yml
|-- bug-001-viewer-resolve.png
|-- bug-001-automation-evidence.png
|-- bug-002-footer-overlap.png
|-- bug-003-unauthenticated-plant-details.png
|-- .gitignore
`-- README.md
```

## 11. Automation Framework Architecture

The automation framework follows the Page Object Model design pattern using TypeScript.

Application locators, reusable page actions, test data, fixtures, utilities, and test assertions are maintained separately.

```text
playwright-tests/
|-- pages/
|   |-- BasePage.ts
|   |-- LoginPage.ts
|   |-- DashboardPage.ts
|   |-- PlantsPage.ts
|   |-- PlantDetailsPage.ts
|   |-- AlertsPage.ts
|   `-- ReportsPage.ts
|-- selectors/
|   |-- loginSelectors.ts
|   |-- dashboardSelectors.ts
|   |-- plantsSelectors.ts
|   |-- plantDetailsSelectors.ts
|   |-- alertsSelectors.ts
|   `-- reportsSelectors.ts
|-- test-data/
|   |-- users.ts
|   |-- plants.ts
|   |-- plantDetails.ts
|   |-- alerts.ts
|   `-- reports.ts
|-- utils/
|   |-- numberUtils.ts
|   `-- dateUtils.ts
|-- tests/
|   |-- base/
|   |   `-- baseTest.ts
|   |-- fixtures/
|   |   `-- testFixtures.ts
|   `-- specs/
|       |-- login.spec.ts
|       |-- dashboard.spec.ts
|       |-- plants.spec.ts
|       |-- plantDetails.spec.ts
|       |-- alerts.spec.ts
|       `-- reports.spec.ts
|-- playwright.config.ts
|-- tsconfig.json
|-- package.json
`-- package-lock.json
```

### Framework Components

| Component | Responsibility |
|---|---|
| BasePage | Common navigation and page-level operations |
| Page Classes | Module-specific locators and reusable UI actions |
| Selectors | Centralized locator definitions |
| Test Data | Reusable credentials, inputs and expected values |
| BaseTest | Common entry point for extended test and assertions |
| Fixtures | Page object initialization and dependency injection |
| Specs | Test scenarios and assertions |
| Utilities | Date handling and numeric calculations |
| Playwright Configuration | Browser, Base URL, execution and reporting settings |

### Test Execution Flow

```text
Test Specification
        |
        v
     BaseTest
        |
        v
   Test Fixtures
        |
        v
    Page Objects ----> Selectors
        |
        v
     BasePage
        |
        v
   Playwright Browser
        |
        v
  SolarMonitor Application
```

Test specifications also consume reusable test data and utilities.

### Maintainability and Reliability

- Centralized selectors reduce locator duplication.
- Page objects separate UI interactions from test assertions.
- Fixtures initialize reusable page objects for each test.
- Playwright browser contexts provide test-level session isolation.
- Playwright auto-waiting and web-first assertions are used.
- TypeScript provides static type checking.
- Sequential execution reduces shared application data conflicts.
- Retries are disabled to keep failures visible.
- Screenshots and traces are retained for failed tests.
- Generated reports and dependencies are excluded from Git.

## 12. Install Playwright Dependencies

Ensure the application is running.

From the repository root:

```bash
cd playwright-tests
npm ci
npx playwright install chromium
```

For Linux environments requiring browser system dependencies:

```bash
npx playwright install --with-deps chromium
```

Validate TypeScript:

```bash
npx tsc --noEmit
```

## 13. Execute Automated Tests

Run the following commands from the playwright-tests directory.

### Run All Tests - Headless Mode

```bash
npx playwright test
```

Headless execution is the default configuration.

### Run All Tests - Headed Mode

```bash
npx playwright test --headed
```

### Run a Specific Test File

```bash
npx playwright test tests/specs/login.spec.ts
```

```bash
npx playwright test tests/specs/alerts.spec.ts
```

### Run a Specific Test Case

```bash
npx playwright test --grep "TC_046"
```

### Run in Playwright UI Mode

```bash
npx playwright test --ui
```

### Run in Debug Mode

```bash
npx playwright test --debug
```

### List All Available Tests

```bash
npx playwright test --list
```

### Run Regression Tests

```bash
npx playwright test --workers=1 --grep-invert "TC_012|TC_046|TC_072"
```

### Run Known Defect Tests

```bash
npx playwright test --workers=1 --grep "TC_012|TC_046|TC_072"
```

The full suite and known defect suite are expected to report failures while the documented application defects remain unresolved.

These failures are intentionally retained as assertions of the expected application behaviour.

## 14. Environment Configuration

The default application Base URL is:

http://localhost:8080

To execute against another test environment, configure BASE_URL.

Windows PowerShell:

```powershell
$env:BASE_URL = "http://localhost:8080"
npx playwright test
```

Linux/macOS:

```bash
BASE_URL=http://localhost:8080 npx playwright test
```

| Variable | Purpose |
|---|---|
| BASE_URL | Target application URL for Playwright |
| ConnectionStrings__DefaultConnection | PostgreSQL connection string |
| ASPNETCORE_ENVIRONMENT | ASP.NET application environment |
| ASPNETCORE_URLS | Application listening URL |
| CI | Continuous integration execution indicator |
| PLAYWRIGHT_HTML_OPEN | HTML report auto-open behaviour |

## 15. Automated Test Coverage

| Module | Test Cases | Passed | Known Failures |
|---|---:|---:|---:|
| Login and Session Management | 10 | 9 | 1 |
| Dashboard | 8 | 7 | 1 |
| Solar Plants | 9 | 9 | 0 |
| Plant Details | 11 | 11 | 0 |
| Alerts and Role-Based Access | 17 | 16 | 1 |
| Reports | 20 | 20 | 0 |
| Total | 75 | 72 | 3 |

### Login and Session Management

- Login page validation
- Valid Viewer and Action Taker authentication
- Email-based authentication
- Invalid and empty credentials
- Unauthenticated access to protected routes
- Session persistence
- Remember Me cookie persistence
- Logout and protected page access after logout

### Dashboard

- Dashboard heading and last updated information
- Fleet KPI cards
- Plant status section
- Fleet production chart
- Plants overview table
- Recent alerts
- Navigation to Plants and Alerts

### Solar Plants

- Plant listing and metric validation
- Search by plant name and location
- Status and region filters
- Invalid search results
- Reset filters
- Plant Details navigation

### Plant Details

- Plant information and metadata
- Six KPI cards
- Hourly and daily production charts
- Plant information section
- Panel inventory headers and records
- Active alerts banner
- Breadcrumb navigation

### Alerts and Role-Based Access

- Alerts page and summary cards
- Alert count consistency
- Active and resolved alert records
- Severity and plant filters
- Clear filters
- Viewer acknowledge button restrictions
- Action Taker acknowledge button availability
- Acknowledge modal validation
- Cancel acknowledgement and state preservation

### Reports

- Report controls and default parameters
- Individual plant report generation
- Hourly, daily and monthly reports
- Date range filtering
- Sorted and unique report periods
- Empty reports for reversed and future date ranges
- Reset report parameters
- KPI cards and chart visibility
- Detailed report table
- Energy, peak power, performance ratio and CO2 calculations

## 16. Local Test Execution Results

Local execution environment:

- Windows
- Docker Compose
- Chromium
- Playwright Test
- TypeScript
- Headless mode
- One worker

| Metric | Result |
|---|---|
| Total Automated Tests | 75 |
| Passed | 72 |
| Known Application Failures | 3 |
| Unexpected Additional Failures | 0 |
| Overall Pass Rate | 96% |
| Regression Suite Pass Rate | 100% |
| Regression Execution Duration | Approximately 1.5 minutes |
| Known Defect Execution Duration | Approximately 57 seconds |

The regression suite and known defect suite were also executed separately.

All three documented defects reproduced during local execution.

## 17. Defect Reports

### BUG-001: Viewer Can Acknowledge and Resolve Info Alerts

| Field | Details |
|---|---|
| Severity | High |
| Module | Alerts / Authorization |
| Status | Open |
| Test Case | TC_046 |
| Test File | playwright-tests/tests/specs/alerts.spec.ts |
| Defect Type | Broken Role-Based Access Control |

**Precondition:**

At least one active Info severity alert exists.

**Steps to Reproduce:**

1. Log in using Viewer credentials.
2. Navigate to the Alerts page.
3. Filter active alerts by Info severity.
4. Observe the Acknowledge button.
5. Click Acknowledge.
6. Complete the acknowledgement confirmation.

**Expected Result:**

Viewer users should have read-only access. They must not be able to acknowledge or resolve alerts.

The Acknowledge button should be disabled, and the server should reject unauthorized state-changing requests.

**Actual Result:**

The Acknowledge button is enabled for Info alerts when logged in as a Viewer.

Manual testing confirmed that a Viewer could acknowledge an alert and change its status to Resolved.

**Automation Result:**

TC_046 fails because the expected disabled button is enabled.

**Source Code Findings:**

Views/Alerts/Index.cshtml permits acknowledgement when the user is an Action Taker OR the alert severity is Info.

Controllers/AlertsController.cs uses authentication on the Acknowledge action but does not enforce the Action Taker role.

The missing server-side role restriction is an additional authorization concern identified through source inspection.

**Impact:**

Unauthorized users can modify operational alert state, compromising alert integrity and role-based access restrictions.

**Recommended Fix:**

- Restrict acknowledgement controls to Action Taker users.
- Enforce Action Taker authorization on the server-side Acknowledge action.
- Verify unauthorized requests cannot modify alert state.

**Evidence:**

[Manual defect screenshot](bug-001-viewer-resolve.png)

[Automation failure screenshot](bug-001-automation-evidence.png)

---

### BUG-002: Dashboard Footer Blocks Recent Alerts Navigation

| Field | Details |
|---|---|
| Severity | Medium |
| Module | Dashboard / Navigation |
| Status | Open |
| Test Case | TC_012 |
| Test File | playwright-tests/tests/specs/dashboard.spec.ts |
| Defect Type | UI Layout and Navigation |

**Precondition:**

Log in as a Viewer and use the default Playwright Chromium viewport of 1280 x 720.

**Steps to Reproduce:**

1. Log in using Viewer credentials.
2. Open the Fleet Dashboard.
3. Locate the Recent Alerts section.
4. Attempt to click the View all link.

**Expected Result:**

The View all link should be clickable and navigate to the Alerts page.

**Actual Result:**

The footer overlaps the target link and intercepts pointer events.

Playwright repeatedly attempts the click until the test times out.

The issue was reproduced at the default automation viewport. Navigation worked during manual testing at a larger viewport.

**Automation Result:**

TC_012 fails with a click timeout.

The Playwright call log identifies the footer as the element intercepting pointer events.

**Impact:**

Users may be unable to access Alerts through the Dashboard at affected viewport sizes.

**Recommended Fix:**

Review the footer positioning, page layout, and responsive styling to prevent overlapping interactive content.

The exact CSS root cause has not been independently confirmed.

**Evidence:**

[Footer overlap screenshot](bug-002-footer-overlap.png)

---

### BUG-003: Plant Details Accessible Without Authentication

| Field | Details |
|---|---|
| Severity | High |
| Module | Authentication / Plant Details |
| Status | Open |
| Test Case | TC_072 |
| Test File | playwright-tests/tests/specs/login.spec.ts |
| Defect Type | Broken Access Control |

**Precondition:**

Use a new browser context without an authenticated session.

**Steps to Reproduce:**

1. Open a browser without logging in.
2. Navigate directly to http://localhost:8080/Plants/Detail/1.
3. Observe the displayed page.

**Expected Result:**

The application should redirect the unauthenticated user to the Login page.

Plant information should not be accessible without authentication.

**Actual Result:**

The Plant Details page is displayed without authentication.

The user can view plant information without signing in.

**Automation Result:**

TC_072 fails because:

- The URL does not redirect to the Login page.
- The Login page heading is not displayed.

Other protected routes checked in the same test redirected correctly during local execution.

**Source Code Findings:**

Controllers/PlantsController.cs applies authorization at controller level.

However, the Detail action contains the AllowAnonymous attribute, which bypasses the controller-level authentication requirement.

**Impact:**

Unauthenticated users can access plant information that should be restricted to authenticated users.

**Recommended Fix:**

Remove the unintended AllowAnonymous attribute from the Plant Details action and verify authentication enforcement.

**Evidence:**

[Unauthenticated Plant Details screenshot](bug-003-unauthenticated-plant-details.png)

## 18. Playwright Reports and Failure Evidence

Open the latest HTML report:

```bash
npx playwright show-report
```

Default generated directories:

```text
playwright-tests/playwright-report/
playwright-tests/test-results/
```

Failed tests retain:

- Screenshots
- Playwright traces
- Error context
- Assertion failure messages

To inspect a trace:

```bash
npx playwright show-trace path/to/trace.zip
```

Generated reports are excluded from Git.

Representative defect screenshots are committed to the repository.

## 19. GitHub Actions CI

Workflow location:

.github/workflows/ci.yml

The workflow is configured to execute on:

- Push to the main branch
- Pull requests targeting the main branch
- Manual workflow dispatch

### CI Execution Steps

1. Checkout the repository.
2. Configure Node.js 22.
3. Build and start the application using Docker Compose.
4. Wait for the application health check.
5. Install npm dependencies.
6. Install Chromium and required Linux dependencies.
7. Validate TypeScript.
8. Execute the 72 regression tests in headless mode.
9. Upload regression reports and available failure evidence.
10. Execute the three known defect tests.
11. Validate their documented failure signatures using the JSON report.
12. Upload known defect reports, screenshots and traces.
13. Display Docker logs when the workflow fails.
14. Stop Docker containers and remove the temporary CI database volume.

### Known Defect Handling

Known application defects are not removed from the test suite.

The CI workflow separates the regression suite from the known defect suite.

The regression suite must pass.

The known defect suite must reproduce the documented failure signatures for TC_012, TC_046 and TC_072.

The validation checks test IDs, statuses, error messages and report statistics.

If a known defect is fixed, fails for a different reason, or produces unexpected results, the workflow requires review.

This approach preserves defect visibility while allowing a successful CI run when all regression tests pass and the documented defects reproduce as expected.

A successful workflow does not mean that all 75 application tests passed.

### CI Artifacts

| Artifact | Content |
|---|---|
| regression-html-report | Regression HTML report |
| regression-test-results | Available regression failure evidence |
| known-defects-html-report | Known defect HTML and JSON reports |
| known-defects-test-results | Known defect screenshots and traces |

Artifacts are configured with a retention period of 14 days.

To access artifacts, open the GitHub repository, select Actions, open the relevant workflow run and download the available artifacts.

### CI Verification Status

The regression command, known defect execution and JSON validation logic have been verified locally.

GitHub-hosted Linux execution was successful. All 72 regression tests passed, all three known defects reproduced as expected, and three report artifacts were published.

## 20. Troubleshooting

### Application Is Not Accessible

Check Docker status:

```bash
docker compose ps
docker compose logs app
docker compose logs db
```

Verify that the application is listening on port 8080.

The CI workflow performs a bounded health check and fails with Docker logs if the application does not become available.

### Playwright Browser Is Missing

```bash
npx playwright install chromium
```

### Node Dependencies Are Missing

```bash
npm ci
```

### Incorrect Target URL

Verify the BASE_URL environment variable.

If BASE_URL is not configured, the default is http://localhost:8080.

### Test Data Is Missing or Modified

Some tests rely on the application's demonstration seed data.

Manual acknowledgement of alerts changes the persistent database state.

Use a fresh disposable test database when necessary. Do not reset a database containing important records.

### Unexpected Test Failures

Review the HTML report, screenshots, traces, application logs and assertion messages.

Do not classify unrelated failures as known application defects.

## 21. Test Scope and Limitations

- Automated browser coverage is limited to Chromium.
- Local execution was performed using Docker on Windows.
- Non-Docker setup instructions have not been independently executed.
- Tests depend on the application's demonstration seed data.
- Successful alert resolution by an Action Taker was verified manually.
- Unauthorized Viewer alert resolution was reproduced manually.
- Automated alert tests validate role-based UI restrictions, modal behaviour and cancellation without permanently modifying alert records.
- Direct unauthorized POST request coverage is not included in the automated suite.
- Chart tests validate visibility rather than pixel-level accuracy.
- Performance, load testing and comprehensive security testing are outside the current scope.
- The three documented application defects remain unresolved.
- GitHub-hosted CI execution has been successfully verified.

## 22. Conclusion

The QA automation framework contains 75 automated end-to-end test cases covering authentication, navigation, solar plant monitoring, alerts and energy reporting.

Local execution resulted in 72 passing tests and three reproducible application defects.

The framework uses TypeScript, Page Object Model, reusable fixtures, centralized selectors, separate test data and Playwright reporting.

The GitHub Actions workflow provides automated application startup, health checking, regression execution, known defect validation and failure evidence collection.

The application defects have been documented rather than modified, preserving the original application behaviour for QA evaluation.
