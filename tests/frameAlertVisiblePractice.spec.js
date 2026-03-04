const {test,expect}=require("@playwright/test");


test.skip("element visibility handling",async({page})=>{

 await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
 await page.locator("#show-textbox").click();
await expect(page.locator("#displayed-text")).toBeVisible();

await page.locator("#hide-textbox").click();
await expect(page.locator("#displayed-text")).toBeHidden();

})


test.skip("Javascript alert handling",async({page})=>{


 await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

 await page.locator("#confirmbtn").click();


  page.on("dialog", dialog=> dialog.accept());



await page.locator("#mousehover").hover();



})



test.skip("Frame handling",async({page})=>{

await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
           const framepage= page.frameLocator("#courses-iframe");

           await framepage.locator("[href='lifetime-access']:visible").click();

         const arr=  await framepage.locator("[style*='padding-bottom']").textContent();

          console.log(arr);
          const myArr =arr.split(" ")[1];
            console.log(myArr);



})