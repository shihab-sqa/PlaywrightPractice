const {test, expect} = require('@playwright/test');





test.skip("Mock API Response", async ({page}) => {



await page.route("https://**/*/tags",async (route)=>{

    const tags ={
    "tags": [
        "cypress",
        "automation",
        "testing",
        "playwright"
    ]
}

await route.fulfill({

    
    body:JSON.stringify(tags)

})

});

    await page.goto("https://conduit.bondaracademy.com/");


    await page.waitForLoadState('networkidle');
})



test.skip ("Intercept API Request", async ({page}) => {

await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*", async (route)=>{

      const data= page.request.fetch(route.request());
      const response={"data":[],"message":"No Orders"}

      await route.fulfill({
        data,
        body: JSON.stringify(response)
      })





      });

      
      await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

  await page.getByPlaceholder('email@example.com').fill("shihabzzhasan@gmail.com");
  await page.getByPlaceholder('enter your passsword').fill("12345");

  await page.getByRole('button', { name: "Login" }).click();

  await page.waitForLoadState('networkidle');

  await page.getByRole('button', { name: 'ORDERS' }).click();

 await page.waitForLoadState('networkidle');


})






test('@QW Security test request intercept', async ({ page }) => {

    //login and reach orders page
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("shihabzzhasan@gmail.com");
    await page.locator("#userPassword").fill("12345");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();

    await page.locator("button[routerlink*='myorders']").click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b68' }))
    await page.locator("button:has-text('View')").first().click();
    //await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");



})


test.skip ("API test Abrot Request", async ({page}) => {

 page.on("request", request => console.log(request.url()));

 page.on("response",response=> console.log(response.status()));
 await page.route("**/*.css", async route=>route.abort());



    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("shihabzzhasan@gmail.com");
    await page.locator("#userPassword").fill("12345");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();

    await page.locator("button[routerlink*='myorders']").click();


})