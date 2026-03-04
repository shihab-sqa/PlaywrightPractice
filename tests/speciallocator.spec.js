const {test,expect}=    require("@playwright/test");



test.skip("Locate by playwright Special locator",async({page})=>{

 await page.goto("https://rahulshettyacademy.com/angularpractice/");

await page.locator("[name='name']").first().fill("Shihab Z Hasan");

await page.locator("[name='email']").first().fill("shihabzhasan@gmail.com");

await page.getByPlaceholder("Password").fill("Learning@830$3mK"); 
await page.getByRole("checkbox",{name:"Check me out if you Love IceCreams!"}).check();

await page.getByRole("combobox",{name:"Gender"}).selectOption("Female");

await page.getByRole("radio",{name:"Employed"}).check();

await page.getByRole("link",{name:"Shop"}).click();

await page.locator("app-card").filter({hasText:"iphone X"}).getByRole("button").click();



})



test.skip('Playwright Special locators', async ({ page }) => {
  
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button", {name: 'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    await page.getByRole("link",{name : "Shop"}).click();
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();

    //locator(css)

});