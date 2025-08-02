import { test, expect } from '@playwright/test';

test.describe("saucedemo", () => {
  test("tests saucedemo", async ({ page }) => {
    await page.setViewportSize({
          width: 1280,
          height: 885
        })
    await page.goto("https://www.saucedemo.com/");
    await page.locator("[data-test='username']").click()
    await page.locator("[data-test='username']").type("standard_user");
    await page.locator("[data-test='password']").type("secret_sauce");
    await page.locator("[data-test='login-button']").click()
    await page.locator("[data-test='add-to-cart-sauce-labs-fleece-jacket']").click()
    await page.locator("[data-test='add-to-cart-sauce-labs-onesie']").click()
    await page.locator("[data-test='add-to-cart-sauce-labs-bike-light']").click()
    await page.locator("[data-test='shopping-cart-badge']").click()
    await page.locator("[data-test='checkout']").click()
    await page.locator("[data-test='firstName']").click()
    await page.locator("[data-test='firstName']").type("UserFirstN");
    await page.locator("[data-test='firstName']").type("UserFirstName");
    await page.locator("[data-test='lastName']").type("UserLastName");
    await page.locator("[data-test='postalCode']").type("01001");
    await page.locator("[data-test='continue']").click()
    await page.locator("[data-test='finish']").click()
    await page.locator("[data-test='back-to-products']").click()
    await page.locator("#react-burger-menu-btn").click()
    await page.locator("[data-test='logout-sidebar-link']").click()
  });
});
