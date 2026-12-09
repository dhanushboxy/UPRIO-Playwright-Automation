
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type MyFixtures = {
    loginPage: LoginPage;
};

export const test = base.extend<MyFixtures>({

    loginPage: async ({ page }, use) => {

        // Create LoginPage object
        const loginPage = new LoginPage(page);

        // Provide LoginPage to the test
        await use(loginPage);

    }

});

export { expect } from '@playwright/test';
