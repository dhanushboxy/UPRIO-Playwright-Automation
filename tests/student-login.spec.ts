
import { test, expect } from '../fixtures/pageFixtures';

const loginTestData = [
    {
        scenario: 'Valid login',
        username: process.env.TEST_USERNAME!,
        password: process.env.TEST_PASSWORD!,
        expectedMessage: 'Logged In Successfully',
        shouldLogin: true
    },
    {
        scenario: 'Invalid password',
        username: 'student',
        password: 'WrongPassword123',
        expectedMessage: 'Your password is invalid!',
        shouldLogin: false
    },
    {
        scenario: 'Invalid username',
        username: 'wronguser',
        password: 'Password123',
        expectedMessage: 'Your username is invalid!',
        shouldLogin: false
    },
    {
        scenario: 'Invalid username and password',
        username: 'wronguser',
        password: 'WrongPassword123',
        expectedMessage: 'Your username is invalid!',
        shouldLogin: false
    }
];

for (const data of loginTestData) {
    test(`Login test - ${data.scenario}`, async ({ loginPage, page }) => {
        await loginPage.navigateToLoginPage();
        await loginPage.login(data.username, data.password);

        if (data.shouldLogin) {
            await expect(
                page.getByRole('heading', { name: data.expectedMessage })
            ).toBeVisible();
        } else {
            await expect(loginPage.errorMessage)
                .toContainText(data.expectedMessage);
        }
    });
}
