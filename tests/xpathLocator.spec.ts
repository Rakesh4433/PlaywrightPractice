import{test,expect,Locator} from "@playwright/test"


test("Verify XpathLocators",async ({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");

    //Relative xpath
    const logo:Locator=page.locator("//img[@alt='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible();

    //contains()

    const products:Locator = page.locator("//h2/a[contains(@href,'computer')]");

    const productsCount: number = await products.count();
    console.log("No. of Products:",productsCount);
    expect(productsCount).toBeGreaterThan(0); 
    
    //console.log(await products.textContent());

    console.log("Product title : ",await products.nth(0).textContent()); //Index starts fron Zero(0)

    let productTitles:string[]=await products.allTextContents();

    console.log("All product titles : ",productTitles);

    for(let pt of productTitles)
    {
    console.log(pt);
    }





})