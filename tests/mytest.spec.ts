
import{test,expect,Locator} from "@playwright/test"

test("Verify Playwright locator",async ({page})=>{
    await page.goto("https://demo.nopcommerce.com/");
    const logo:Locator=page.getByAltText("nopCommerce demo store");
    await expect(logo).toBeVisible;

    await expect(page.getByText("Welcome to our store")).toBeVisible();
})