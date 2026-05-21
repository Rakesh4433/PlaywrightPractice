import{test,expect,Locator} from "@playwright/test";

test("Verify CSS Selector",async ({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");
     
    const searchBox:Locator=page.locator("input#small-searchterms");
    await searchBox.fill("T-Shirt");
    const searchBtn:Locator=page.getByRole("button",{name:/submit/});
    await searchBtn.click();

    page.waitForTimeout(5000)

}

);
