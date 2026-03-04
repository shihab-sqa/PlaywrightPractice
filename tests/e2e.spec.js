const { test, expect } = require("@playwright/test");

test.skip("Product Add To Cart", async ({ page }) => {

  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

  await page.getByPlaceholder('email@example.com').fill("shihabzzhasan@gmail.com");
  await page.getByPlaceholder('enter your passsword').fill("12345");

  await page.getByRole('button', { name: "Login" }).click();

  await page.waitForLoadState('networkidle');

   let productName="iphone 13 pro";

   let products=page.locator(".card-body");


   for(let i=0;i<await products.count();i++){

       if   ( await products.nth(i).locator("b").textContent()===productName){

               await products.nth(i).locator("text= Add To Cart").click();

               break; 


       }     



   }


await page.locator("[routerlink*='cart']").click();

await page.locator("div li").first().waitFor();

 const bool=  await(page.locator("h3:has-text('iphone 13 pro')")).isVisible();
expect(bool).toBeTruthy();


await page.getByRole('button', { name: 'Checkout' }).click();

await page.getByRole('textbox', { name: 'Select Country' }).pressSequentially("Ban");

await page.locator(".ta-results").waitFor();

const options= page.locator(".ta-results").locator("button").count();

for(let i=0;i<await options;i++){
 
    if(await page.locator(".ta-results").locator("button").nth(i).textContent()===" Bangladesh"){
        await page.locator(".ta-results").locator("button").nth(i).click();
        break;
    }

}

  const email= await page.locator("label[type='text']").textContent();

  expect(email).toContain("shihabzzhasan@gmail.com");
        await page.locator('a:has-text("PLACE ORDER")').click();
     const ID = await page.locator("label.ng-star-inserted").textContent();

        const orderID = ID.split(" ")[2];

        console.log("orderID:", orderID);

        await page.getByText('Orders History Page', { exact: true }).click();

        await page.waitForLoadState('networkidle');

        const table= page.locator("tbody tr")
          let rowID;
        for(let i=0;i<await table.count();i++){

            const rowID= await table.nth(i).locator("th").textContent();

              console.log("rowID:", rowID);
                if(rowID===orderID){
                    await table.nth(i).locator("button").first().click();
                    break;
                }
        }

        //expect(rowID).toBe(orderID);

});

