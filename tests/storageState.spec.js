const {test, expect} = require('@playwright/test');

let webContext;

test("Storage State Handling", async ({browser}) => {


    const context = await browser.newContext()

    const page = await context.newPage()
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

  await page.getByPlaceholder('email@example.com').fill("shihabzzhasan@gmail.com");
  await page.getByPlaceholder('enter your passsword').fill("12345");

  await page.getByRole('button', { name: "Login" }).click();

  await page.waitForLoadState('networkidle');

  await context.storageState({path:"state.json"});

  webContext = await browser.newContext({storageState:"state.json"});


})


test("Storage State Handling with Web Context", async () => {

  //const context = await browser.newContext({storageState:"state.json"});
  //const page = await context.newPage();

  const page = await webContext.newPage();

await page.goto("https://rahulshettyacademy.com/client/#/auth/login");


let productName="iphone 13 pro";

   let products=page.locator(".card-body");


   for(let i=0;i<await products.count();i++){

       if   ( await products.nth(i).locator("b").textContent()===productName){

               await products.nth(i).locator("text= Add To Cart").click();

               break; 

}     

}

})